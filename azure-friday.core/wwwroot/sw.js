"use strict";
// Kill switch for the old PWA service worker (removed Feb 2026). It cached every
// request forever, so browsers that still have it installed keep growing storage.
// Browsers re-check this URL, install this version, which deletes the old
// "azure-friday" cache and unregisters itself. Keep this file so old
// registrations can clean up.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    await caches.delete("azure-friday");
    await self.registration.unregister();
  })());
});
