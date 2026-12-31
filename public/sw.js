const CACHE = "stufe-v2-shell-4";
const CORE = ["/", "/learn", "/roadmap", "/review", "/practice", "/profile", "/login"];
const shell = (path) => CORE.includes(path) || path.startsWith("/learn/");
const asset = (path) =>
  path.startsWith("/_next/static/") ||
  path.startsWith("/icons/") ||
  path === "/icon.svg" ||
  path === "/manifest.webmanifest" || path === "/dark.webmanifest";

// Keep document keys independent of filters. Never store RSC payloads as HTML.
async function store(cache, key, response, document = false) {
  if (
    response.status !== 200 ||
    response.redirected ||
    /(?:private|no-store)/i.test(response.headers.get("cache-control") || "") ||
    (document && !response.headers.get("content-type")?.startsWith("text/html"))
  )
    return;
  try {
    await cache.put(key, response);
  } catch {
    /* Storage may be full. */
  }
}

async function warm(cache, paths) {
  // A cached Next document alone cannot hydrate offline. Include its hashed
  // scripts, stylesheets and the locally hosted fonts those styles reference.
  const seen = new Set();
  async function download(url, document = false) {
    if (seen.has(url.href)) return;
    seen.add(url.href);
    // Reuse immutable hashes when warming another lesson on the same build.
    if (
      url.pathname.startsWith("/_next/static/") &&
      (await cache.match(url.href))
    )
      return;
    const response = await fetch(url, {
      credentials: "omit",
      cache: "no-cache",
      redirect: "error",
    });
    if (!response.ok) return;
    await store(cache, url.href, response.clone(), document);
    // Turbopack also loads shared animation chunks from JS at runtime.
    const script = url.pathname.endsWith(".js");
    if (!document && !script && !url.pathname.endsWith(".css")) return;
    const text = await response.text();
    const pattern = document
      ? /(?:src|href)="([^"]+)"/g
      : script
        ? /"(static\/chunks\/[\w.-]+\.js)"/g
        : /url\(["']?([^"')]+)["']?\)/g;
    const pending = [];
    for (const [, ref] of text.matchAll(pattern)) {
      const child = new URL(
        script ? "/_next/" + ref : ref.replaceAll("&amp;", "&"),
        url,
      );
      if (child.origin === location.origin && asset(child.pathname))
        pending.push(download(child));
    }
    await Promise.allSettled(pending);
  }
  await Promise.allSettled(
    paths.map((path) => download(new URL(path, location.origin), shell(path))),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        warm(cache, [
          ...CORE,
          "/icon.svg",
          "/manifest.webmanifest",
          "/dark.webmanifest",
          "/icons/icon-192.png",
          "/icons/icon-512.png",
          "/icons/icon-maskable-512.png",
        ]),
      ),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith("stufe-v2-shell-") && k !== CACHE)
          .map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});

// App Router transitions don't request a document. Warm visited lessons too.
self.addEventListener("message", (event) => {
  const path = event.data?.lesson;
  if (
    typeof path === "string" &&
    /^\/learn\/[ab][12]-(0[1-9]|1[0-2])$/.test(path)
  )
    event.waitUntil(caches.open(CACHE).then((cache) => warm(cache, [path])));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method !== "GET" ||
    url.origin !== location.origin ||
    /^\/(?:api|auth)(?:\/|$)/.test(url.pathname) ||
    (url.pathname === "/login" && !!url.search) ||
    request.headers.has("authorization") ||
    request.headers.has("range") ||
    request.headers.has("rsc") ||
    url.searchParams.has("_rsc")
  )
    return;

  const document = request.mode === "navigate" && shell(url.pathname);
  if (!document && !asset(url.pathname)) return;
  const key = document ? url.pathname : url.href;
  const cache = caches.open(CACHE).catch(() => null);
  const cached = async (path) =>
    (await cache)?.match(path, { ignoreVary: true }).catch(() => undefined);
  const network = fetch(request);
  // Extend the worker lifetime without delaying a hit or a network response.
  event.waitUntil(
    network
      .then(async (response) => {
        const copy = response.clone();
        const target = await cache;
        if (target) await store(target, key, copy, document);
      })
      .catch(() => {}),
  );
  event.respondWith(
    (async () => {
      if (!document) return (await cached(key)) || network;
      try {
        return await network;
      } catch {
        return (
          (await cached(key)) ||
          (url.pathname.startsWith("/learn/") &&
            Response.redirect(new URL("/learn", location.origin))) ||
          new Response("Offline. Reconnect to download this page.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          })
        );
      }
    })(),
  );
});
