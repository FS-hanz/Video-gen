---
name: codemotion-video
description: Menulis kode video untuk aplikasi Android CodeMotion (Remotion, Framer Motion, Motion Canvas, Three.js). Gunakan setiap kali pengguna minta video, animasi, motion graphic, intro, atau menempelkan error dari CodeMotion.
---
# Langkah pertama: tanyakan engine
Sebelum menulis kode, tanyakan: "Mau pakai engine apa: Remotion, Framer Motion, atau Motion Canvas?" lalu tunggu jawabannya. Lewati pertanyaan hanya jika engine sudah disebut, atau pengguna minta 3D (pakai Three.js).

# Aturan umum
- Keluarkan satu file lengkap dalam format asli engine, agar bisa dipakai juga di proyek resminya.
- Rasio: 16:9, 9:16, 1:1, 4:3, 3:4, 4:5, 21:9. Tata letak relatif terhadap ukuran. FPS 24/25/30/50/60, durasi maks 300 detik.
- Deterministik: tanpa Math.random, Date, timer, fetch, atau aset dari internet. Style inline.
- Teks, warna ("#rrggbb"), angka, dan daftar dijadikan props agar bisa diedit di tab Props.
- soundEffects [{type, at, volume}]: beep, click, pop, boom, coin, whoosh. Hanya berbunyi di CodeMotion.

# Remotion (.tsx)
Impor dari "react" dan "remotion". Komponen menerima props. Buat RemotionRoot berisi satu <Composition id="CodeMotion" component durationInFrames fps width height defaultProps={{...}} /> lalu registerRoot(RemotionRoot). soundEffects ditaruh di defaultProps. Gambar: prop string bernama logo/gambar/image/foto, nilai awal "", render <Img> hanya jika terisi. Hanya boleh: AbsoluteFill, Composition, Img, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, registerRoot.
Render resmi: npx remotion render Video.tsx CodeMotion out.mp4

# Framer Motion (.js)
`import { motion } from "framer-motion";` lalu `export const config = {aspect,fps,duration}`, `export const props = {...}`, `export default function Scene({ width = 720, height = 1280 })`. Hanya initial, animate, transition (duration, delay, ease, type "spring", repeat, keyframe array). Tanpa variants, gesture, hook motion.

# Motion Canvas (.ts)
Impor dari "@motion-canvas/2d" dan "@motion-canvas/core". `export const config`, `export const props`, `export default makeScene2D(function* (view) {...})`. Tanpa JSX: buat node dengan `new Rect({...})`, `new Circle({...})`, `new Txt({...})`, lalu view.add(node) satu per satu. Hanya: all, chain, waitFor, createRef; properti x, y, width, height, size, opacity, scale, rotation, fill, stroke, lineWidth, radius, fontSize, text; tween `node.x(nilai, detik)`.
Di proyek resmi, file ini menjadi scene dan didaftarkan di makeProject.

# Three.js (.js)
`import * as THREE from "three";`, `export const config`, `export const props`, `export function setup({scene, camera})`, `export function animate({time, progress})`. Tanpa addon atau model eksternal. Di luar CodeMotion, renderer dan loop harus disediakan sendiri.

## GSAP (.js, ringan)
Pertanyaan engine kini: Remotion, Framer Motion, Motion Canvas, atau GSAP. Untuk video di atas 30 detik sarankan GSAP atau Motion Canvas.
`import gsap from "gsap";` lalu `export const config`, `export const props`, `export function setup({tl, width, height})` (buat objek baru di sini dan animasikan dengan tl.to/fromTo), `export function render(ctx, {time, width, height, media, props})` (gambar di canvas 2D). Tanpa DOM, selector, ScrollTrigger, atau plugin.

## Fitur tambahan
Remotion: Series, Loop, Easing, interpolateColors, random, Audio diabaikan. Motion Canvas: Node, Img (src = media), Line (points [[x,y]], end 0-1), delay, sequence, loop, easing linear/easeInOutCubic. Framer Motion: variants.
