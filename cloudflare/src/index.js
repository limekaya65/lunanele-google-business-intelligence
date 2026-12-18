// The Worker in front of the container: one container instance, started on the first request and
// put to sleep after 10 quiet minutes (no charge while asleep).
import { DurableObject } from "cloudflare:workers";
import { containerEnv, forContainer } from "./routing.js";

const IDLE_MS = 10 * 60 * 1000;
const START_TIMEOUT_MS = 60 * 1000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class AppContainer extends DurableObject {
  ready = false;

  async ensureRunning() {
    const c = this.ctx.container;
    if (!c) throw new Error("no container is attached to this Durable Object");
    const port = Number(this.env.APP_PORT || 8000);
    if (!c.running) {
      this.ready = false;
      c.start({
        image: c.images.app,
        instance: "basic",                 // 1/4 vCPU, 1 GiB
        enableInternet: true,              // database, mail and other APIs the app calls
        env: { ...containerEnv(this.env), PORT: String(port) },
      });
      c.monitor()
        .catch((err) => console.error("container exited with an error", err))
        .finally(() => { this.ready = false; });
    }
    await c.setInactivityTimeout(IDLE_MS);
    const tcp = c.getTcpPort(port);
    const deadline = Date.now() + START_TIMEOUT_MS;
    while (!this.ready) {
      try {
        const r = await tcp.fetch(`http://app.internal${this.env.APP_HEALTH_PATH || "/"}`);
        if (r.status < 500) { this.ready = true; break; }
      } catch { /* still booting */ }
      if (Date.now() > deadline) throw new Error("the container did not become ready in time");
      await sleep(400);
    }
    return tcp;
  }

  async fetch(request) {
    return (await this.ensureRunning()).fetch(request);
  }
}

export default {
  async fetch(request, env) {
    try {
      return await env.APP.getByName("app").fetch(forContainer(request));
    } catch (err) {
      console.error("container error", err);
      return Response.json({ detail: "Starting up. Try again in a few seconds." }, { status: 503 });
    }
  },
};
