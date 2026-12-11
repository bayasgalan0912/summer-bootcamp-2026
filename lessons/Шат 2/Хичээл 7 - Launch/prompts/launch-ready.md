# Хуваалцахад бэлэн болгох

## 1. Линкийн зураг (Gemini)

`DESIGN.md` + апп-ын screenshot хавсаргаад:

```text
Энэ апп-ын линк хуваалцахад гарах зураг (1200×630, хэвтээ) зур. DESIGN.md-ийн өнгө, үсгийг мөрд.
Зүүн талд: апп-ын нэр, доор нь "Өнөөдөр гадаа гарах уу? Агаараа шалга". Баруун талд утасны дэлгэц.
Бага текст, том үсэг.
```

## 2. AI Studio chat

Зургаа хавсаргаад:

```text
Сайтыг хуваалцахад бэлэн болго:
1. Хавсаргасан зургийг public/og.png болгож хадгал.
2. index.html-д: title, description (Монгол хэлээр, 1 өгүүлбэр),
   Open Graph (og:title, og:description, og:image = бүтэн https хаягаар og.png, og:url),
   twitter:card = summary_large_image.
3. Favicon — апп-ын өнгөөр энгийн дугуй, дотор нь "A".
4. Vercel Web Analytics нэм: @vercel/analytics, Vite-д inject() дууд.
5. Утсан дээр (375px) хэвтээ гүйлгэгч гарахгүй байх ёстой — шалгаж зас.
```
