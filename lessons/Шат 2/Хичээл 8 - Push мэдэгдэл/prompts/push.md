# Хичээл 8 — Push мэдэгдэл (Web Push)

> **Яагаад Firebase Messaging биш вэ?** AI Studio-гийн үнэгүй Firebase project (Starter Tier) нь Messaging, Web Push key, service account-ыг зөвшөөрдөггүй. Web Push бол browser-ийн өөрийн стандарт — үнэгүй, карт хэрэггүй.

## 1. AI Studio chat — push нэмэх (Дасгал 1)

Юу ч солихгүй, бүтнээр нь хуул:

```text
Апп-д push мэдэгдэл нэм. Стандарт Web Push, npm "web-push" сан ашигла.
Аппын одоогийн бүтэц (framework, хавтас, Firestore холболт)-ийг дага.

ENV (Vercel-д байна, утгыг нь кодод бүү бич, NEXT_PUBLIC_ / VITE_ угтвар бүү нэм):
VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, ALERT_SECRET

1. СЕРВЕР: GET /api/push-key → { publicKey: VAPID_PUBLIC_KEY }. Env байхгүй бол 503.

2. ТОВЧ "🔔 Мэдэгдэл авах" — нүүр хуудасны дээд хэсэгт, утсан дээр ч харагдана. Дарахад:
   - iPhone бөгөөд нүүрэнд суугаагүй бол: "Эхлээд апп-аа нүүрэндээ нэмээрэй" гэж харуул.
   - Notification.requestPermission() → pushManager.subscribe({ userVisibleOnly: true,
     applicationServerKey: publicKey }) — одоо байгаа /sw.js-ийн registration-аар.
   - Firestore pushSubs/{endpoint-ийн SHA-256 hex} — { endpoint, p256dh, auth, createdAt: serverTimestamp() }.
     Баримт аль хэдийн байвал дахин бүү бич.
   - Амжилттай бол "Мэдэгдэл асаалттай ✓" болно. Дахин дарахад зөвхөн unsubscribe() хий.
   - Алдаа гарвал монголоор ойлгомжтой харуул.

3. public/sw.js-д нэм (одоо байгаа кодыг бүү өөрчил):
   - push: JSON { title, body, url } → showNotification, icon нь апп-ын icon.
   - notificationclick: мэдэгдлийг хааж, url-ийг нээ.

4. СЕРВЕР: GET /api/alert (cache хийхгүй)
   - ?key нь ALERT_SECRET биш эсвэл ALERT_SECRET хоосон бол 401.
   - /api/air-ийн ашигладаг функцээр avgAqi, level ав.
   - ?test=1 биш бөгөөд avgAqi 151-ээс бага бол илгээхгүй: { sent: 0, failed: 0, skipped: "AQI бага" }.
   - Мэдэгдлийн текст = тоо → эрсдэл → юу хийх. Яг ингэж бич, AI-аар бүү зохио:
     Гарчиг: "УБ-ын агаар <avgAqi> · <level>" (test бол урд нь "Туршилт · ").
     300-аас их → "«Зүгээр» гэж бүү бодоорой: амьсгал боогдож, зүрхний өвчин сэдэрч болзошгүй. Гадаа бүү гар, цонхоо хаа."
     200-аас их → "Нарийн тоос цусанд нэвтэрч, зүрх, уушгинд хортой. Хүүхдээ гадаа бүү гарга. Гарах бол N95 маск заавал."
     150-аас их → "Утаа уушгинд гүн орж, ханиалгуулж, толгой өвтгөнө. N95 маск зүүж, цонхоо хаагаарай."
     бусад (зөвхөн test) → "Агаар аюултай түвшинд хүрээгүй байна. Муудвал танд шууд мэдэгдэнэ."
   - web-push 4.x нь default export-гүй: import { sendNotification } from 'web-push' гэж бич (import webpush from ... БИШ).
     pushSubs-ийг уншиж, sendNotification(sub, payload, { vapidDetails: { subject, publicKey, privateKey } })-ээр
     бүгдэд илгээ (Promise.allSettled). subject: сайтын https хаяг.
   - Хариу: { sent, failed, skipped: null }.

5. FIRESTORE RULES — pushSubs нэмж, deploy хий. Бусад дүрмийг бүү өөрчил:
   - read: зөвшөөр. update, delete: хориглоно.
   - create: зөвхөн endpoint, p256dh, auth, createdAt талбартай; createdAt == request.time;
     endpoint 1000, p256dh 200, auth 100 тэмдэгтээс богино string; endpoint нь зөвхөн эдгээрээр эхэлнэ:
     https://fcm.googleapis.com/ · https://web.push.apple.com/ ·
     https://updates.push.services.mozilla.com/ · https://<нэр>.notify.windows.com/

ХИЙХГҮЙ: Firebase Messaging, firebase-admin, OneSignal. Бусад дизайн, хуудсыг өөрчлөхгүй.
```

> Түлхүүр, туршилтын алхам: [readme.md](../readme.md). Түлхүүрээ нэг л удаа үүсгэ — сольвол өмнө бүртгүүлсэн хүмүүс товчоо 2 удаа дарж дахин бүртгүүлнэ.

## 2. Алдаа засах

`api/alert` → **500**, Vercel Logs-д `reading 'setVapidDetails'` гэж гарвал:

```text
web-push 4.x нь ESM бөгөөд default export-гүй тул production дээр webpush undefined болж байна.
Зөвхөн api/alert файлыг зас: import { sendNotification } from 'web-push' болгож, setVapidDetails-ийг хасаад
sendNotification(sub, payload, { vapidDetails: { subject, publicKey, privateKey } }) гэж дууд.
Өөр файл бүү өөрчил, build бүү ажиллуул.
```

Бусад алдаа:

```text
Push мэдэгдэл ажиллахгүй байна. Хийсэн алхам: <товч дарсан / api/alert нээсэн>
Гарсан алдаа: <алдааг бүтнээр хуул — түлхүүр орсон бол тэр хэсгийг устга>
Зөвхөн үүнийг зас.
```

## Adult бонус — ойрын станцаар

```text
"Мэдэгдэл авах" дарахад GPS-ээр хамгийн ойр станцыг олж pushSubs-д station: <станцын id> нэм
(байршлыг хадгалахгүй). api/alert: хотын дунджаар биш, хүн бүрийн станцын AQI-аар шалгаж илгээ.
Мессежид станцын нэрийг оруул. Firestore Rules-ийн pushSubs create-д station талбарыг зөвшөөр.
```
