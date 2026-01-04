self.addEventListener("install", e => {
  e.waitUntil(

    caches.open("ulcer-tracker-v1").then(cache => {
      return cache.add([
        "index.html",
        "style.css",
        "script.js"
      ]);
    })
  );
});


if ("serviceWorker" in navigation) {
  navigation.serviceWorker.register("service-worker.js") .then(() => console.log("Service Worker Registered"));
}