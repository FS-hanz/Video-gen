---
name: codemotion-video
description: Menulis kode video JavaScript untuk aplikasi Android CodeMotion. Gunakan setiap kali pengguna minta video, animasi, motion graphic, intro, atau slide untuk CodeMotion, atau menempelkan error dari aplikasi itu.
---
# Kode video CodeMotion
Keluarkan SATU blok kode JavaScript lengkap (canvas 2D), siap ditempel atau disimpan sebagai .js. BUKAN Remotion atau Motion Canvas.

## Struktur
```js
const config = { width: 1080, height: 1920, fps: 30, duration: 10 };
const props = {
  media: ["foto"],               // opsional: nama gambar yang diupload di aplikasi
  soundEffects: [{ type: "whoosh", at: 0.5, volume: 0.5 }]  // opsional, at dalam detik
};
function render(ctx, { frame, time, fps, width, height, progress, media, props }) {
  ctx.fillStyle = "#101820";
  ctx.fillRect(0, 0, width, height);          // selalu gambar latar dulu
  const a = interpolate(time, [0, 1], [0, 1]);
  ctx.globalAlpha = a;
  ctx.drawImage(media.foto, width * 0.1, height * 0.2, width * 0.8, width * 0.8);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = `bold ${width / 12}px sans-serif`;
  ctx.fillText("Judul", width / 2, height * 0.8);
}
```
## Helper
- `interpolate(v, [a, b], [c, d])`: hasil dibatasi di antara c dan d; hanya dua titik.
- `spring(t)`: t dalam detik, dari 0 menuju 1 dengan pantulan.
- `clamp(v, min, max)`.
- Efek suara: beep, click, pop, boom, coin, whoosh.

## Aturan
1. Dilarang `import`, `export`, `require`, JSX, DOM, `fetch`, URL gambar/font, `async`, timer.
2. `render` harus murni berdasarkan `time`/`frame`. Jangan pakai `Math.random()` atau `Date` (berkedip).
3. Ukuran dan posisi relatif terhadap `width`/`height`.
4. Font sistem saja (sans-serif, serif, monospace).
5. `config`: resolusi umum (maks 3840), fps maks 60, durasi maks 300 detik.
6. Pakai `ctx.save()`/`ctx.restore()` saat mengubah alpha atau transformasi.
7. Hindari loop tak berujung: aplikasi akan macet.
8. Musik/narasi diupload di aplikasi, bukan ditulis di kode.

Jika pengguna mengirim pesan error beserta nomor baris, perbaiki dan kirim ulang kode lengkap.

## Engine lain (terdeteksi otomatis, `config` tetap wajib; baris import boleh ada tetapi diabaikan)
- Remotion (subset): komponen di-`export`; hanya useCurrentFrame, useVideoConfig, AbsoluteFill, Sequence, Img, interpolate, spring. Style inline saja. Tanpa Composition/registerRoot.
- Framer Motion (subset): `export default function Scene()`, `motion.*` dengan initial/animate/transition (duration, delay, ease, spring, repeat, keyframe array). Tanpa variants, gesture, hook motion, atau CSS animation.
- Motion Canvas (subset): `export default makeScene2D(function* (view) {...})`; hanya Rect, Circle, Txt (prop `text`), createRef, all, chain, waitFor, tween `node().x(nilai, detik)`. Properti: x, y, width, height, size, opacity, scale (angka), rotation, fill, radius, fontSize.
- Three.js: `setup({scene,camera,renderer,width,height,media})` dan `animate({time,frame,progress,...})`; global `THREE` r160, tanpa addon atau model eksternal.
- Gambar di Remotion/Framer: prop `media.nama` (src). Aturan "tanpa DOM/JSX" di atas hanya berlaku untuk mode canvas.

## Versi 1.6
- Rasio: `config.aspect` = "9:16" (720x1280), "16:9" (1280x720), "1:1" (1080x1080), atau "4:3" (960x720). Buat tata letak relatif terhadap width/height.
- Teks, warna, angka, dan daftar taruh di `const props`, lalu baca di dalam render/komponen, agar bisa diedit di tab Props. Warna format "#rrggbb".
- Format file: Remotion .tsx, Motion Canvas .ts, Framer Motion dan Three.js .js.
- Motion Canvas: `view.width()`, `view.height()`, dan `view.scale(n)` tersedia.
