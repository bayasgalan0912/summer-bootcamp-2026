# Дасгал 2, 3 — Push мэдэгдэл

## 1. Түлхүүр (VAPID) үүсгэх

Компьютерийн terminal-д (Node — Хичээл 6-д суулгасан):

```bash
npx web-push generate-vapid-keys
```

`Public Key`, `Private Key` гарна. Vercel → project → **Settings → Environment Variables**:

| Нэр | Утга |
| --- | ---- |
| `VAPID_PUBLIC_KEY` | Public Key |
| `VAPID_PRIVATE_KEY` | Private Key — **хэнд ч бүү үзүүл** |
| `ALERT_SECRET` | Өөрөө зохиосон урт үг, жишээ `utaa-2026-bold` |

## 2. AI Studio chat — бүртгүүлэх товч + илгээгч

`<PUBLIC_KEY>`-г өөрийнхөөрөө соль:

```text
Push мэдэгдэл нэм. VAPID public key (нууц биш): <PUBLIC_KEY>

APP:
1. "Мэдэгдэл авах" товч. Дарахад:
   - Push дэмжихгүй бол: "Энэ төхөөрөмж мэдэгдэл дэмжихгүй" гэж харуул.
   - iPhone бөгөөд нүүрэнд суугаагүй (standalone биш) бол: "Эхлээд апп-аа нүүрэндээ нэм" гэж харуул.
   - Үгүй бол товчны click дотор Notification.requestPermission() → pushManager.subscribe
     ({ userVisibleOnly: true, applicationServerKey: public key-ээс Uint8Array }).
   - Firestore pushSubs/{endpoint-ийн SHA-256 hex} — { endpoint, keys: { p256dh, auth }, createdAt: serverTimestamp() }.
     Талбарын нэрийг яг ингэж бич.
   - Амжилттай бол товч "Мэдэгдэл асаалттай ✓" болно. Дахин дарахад unsubscribe + Firestore-оос устга.
2. public/sw.js-д нэм:
   - push: event.data.json() → { title, body, url } → showNotification(title, { body, icon: "/icon-512.png", data: { url } }).
   - notificationclick: мэдэгдлийг хааж, url-ийг нээ.

BACKEND — api/alert.js (Vercel). web-push сан, env: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, ALERT_SECRET.
Firestore-д api/_firebase.js-ээр (энгийн Firebase JS SDK) хандана.
1. ?key нь ALERT_SECRET биш бол 401.
2. Эхлээд https://<host>/api/air-ийг fetch хийж шинэ avgAqi, level ав.
3. ?test=1 бол дүрэмгүйгээр "Туршилт: AQI <avgAqi> — <level>" мессежийг бүгдэд илгээ.
4. Үгүй бол дараах БҮГД үнэн үед л илгээ:
   - avgAqi 151 ба түүнээс их (Муу, Маш муу, Аюултай)
   - Улаанбаатарын цагаар 07:00–22:00
   - alerts/state-ийн lastLevel өөр, ЭСВЭЛ lastSentAt 6 цагаас хуучин
5. Мессеж: title "Агаар: <level>", body "Хотын дундаж AQI <avgAqi>. <ЗӨВЛӨГӨӨ>", url "/".
   ЗӨВЛӨГӨӨ кодонд тогтмол:
   Муу → "Гарахдаа заавал KN95 маск зүүгээрэй."
   Маш муу → "N95 маск зүүж, гадаа гарахаа цөөлөөрэй. Цонхоо хаа."
   Аюултай → "Гэртээ байгаарай, хүүхдээ гадаа бүү гарга."
6. pushSubs-ийн бүх баримт руу илгээ. 404 / 410 алдаа ирвэл тэр баримтыг устга.
7. alerts/state-д { lastLevel, lastSentAt: serverTimestamp(), sent } хадгал.
8. JSON буцаа: { sent, removed, skipped: шалтгаан эсвэл null }.

FIRESTORE RULES-ийг шинэчилж deploy хий:
- pushSubs: create — зөвхөн endpoint, keys, createdAt талбартай; delete, read — зөвшөөр.
- alerts/state: read, write — зөвхөн lastLevel, lastSentAt, sent талбар.

ХИЙХГҮЙ: Firebase Cloud Messaging, OneSignal, firebase-admin, service account ашиглахгүй.
```

## 3. Алдаа засах

```text
/api/alert дуудахад алдаа гарлаа. Vercel Logs:
<алдааг бүтнээр хуул>
Зөвхөн үүнийг зас.
```

## Adult бонус — ойрын станцаар

```text
"Мэдэгдэл авах" дарахад GPS-ээр хамгийн ойр станцыг олж pushSubs-д station: <uid> нэм (байршлыг хадгалахгүй).
api/alert: хотын дундаж биш, хүн бүрт өөрийн станцын AQI-аар шалгаж илгээ.
Мессежид станцын нэрийг оруул: "Баянхошуу орчимд AQI 182 — Муу".
Firestore Rules-ийн pushSubs create-д station талбарыг зөвшөөр.
```
