# Дасгал 3 — Зар: view, click тоолох

```text
Хамтрагч байгууллагын зар нэм.

Firestore ads/{id}: { partner, title, image (постерын URL), link, levels (жишээ ["Муу","Маш муу"]), active, views, clicks }.

Апп:
- Одоогийн level-д тохирох, active зараас 1-ийг зөвлөгөөний ДООР жижиг карт болгож харуул. Дээр нь "Зар" гэж бич.
- Карт харагдахад нэг session-д 1 удаа: /api/track?ad=ID&type=view
- Дарахад: /api/click?ad=ID руу шилжинэ.

Vercel functions (Firebase Admin SDK, process.env.FIREBASE_SERVICE_ACCOUNT):
- api/track.js — ads/{ID}.views-ийг increment(1).
- api/click.js — ads/{ID}.clicks-ийг increment(1), дараа нь link руу (байхгүй бол image руу) 302 redirect.

Тоолуурыг зөвхөн сервер өөрчилнө — апп Firestore-д шууд бичихгүй.
```
