# Дасгал 3 — Зар: view, click тоолох

Хамтрагчийн постерыг chat-д **хавсаргаад** өг.

```text
Хамтрагч байгууллагын зар нэм.

Хавсаргасан постерыг public/ads/mask.png болгож хадгал.

Firestore ads/{id}: { partner, title, image (постерын URL), link, levels (жишээ ["Муу","Маш муу"]), active, views, clicks }.

Апп:
- Одоогийн level-д тохирох, active зараас 1-ийг зөвлөгөөний ДООР жижиг карт болгож харуул. Дээр нь "Зар" гэж бич.
- Карт харагдахад нэг session-д 1 удаа: /api/track?ad=ID&type=view
- Дарахад: /api/click?ad=ID руу шилжинэ.

Vercel functions (api/_firebase.js — энгийн Firebase JS SDK):
- api/track.js — ads/{ID}.views-ийг increment(1). Зөвхөн views талбарыг өөрчил.
- api/click.js — ads/{ID}.clicks-ийг increment(1), дараа нь link руу (байхгүй бол image руу) 302 redirect.
  Зөвхөн clicks талбарыг өөрчил.

firestore.rules-д ads-ийг нэм: active зарыг хэн ч уншина; views эсвэл clicks-ийг зөвхөн яг +1; бусдыг өөрчлөхгүй, устгахгүй.

Төгсгөлд нь: Firestore Console-д гараар нэмэх эхний зарын талбар, төрлийг (string / array / boolean / number) хүснэгтээр бич.
```
