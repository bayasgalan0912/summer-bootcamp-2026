# Дасгал 2, 3 — Push мэдэгдэл (Firebase Cloud Messaging)

## 1. Түлхүүр (Firebase Console)

Firebase Console → ⚙ **Project settings** → **Cloud Messaging** → **Web Push certificates** → **Generate key pair** → гарсан түлхүүрийг хуул (нууц биш, апп-д орно).

## 2. AI Studio chat — мэдэгдэл авах товч (Шат 1, 2)

`<VAPID_KEY>`-г 1-р алхмын түлхүүрээр соль:

```text
Firebase Cloud Messaging (FCM)-ээр push мэдэгдэл нэм. Web Push key (нууц биш): <VAPID_KEY>

APP:
1. "Мэдэгдэл авах" товч. Дарахад:
   - firebase/messaging isSupported() false бол: "Энэ төхөөрөмж мэдэгдэл дэмжихгүй" гэж харуул.
   - iPhone бөгөөд нүүрэнд суугаагүй (standalone биш) бол: "Эхлээд апп-аа нүүрэндээ нэм" гэж харуул.
   - Үгүй бол товчны click дотор Notification.requestPermission() →
     getToken(messaging, { vapidKey, serviceWorkerRegistration: одоо байгаа /sw.js-ийн registration }).
   - Firestore pushTokens/{token-ийн SHA-256 hex} — { token, createdAt: serverTimestamp() }. Талбарын нэрийг яг ингэж бич.
   - Амжилттай бол товч "Мэдэгдэл асаалттай ✓" болно. Дахин дарахад deleteToken + Firestore-оос устга.
2. Мэдэгдэл асаалттай үед доор нь жижиг "Token хуулах" товч — token-ийг clipboard-д хуулж, доор нь textarea-д харуул.
3. Апп нээлттэй үед ирсэн мэдэгдлийг onMessage-ээр дэлгэцийн дээд хэсэгт жижиг мөрөөр харуул.
4. public/sw.js-д (тусдаа firebase-messaging-sw.js бүү үүсгэ):
   - firebase-app-compat, firebase-messaging-compat-ийг importScripts хий, ижил firebaseConfig-оор initializeApp.
   - messaging.onBackgroundMessage — notification.title, notification.body-г showNotification
     (icon: "/icon-512.png", data: { url: data.url эсвэл "/" }). Firebase өөрөө харуулсан бол давхар бүү харуул.
   - notificationclick: мэдэгдлийг хааж, url-ийг нээ.

FIRESTORE RULES-ийг шинэчилж deploy хий:
- pushTokens: create — зөвхөн token, createdAt талбартай; delete — зөвшөөр; read, update — хориглоно.

ХИЙХГҮЙ: OneSignal ашиглахгүй. api/ одоо бүү хий.
```

## 3. Firebase Console-оос туршилт (Шат 1, 2)

1. Апп-ын **Token хуулах** (утсан дээр бол Firestore → `pushTokens` → `token` талбараас компьютер дээр хуул).
2. Firebase Console → **Messaging** → **Create your first campaign** (эсвэл **New campaign**) → **Firebase Notification messages**.
3. **Notification title:** `Туршилт` · **Notification text:** `AQI 180 — Муу` → баруун талд **Send test message**.
4. **Add an FCM registration token** → token-оо буулга → **+** → **Test**.

## 4. Service account (Шат 3)

1. Firebase Console → ⚙ **Project settings** → **Service accounts** → **Generate new private key** → `.json` файл татагдана.
2. Файлыг Notepad / VSCode-оор нээ → **бүх** текстийг хуул.
3. Vercel → project → **Settings → Environment Variables**:

| Нэр | Утга |
| --- | ---- |
| `FIREBASE_SERVICE_ACCOUNT` | `.json` файлын бүх текст (`{` … `}`) |
| `ALERT_SECRET` | Өөрөө зохиосон урт үг, жишээ `utaa-2026-bold` |

4. `.json` файлаа **устга** (Recycle Bin-ээс ч).

> Service account = таны Firebase-ийн **бүх эрх**. AI Studio chat, GitHub, Messenger, screenshot — хаана ч бүү оруул. Зөвхөн Vercel env-д.

## 5. AI Studio chat — илгээгч backend (Шат 3)

```text
BACKEND — api/alert.js (Vercel). firebase-admin сан.
Түлхүүр: JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT) → admin.credential.cert. Мөн env ALERT_SECRET.
firebase-admin-ийг ЗӨВХӨН api/alert.js-д (эсвэл api/_admin.js) ашигла. Бусад api/ файлыг бүү өөрчил.
Service account-ийг код, файл, лог-д хэзээ ч бүү бич.

1. ?key нь ALERT_SECRET биш бол 401.
2. Эхлээд https://<host>/api/air-ийг fetch хийж шинэ avgAqi, level ав.
3. ?test=1 бол дүрэмгүйгээр "Туршилт: AQI <avgAqi> — <level>" мессежийг бүгдэд илгээ.
4. Үгүй бол дараах БҮГД үнэн үед л илгээ:
   - avgAqi 151 ба түүнээс их (Муу, Маш муу, Аюултай)
   - Улаанбаатарын цагаар 07:00–22:00
   - alerts/state-ийн lastLevel өөр, ЭСВЭЛ lastSentAt 6 цагаас хуучин
5. Мессеж: notification { title: "Агаар: <level>", body: "Хотын дундаж AQI <avgAqi>. <ЗӨВЛӨГӨӨ>" }, data { url: "/" }.
   ЗӨВЛӨГӨӨ кодонд тогтмол:
   Муу → "Гарахдаа заавал KN95 маск зүүгээрэй."
   Маш муу → "N95 маск зүүж, гадаа гарахаа цөөлөөрэй. Цонхоо хаа."
   Аюултай → "Гэртээ байгаарай, хүүхдээ гадаа бүү гарга."
6. admin.firestore()-оор pushTokens-ийн бүх token-ийг уншиж messaging().sendEachForMulticast-аар илгээ (500-аар хувааж).
   registration-token-not-registered / invalid-argument алдаатай token-ийг устга.
7. alerts/state-д { lastLevel, lastSentAt: serverTimestamp(), sent } хадгал (admin-аар).
8. JSON буцаа: { sent, removed, skipped: шалтгаан эсвэл null }.

FIRESTORE RULES-ийг шинэчилж deploy хий:
- alerts/state: апп-аас уншиж, бичих шаардлагагүй — read, write хориглоно (сервер admin-аар хандана).
```

## 6. Алдаа засах

```text
/api/alert дуудахад алдаа гарлаа. Vercel Logs:
<алдааг бүтнээр хуул — service account-ийн текст орсон бол тэр хэсгийг устга>
Зөвхөн үүнийг зас.
```

## Adult бонус — ойрын станцаар

```text
"Мэдэгдэл авах" дарахад GPS-ээр хамгийн ойр станцыг олж pushTokens-д station: <uid> нэм (байршлыг хадгалахгүй).
api/alert: хотын дундаж биш, станц бүрээр бүлэглэж, тухайн станцын AQI-аар шалгаж илгээ.
Мессежид станцын нэрийг оруул: "Баянхошуу орчимд AQI 182 — Муу".
Firestore Rules-ийн pushTokens create-д station талбарыг зөвшөөр.
```
