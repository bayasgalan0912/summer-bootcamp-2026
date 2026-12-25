# Дасгал 1 — Вэбээ PWA болгох

## 1. Icon (Gemini)

`DESIGN.md` хавсаргаад:

```text
Апп-ын icon зур: 512×512, дөрвөлжин, DESIGN.md-ийн гол өнгөөр дүүрэн дэвсгэр.
Голд нь энгийн дүрс — үүл эсвэл навч, цагаан өнгөөр. Текстгүй, сүүдэргүй, захаас 15% зай.
```

Зургаа татаж ав.

## 2. AI Studio chat

Icon-оо хавсаргаад:

```text
Апп-ыг PWA болго — утасны нүүрэнд суулгадаг болно.

1. Хавсаргасан зургийг public/icon-512.png болгож хадгал.
2. public/manifest.webmanifest:
   name "Агаарын бохирдлын мэдэгдэл", short_name "Агаар", lang "mn",
   start_url "/", display "standalone", theme_color, background_color — DESIGN.md-ийн өнгөөр,
   icons: [{ src "/icon-512.png", sizes "512x512", type "image/png", purpose "any" }].
3. index.html-ийн head-д: manifest линк, theme-color meta, apple-touch-icon (/icon-512.png),
   apple-mobile-web-app-title "Агаар".
4. public/sw.js — энгийн service worker:
   - /api/ хүсэлтийг ХЭЗЭЭ Ч cache хийхгүй (AQI үргэлж шинэ байх ёстой).
   - Хуудас: эхлээд интернэтээс, интернэтгүй бол сүүлд нээсэн хувилбарыг cache-ээс.
5. Service worker-ийг зөвхөн production-д бүртгэ (import.meta.env.PROD) — AI Studio preview-д бүү.
6. "Апп суулгах" товч (header-т, жижиг):
   - Android / Chrome: beforeinstallprompt-ийг барьж аваад товч дарахад prompt() дууд.
   - iPhone Safari: товч дарахад "Share → Add to Home Screen" гэсэн 2 алхмын зурагтай жижиг цонх.
   - Аль хэдийн суусан бол (display-mode: standalone) товчийг нуу.

ХИЙХГҮЙ: vite-plugin-pwa эсвэл өөр шинэ сан нэмэхгүй. Бусад файлыг өөрчлөхгүй.
```

## Алдаа засах

```text
Vercel дээр PWA суулгах товч гарахгүй байна. Chrome DevTools → Application → Manifest-д дараах алдаа:
<алдааг бүтнээр хуул>
Зөвхөн үүнийг зас.
```
