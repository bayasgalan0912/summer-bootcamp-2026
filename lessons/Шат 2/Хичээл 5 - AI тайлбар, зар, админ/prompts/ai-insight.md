# Дасгал 2 — AI тайлбар (cache-тэй)

```text
Vercel serverless function api/insight.js нэм. Gemini API key: process.env.GEMINI_API_KEY.

1. cache/latest-аас одоогийн level, сүүлийн 24 цагийн readings-ийг уншина.
2. Түлхүүр = огноо + цаг + level (жишээ 2026-12-06-07-Муу).
   Firestore insights/{түлхүүр} байвал түүнийгээ буцаа — Gemini-г ДУУДАХГҮЙ.
3. Байхгүй бол Gemini-ийн хамгийн хямд Flash-Lite загварыг 1 удаа дууд:
   - Оролт: зөвхөн тоо (одоогийн AQI, level, 24 цагийн дундажууд). Станц бүрийн дата бүү явуул.
   - Даалгавар: Монгол хэлээр 2 өгүүлбэр — өчигдөртэй харьцуулбал ямар байна, өнөөдөр хэзээ гадуур гарах нь дээр.
   - maxOutputTokens: 120.
4. insights/{түлхүүр}-д { text, level, createdAt: serverTimestamp() } хадгалаад буцаа.
   Firestore-д api/_firebase.js-ээр (энгийн Firebase JS SDK) хандана.

Дүрэм: түвшин, тоог AI бүү зохио — код тооцоолно. AI зөвхөн тайлбарлана.
Апп: нүүр хуудсанд "AI тайлбар" карт, /api/insight-аас.
```
