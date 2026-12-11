
const CACHE_NAME = 'kantin-kvks-v3';

// Fail aplikasi yang akan disimpan dalam cache
const APP_SHELL = [
    '/kantin/',
    '/kantin/index.html',
    '/kantin/manifest.json',
    '/kantin/css/style.css',
    '/kantin/js/app.js',
    '/kantin/img/logo.png',
    '/kantin/img/icon-192.png'
];

// 1. Install Service Worker
self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function (cache) {
                return cache.addAll(APP_SHELL);
            })
            .then(function () {
                return self.skipWaiting();
            })
    );
});

// 2. Activate Service Worker
self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys()
            .then(function (cacheNames) {
                return Promise.all(
                    cacheNames
                        .filter(function (name) {
                            return name.startsWith('kantin-kvks-') &&
                                   name !== CACHE_NAME;
                        })
                        .map(function (name) {
                            return caches.delete(name);
                        })
                );
            })
            .then(function () {
                return self.clients.claim();
            })
    );
});

// 3. Mengurus permintaan rangkaian
self.addEventListener('fetch', function (event) {
    const request = event.request;
    const url = new URL(request.url);

    // Hanya urus permintaan GET daripada domain sendiri
    if (
        request.method !== 'GET' ||
        url.origin !== self.location.origin
    ) {
        return;
    }

    // Untuk halaman: cuba rangkaian dahulu
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then(function (response) {
                    if (response.ok) {
                        const copy = response.clone();

                        caches.open(CACHE_NAME)
                            .then(function (cache) {
                                cache.put(request, copy);
                            });
                    }

                    return response;
                })
                .catch(function () {
                    return caches.match(request)
                        .then(function (cached) {
                            return cached || caches.match('/kantin/');
                        });
                })
        );

        return;
    }

    // Untuk fail lain: cache dahulu
    event.respondWith(
        caches.match(request)
            .then(function (cached) {
                if (cached) {
                    return cached;
                }

                return fetch(request)
                    .then(function (response) {
                        if (response.ok) {
                            const copy = response.clone();

                            caches.open(CACHE_NAME)
                                .then(function (cache) {
                                    cache.put(request, copy);
                                });
                        }

                        return response;
                    });
            })
    );
});
