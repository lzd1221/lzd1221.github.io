const cache = "fitlog-1";
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(cache)
      .then((c) =>
        c.addAll([
          "./",
          "./style.css",
          "./app.js",
          "./data.js",
          "./icons.js",
          "./scan.js",
          "./icon.png",
          "./app.webmanifest",
        ]),
      ),
  );
self.onfetch = (e) => {
  if (
    e.request.method === "GET" &&
    new URL(e.request.url).origin === location.origin
  )
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
};
