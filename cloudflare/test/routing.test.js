import { describe, expect, it } from "vitest";
import { containerEnv, forContainer } from "../src/routing.js";

describe("routing", () => {
  it("passes the real visitor IP and replaces spoofed forwarding headers", () => {
    const r = forContainer(new Request("https://app.example.com/x", {
      method: "POST", headers: { "cf-connecting-ip": "196.25.1.1", "x-forwarded-for": "6.6.6.6", "x-forwarded-host": "evil" }, body: "{}",
    }));
    expect(r.headers.get("x-forwarded-for")).toBe("196.25.1.1");
    expect(r.headers.get("x-forwarded-host")).toBe("app.example.com");
    expect(r.headers.get("x-forwarded-proto")).toBe("https");
  });

  it("drops a client X-Forwarded-For when Cloudflare gives no IP", () => {
    expect(forContainer(new Request("https://x/", { headers: { "x-forwarded-for": "6.6.6.6" } })).headers.get("x-forwarded-for")).toBeNull();
  });

  it("gives the container text settings only, never bindings", () => {
    expect(containerEnv({ DATABASE_URL: "postgres://x", APP: {}, lower: "no", PORT_X: "1" })).toEqual({ DATABASE_URL: "postgres://x", PORT_X: "1" });
  });
});
