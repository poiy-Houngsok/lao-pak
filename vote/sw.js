/* TYSK ຄະແນນການນຳສະເໜີ · service worker v1.4 — ບໍ່ເກັບ cache; ລອງໃໝ່ 1 ຄັ້ງ ແລ້ວຈຶ່ງສະແດງໜ້າ "ເຊື່ອມຕໍ່ບໍ່ໄດ້" */
var OFFLINE = '<!DOCTYPE html><html lang="lo"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ເຊື່ອມຕໍ່ບໍ່ໄດ້</title></head>' +
  '<body style="font-family:sans-serif;text-align:center;padding:48px 20px;background:#fff6ee;color:#2a1640">' +
  '<div style="font-size:56px">📶</div><h2>ເຊື່ອມຕໍ່ແອັບບໍ່ໄດ້</h2><p>ບໍ່ມີອິນເຕີເນັດ ຫຼື ເຄືອຂ່າຍນີ້ເຂົ້າເວັບບໍ່ໄດ້<br>ກວດສັນຍານ ຫຼື ລອງປ່ຽນ Wi‑Fi / ເນັດມືຖື ແລ້ວກົດລອງໃໝ່</p>' +
  '<button onclick="location.reload()" style="font-size:18px;padding:12px 28px;border:0;border-radius:14px;background:#ff3d81;color:#fff">ລອງໃໝ່</button></body></html>';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Promise(function (r) { setTimeout(r, 1500); }).then(function () { return fetch(e.request); });
  }).catch(function () {
    return new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
