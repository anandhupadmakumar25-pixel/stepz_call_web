'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "cf6efbe39e71361f0cbca7ad59072b63",
"assets/AssetManifest.bin.json": "c7ee69a88bc0650cb90aaed3d05457ae",
"assets/AssetManifest.json": "f2978848d3a9b6e72116ba640763c77c",
"assets/assets/images/abstract_gradient.webp": "2978fcbdbca526d99a1183266ba21f9a",
"assets/assets/images/communication_waves.webp": "c3c8642ba1ce3319c58841730bf9d12a",
"assets/assets/images/dark_blue_calling.jpg": "65c59d35781aef317a18cc7405dae6cc",
"assets/assets/images/dark_telecalling_bg.jpg": "4136977618684d0fa564848fe332cf8a",
"assets/assets/images/dashboard_header_full_bg.png": "23411a71ada4b4db08d416cb91c32f42",
"assets/assets/images/dashboard_hero_art.png": "f04becf156837783a69547bb708fcf67",
"assets/assets/images/dashboard_top_hero_banner.png": "32559e8ab9410eb1e2c46eb3465a0fbf",
"assets/assets/images/headset_glowing_card.png": "dda105cdfe03daa3871980c2b547a9a5",
"assets/assets/images/headset_illustration.png": "d6824bd6580a8176fe31d4819ab78a25",
"assets/assets/images/hero_banner_full.png": "d6697f0c6629b00a29eec6d9c6c781b4",
"assets/assets/images/hero_inspect.png": "50a55b842abcc7fa71b5d622b1772fc0",
"assets/assets/images/mobile_gradient.webp": "0b251801d7be3c7dd44a5aa5a36d3b7b",
"assets/assets/images/qa_inspect.png": "d16e9db4e3801d1dfc0f2dbdaea6f0e5",
"assets/assets/images/quick_actions_headset.png": "1f7b571167df006fcd63c17822a389e4",
"assets/assets/images/recording_wave_background.webp": "f5e45e7fc23ec056b417777a9e926a14",
"assets/assets/images/sidebar_bottom_graphic.png": "51d6d5d028aa8c274674b16389d0241c",
"assets/assets/images/sidebar_bottom_wave.png": "adcf71160f555434f7ff77cba46a6b6f",
"assets/assets/images/sidebar_waves_bg.jpg": "95bf78831e0c5c94a72b26f15f7f52e1",
"assets/assets/images/telecaller_calling_bg.jpg": "6eda3b976d38a5c64bd9dc8781b53d25",
"assets/assets/images/telecaller_hero_art_clean.png": "21774107a562c6ec329ee74bd96fb74c",
"assets/assets/images/telecaller_hero_art_exact.png": "f033ab5d8d36b684561bbec75c1e2a88",
"assets/assets/images/telecaller_hero_workspace.png": "250b109d98239f98d1d9e384ea98dcb7",
"assets/assets/images/telecaller_hero_workspace_feathered.png": "34b74268ffe340a3af2796035d7119e7",
"assets/assets/images/telecaller_login_bg.jpg": "aac3654154c12678e33faede77b36543",
"assets/assets/images/telecaller_waves_bg.jpg": "cec97f40d77baab5c063cb6329dcd815",
"assets/assets/images/telecaller_workspace_bg.jpg": "aa9df4be10463755dea93ae9edb85b7e",
"assets/assets/images/telecaller_workspace_mesh.webp": "cf3c34317564ca7b83d99d2d69fa6149",
"assets/assets/images/top_banner_inspect.png": "ccd6ea0dd71c9cce6036c29797060328",
"assets/assets/images/total_desk_logo.png": "f11bc7c520b9c9f3cf27936056c56de6",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "d3ca18338b13aa063339c65b47bc7e55",
"assets/NOTICES": "ed1fa9e6d7b930ae42c3800ed8f7c536",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_map/lib/assets/flutter_map_logo.png": "208d63cc917af9713fc9572bd5c09362",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "aaee2aef49b3d629656586c38e373d3c",
"firebase-messaging-sw.js": "b30625f66acd66bcca3606df37ebbc44",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "4d1345449892265240fb6d810c071d23",
"icons/Icon-192.png": "b8a56adac7cd2cc4e95bfe6b7c8865f3",
"icons/Icon-512.png": "02bd3cc68d623969960c254be341cf61",
"icons/Icon-maskable-192.png": "6df179244a375a06241c3cf79d7ba196",
"icons/Icon-maskable-512.png": "cf126112c8fc8972eb8927ceb7ce79b6",
"index.html": "c8beb0e9899bf1e78c540b97a3d70a8a",
"/": "c8beb0e9899bf1e78c540b97a3d70a8a",
"main.dart.js": "602fec1e586c5545b52d4de910122ae1",
"manifest.json": "70a8a2f7cd1a9cc6fcb2544c5a7e111b",
"version.json": "10604ff4707f5520a5a0d183bf38fc1e"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
