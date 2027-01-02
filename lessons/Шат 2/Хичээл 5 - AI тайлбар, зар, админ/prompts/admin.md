# Дасгал 4 — Админ хэсэг

`ЭНД_UID`-г Firebase → Authentication → Users-ийн өөрийн UID-аар соль.

```text
#/admin хуудас нэм. Firebase Authentication — email + нууц үг. Нэвтрээгүй бол зөвхөн нэвтрэх форм.

Админ хуудас:
1. Dashboard — одоогийн AQI, level, сүүлд шинэчилсэн цаг, readings тоо, сүүлийн AI тайлбар.
2. Зарууд — хүснэгт: хамтрагч, гарчиг, levels, active, views, clicks, CTR (clicks / views %).
   CTR-ээр эрэмбэл.
3. Зар нэмэх / засах — partner, title, image URL, link, levels (checkbox), active (toggle).
   views, clicks-ийг гараар засах боломжгүй.
4. Зар устгахгүй — active=false болгоно.

firestore.rules-ийг шинэчилж deploy хий. Одоо байгаа дүрмүүдийг бүү эвд.
- Админ = зөвхөн энэ UID: ЭНД_UID
- ads: админ бүх зарыг уншина, нэмнэ (views=0, clicks=0), засна (views, clicks-т хүрэхгүй).
- Бусад: өмнөх шигээ зөвхөн active зарыг уншина, views эсвэл clicks-ийг яг +1.
- Устгах: хэн ч болохгүй.
```
