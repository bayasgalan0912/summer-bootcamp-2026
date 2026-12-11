# Дасгал 4 — Админ хэсэг

```text
#/admin хуудас нэм. Firebase Authentication — email + нууц үг. Нэвтрээгүй бол зөвхөн нэвтрэх форм.

Админ хуудас:
1. Dashboard — одоогийн AQI, level, сүүлд шинэчилсэн цаг, readings тоо, сүүлийн AI тайлбар.
2. Зарууд — хүснэгт: хамтрагч, гарчиг, levels, active, views, clicks, CTR (clicks / views %).
   CTR-ээр эрэмбэл.
3. Зар нэмэх / засах — partner, title, image URL, link, levels (checkbox), active (toggle).
   views, clicks-ийг гараар засах боломжгүй.
4. Зар устгахгүй — active=false болгоно.

Мөн firestore.rules файл үүсгэж хавсаргасан дүрмийг хуул.
```
