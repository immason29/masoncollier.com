const APEX = "masoncollier.com";
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // one canonical host: www and http go to the bare domain
    if (url.hostname === "www." + APEX) {
      url.hostname = APEX;
      return Response.redirect(url.toString(), 301);
    }

    // trailing index.html -> clean URL
    if (url.pathname === "/index.html") return Response.redirect(new URL("/", url).toString(), 301);

    const res = await env.ASSETS.fetch(request);
    // assets answer /work/rally with a temporary redirect; make it permanent for search engines
    if (res.status === 307 || res.status === 308) {
      const loc = res.headers.get("location");
      if (loc) return new Response(null, { status: 301, headers: { location: loc, "cache-control": "public, max-age=86400" } });
    }
    const out = new Response(res.body, res);
    const h = out.headers;
    h.set("content-security-policy", CSP);
    h.set("x-content-type-options", "nosniff");
    h.set("referrer-policy", "strict-origin-when-cross-origin");
    h.set("permissions-policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
    h.set("strict-transport-security", "max-age=31536000; includeSubDomains");
    h.set("cross-origin-opener-policy", "same-origin");
    const p = url.pathname;
    if (/^\/(fonts|film|shots)\//.test(p)) h.set("cache-control", "public, max-age=31536000, immutable");
    else if (/^\/(css|js)\//.test(p)) h.set("cache-control", url.search ? "public, max-age=31536000, immutable" : "public, max-age=3600");
    else if (/\.(png|jpg|svg|webmanifest|txt|xml)$/.test(p)) h.set("cache-control", "public, max-age=86400");
    else h.set("cache-control", "public, max-age=0, must-revalidate");
    // previews (workers.dev) stay out of search so they never compete with the real domain
    if (url.hostname !== APEX) h.set("x-robots-tag", "noindex, nofollow");
    return out;
  },
};
