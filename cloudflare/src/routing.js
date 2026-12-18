// Pure helpers, kept apart from the Worker so they can be tested in Node.

/** The visitor's real IP and the public host/scheme, with any client-supplied values replaced. */
export function forContainer(request) {
  const url = new URL(request.url);
  const headers = new Headers(request.headers);
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) headers.set("x-forwarded-for", ip);
  else headers.delete("x-forwarded-for");
  headers.set("x-forwarded-proto", url.protocol.replace(":", ""));
  headers.set("x-forwarded-host", url.host);
  return new Request(request, { headers });
}

/** Worker secrets and variables that become environment variables in the container: text only, never bindings. */
export function containerEnv(env) {
  const out = {};
  for (const [key, value] of Object.entries(env)) {
    if (typeof value === "string" && /^[A-Z][A-Z0-9_]*$/.test(key)) out[key] = value;
  }
  return out;
}
