# Хичээл 7 — PWA, push мэдэгдэл: агаар муудахад утас өөрөө анхааруулна

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

120 мин · Хүүхэд + Adult хамт · Өмнөх: [Хичээл 6](../Хичээл%206%20-%20Утасны%20апп) (нэг API — олон апп, Expo Go, EAS Update)

| #   | Хэсэг                                      | Хаана   | Хугацаа |
| --- | ------------------------------------------ | ------- | ------- |
| 0   | Kahoot · Энэ 7 хоногийн AI · Гэр бүл юу гэв? | —       | 10 мин  |
| 1   | Хэрэглэгчид хаана байна вэ?                | —       | 10 мин  |
| 2   | Утасны апп — 4 шат, PWA ба Expo            | —       | 15 мин  |
| 3   | Дасгал 1: Вэбээ PWA болгох                 | Хоёулаа | 30 мин  |
| 4   | Дасгал 2: Push мэдэгдэл                    | Хоёулаа | 35 мин  |
| 5   | Дасгал 3: Аюултай үед автоматаар           | Desktop | 10 мин  |
| 6   | Дүгнэлт, гэрийн даалгавар                  | —       | 10 мин  |

> Хэсэг бүр дээр **дарж нээнэ**.
>
> **Хичээлээс өмнө:** Хичээл 5-ын cron-job.org account, Хичээл 6-ын Node.js. Утас: Android — Chrome, iPhone — Safari (iOS 16.4+).

---

<details>
<summary><b>0. Kahoot · Энэ 7 хоногийн AI · Гэр бүл юу гэв?</b> · 10 мин</summary>

<br>

1. [Kahoot: Хичээл 7](https://create.kahoot.it/details/249b6e03-76f8-4447-8388-6694ede0d0ec) — сурагчид [kahoot.it](https://kahoot.it)-д PIN оруулна.
2. [Weekly Dose of AI — 2026-12-18](../../../weekly-ai/2026-12-18/README.md): 16 настай хүү 1 өдөрт $22,700, 13 настай охины AI апп. Тэд юу хийсэн бэ — **жижиг асуудал → бүтээх → хүмүүст үзүүлэх**.
3. Хичээл 6-ын гэрийн даалгавар: Expo QR-ыг гэр бүлээрээ нээлгэхэд "ойлгомжгүй" гэсэн зүйлс → самбарт.

<details>
<summary>Тайлбар</summary>

Хуудсыг ангид [index.html](../../../weekly-ai/2026-12-18/index.html)-ээр браузерт нээж үзүүлнэ.

</details>

</details>

<details>
<summary><b>1. Хэрэглэгчид хаана байна вэ?</b> · 10 мин</summary>

<br>

<img src="images/phone-vs-web.svg" width="900">

Манай вэб апп ажиллаж байна — гэхдээ хүн **өөрөө санаж**, линкээ олж нээх ёстой. Утсан дээрх цагийн ~90% апп дотор өнгөрдөг. Icon утасны нүүрэнд байж, агаар муудахад **утас өөрөө** хэлдэг бол хэрэглэгч буцаж ирнэ.

**Бодоод хэл:** 100 хүн линкийг нээсэн. Icon, мэдэгдэлгүй бол 7 хоногийн дараа хэд нь дахин нээх вэ? Мэдэгдэлтэй бол?

<details>
<summary>Эх сурвалж</summary>

- [StatCounter — Mobile vs Desktop](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/worldwide) (2026.10: утас 59.9%)
- Sensor Tower, State of Mobile 2026 — утсан дээрх цагийн ~90% апп дотор
- [DataReportal — Digital 2027: Mongolia](https://datareportal.com/reports/digital-2027-mongolia) (3.04 сая хэрэглэгч, 85.1%) · [Digital 2026: Mongolia](https://datareportal.com/reports/digital-2026-mongolia) (4.97 сая утасны холболт)

</details>

</details>

<details>
<summary><b>2. Утасны апп — 4 шат, PWA ба Expo</b> · 15 мин</summary>

<br>

<img src="images/mobile-map.svg" width="900">

**PWA** (Progressive Web App) = манай вэб сайт + утасны нүүрэнд icon + push мэдэгдэл. Шинэ код бичихгүй, Store-гүй.

| | PWA (өнөөдөр) | Expo апп (Хичээл 6) |
| - | ------------- | ------------------- |
| Код | Одоогийн вэб — хэдэн файл нэмнэ | Шинэ `App.js` |
| Суулгах | Линк → "Нүүрэнд нэмэх" | Expo Go эсвэл Store |
| Үнэ | Үнэгүй | Google Play $25, Apple $99 / жил |
| Шинэчлэх | Vercel-д push хийхэд бүгдэд шууд | Store-ийн шалгалт (хэдэн өдөр) эсвэл `eas update` |
| Push мэдэгдэл | Android — шууд; iPhone — нүүрэнд нэмсний дараа | Бүрэн |
| Утасны боломж | Хязгаартай (widget, Bluetooth гэх мэтгүй) | Бүрэн |
| Store-д хайж олох | Үгүй | Тийм |

**Дүгнэлт:** эхлээд PWA-аар хэрэглэгч байгаа эсэхийг шалга → олон хүн хэрэглэвэл Store апп.

<details>
<summary>Нэр томъёо</summary>

| Үг | Утга |
| -- | ---- |
| Native | Утас бүрийн өөрийн хэл: iPhone — Swift, Android — Kotlin |
| Cross-platform | 1 код → 2 утас: React Native (Expo) — JavaScript, Flutter — Dart |
| PWA | Вэб сайт, гэхдээ апп шиг суудаг, мэдэгдэл илгээдэг |
| Service worker | Вэбийн ард ажилладаг жижиг файл — апп хаалттай ч мэдэгдэл хүлээж авна |

</details>

</details>

<details>
<summary><b>3. Дасгал 1: Вэбээ PWA болгох</b> · 30 мин</summary>

<br>

**Зорилго:** апп утасны нүүрэнд өөрийн icon-той суугаад, browser-ийн мөргүй нээгдэнэ.

1. Gemini-ээр icon зур, AI Studio-д PWA болгуул: [prompts/pwa.md](prompts/pwa.md).
2. Push → Vercel. **Анхаар:** PWA зөвхөн `*.vercel.app` дээр ажиллана, AI Studio preview-д биш.
3. Утсаараа суулга:
   - **Android:** Chrome → сайт → **Апп суулгах** товч (эсвэл ⋮ → **Install app**)
   - **iPhone:** Safari → сайт → **Share** → **Add to Home Screen**
4. **Шалга:**

| Шалгах | Хүлээгдэх |
| ------ | --------- |
| Утасны нүүр | Өөрийн icon, "Агаар" нэртэй |
| Нээхэд | Browser-ийн хаягийн мөр байхгүй |
| Компьютер | Chrome-ийн хаягийн мөрөнд суулгах icon гарна |

<details>
<summary>Ажиллахгүй байвал</summary>

| Алдаа | Засвар |
| ----- | ------ |
| Суулгах товч гарахгүй | Компьютерийн Chrome → F12 → **Application → Manifest** → алдааг [prompts/pwa.md](prompts/pwa.md)-ийн "Алдаа засах"-аар өг |
| Icon гарахгүй, саарал үсэг | `icon-512.png` хадгалагдсан эсэх: `https://<сайт>.vercel.app/icon-512.png` нээ |
| iPhone-д "Add to Home Screen" байхгүй | Safari биш browser байна. Safari-аар нээ |
| Хуучин хувилбар гарсаар | Апп-аа бүрэн хааж дахин нээ — service worker шинэчлэгдэнэ |

</details>

</details>

<details>
<summary><b>4. Дасгал 2: Push мэдэгдэл</b> · 35 мин</summary>

<br>

**Зорилго:** "Мэдэгдэл авах" дарсан хүн бүрт апп хаалттай байхад ч мэдэгдэл ирнэ.

<img src="images/push-flow.svg" width="900">

Firebase Cloud Messaging (FCM)-ээр, Expo-гийн push tool шиг **3 шатаар**. Шат бүрийн дараа шалга — ажиллахгүй бол алдаа **тэр шатанд** л байна.

| Шат | Юуг шалгана | Хаана |
| --- | ----------- | ----- |
| 1 | Компьютер дээр Firebase Console-оос мэдэгдэл ирэх үү | Desktop |
| 2 | Утсан дээр ирэх үү | Хоёулаа |
| 3 | `api/alert` бүгд рүү өөрөө илгээх үү | Desktop |

**Бэлтгэл:** Firebase Console-оос Web Push түлхүүр ав — [prompts/push.md — 1](prompts/push.md).

**Шат 1 — Console-оос компьютер руу**

1. AI Studio chat-д [prompts/push.md — 2](prompts/push.md)-ийн prompt-ыг өг → push → Vercel.
2. Компьютерийн Chrome-д сайтаа нээ → **Мэдэгдэл авах** → **Allow** → **Token хуулах**.
3. Firebase Console → **Messaging** → **Send test message** → token-оо буулга → **Test**: [prompts/push.md — 3](prompts/push.md).
4. **Шалга:** дэлгэцийн буланд "Туршилт" гарав уу?

**Шат 2 — Console-оос утас руу**

5. Утсан дээрх **суусан** апп-аа нээ → **Мэдэгдэл авах** → **Allow** → Firestore `pushTokens`-д 2 дахь баримт гарав уу?
6. Тэр баримтын `token`-ийг компьютер дээрээ хуулж 3-р алхмыг давт.
7. **Шалга:** утас түгжээтэй байхад ирэв үү? Дарахад апп нээгдэв үү?

**Шат 3 — сервер өөрөө илгээнэ**

8. Service account-аа Vercel env-д хий: [prompts/push.md — 4](prompts/push.md). Анхааруулгыг заавал унш.
9. AI Studio chat-д [prompts/push.md — 5](prompts/push.md)-ийн prompt-ыг өг → push → Vercel → **Redeploy** (env шинээр нэмсэн тул).
10. Браузерт нээ:

```text
https://<сайт>.vercel.app/api/alert?key=<ALERT_SECRET>&test=1
```

11. **Шалга:** `sent` 2 гарч, компьютер, утас хоёуланд AQI-тай мэдэгдэл ирэв үү?

<details>
<summary>Яагаад 3 түлхүүр?</summary>

| Түлхүүр | Хаана | Юунд |
| ------- | ----- | ---- |
| Web Push key | Апп дотор — хэн ч харж болно | Утас "энэ сайтаас мэдэгдэл авна" гэж бүртгүүлнэ |
| Service account | **Зөвхөн** Vercel env | Сервер таны нэрийн өмнөөс FCM-ээр илгээж, Firestore-д бичнэ. **Бүх эрхтэй** — алдвал хэн ч таны Firebase-ийг удирдана |
| `ALERT_SECRET` | Vercel env + cron-ийн URL | `api/alert`-ийг танихгүй хүн дуудаж, бүх хэрэглэгч рүү spam хийхээс хамгаална |

</details>

<details>
<summary>Ажиллахгүй байвал</summary>

| Алдаа | Засвар |
| ----- | ------ |
| Шат 1: Test дарсан ч юу ч гарахгүй | Windows / Mac-ийн тохиргоонд Chrome-ийн мэдэгдэл унтраастай байж болно. Апп нээлттэй бол дээд хэсэгт мөр гарна — апп-аа хаагаад дахин туршаад үз |
| Шат 1: `getToken` алдаа | Vercel линкээр нээсэн эсэх (AI Studio preview-д `sw.js` байхгүй). Web Push key зөв эсэх |
| iPhone: товч дарахад юу ч болохгүй | Safari-аас биш, **нүүрэнд суусан** апп-аас дар. iOS 16.4+ |
| Зөвшөөрөл асуухгүй, шууд "blocked" | Өмнө нь **Block** дарсан. Android: Chrome → сайтын тохиргоо → Notifications → Allow. iPhone: Settings → Notifications → Агаар |
| Шат 3: **Generate new private key** идэвхгүй / "policy" алдаа | Сургууль, байгууллагын Google account хориглодог. Хувийн Gmail-ийн Firebase project ашигла |
| Шат 3: `401` | `key` буруу эсвэл env нэмээд Redeploy хийгээгүй |
| Шат 3: `sent: 0` | `pushTokens` хоосон — 2, 5-р алхмыг давт |
| Шат 3: `500` | Vercel → **Logs** → [Алдаа засах](prompts/push.md) prompt. Ихэвчлэн `FIREBASE_SERVICE_ACCOUNT`-ийг дутуу хуулсан |
| Firestore-д бичигдэхгүй | Rules шинэчлэгдээгүй — AI Studio-д "Firestore Rules-ийг deploy хий" |

</details>

**Adult бонус:** хотын дундаж биш, хүн бүрийн **ойрын станц**-аар — [prompts/push.md](prompts/push.md)-ийн доод хэсэг.

</details>

<details>
<summary><b>5. Дасгал 3: Аюултай үед автоматаар</b> · 10 мин</summary>

<br>

**Зорилго:** хэн ч юу ч дараагүй байхад AQI 151+ болмогц мэдэгдэл явна.

1. [cron-job.org](https://cron-job.org) → **Create cronjob** (Хичээл 5-ынхын хажууд 2 дахь).
2. URL: `https://<сайт>.vercel.app/api/alert?key=<ALERT_SECRET>` · **Every 30 minutes** → **Create**.
3. **Шалга:** job → **History** → `200 OK`. Хариу дээр `skipped` юу гэж байна?

| `skipped` | Утга |
| --------- | ---- |
| `null` | Илгээсэн — утсаа хар |
| AQI бага | Агаар цэвэр — сайн мэдээ |
| Шөнө | 22:00–07:00 — хүнийг сэрээхгүй |
| Аль хэдийн илгээсэн | 6 цагт нэгээс олон биш — spam биш |

<details>
<summary>Яагаад ийм олон дүрэм?</summary>

Мэдэгдэл олон ирвэл хүн **унтраана** — тэгвэл хэзээ ч эргэж ирэхгүй. Сайн мэдэгдэл: ховор, хэрэгтэй үед, юу хийхийг хэлдэг.

</details>

</details>

<details>
<summary><b>6. Дүгнэлт, гэрийн даалгавар</b> · 10 мин</summary>

<br>

| Ойлголт | Нэг өгүүлбэрээр |
| ------- | --------------- |
| PWA | Вэб сайт + нүүрэнд icon + мэдэгдэл, Store-гүй |
| Service worker | Апп хаалттай ч мэдэгдэл хүлээж авдаг файл |
| Түлхүүр | Web Push key — апп-д; service account — зөвхөн Vercel env-д |
| Push | cron → `api/alert` → FCM → утас |
| Сайн мэдэгдэл | Ховор, хэрэгтэй үед, юу хийхийг хэлнэ |

**Гэрийн даалгавар (маргааш):**

| # | Даалгавар | Хаана |
| - | --------- | ----- |
| 1 | Гэр бүлийн **3 хүнд** апп-аа суулгаж, мэдэгдлийг асаалга → Firestore `pushTokens`-ийн тоог screenshot | Mobile |
| 2 | Хичээл 6-ын **10 хүний** жагсаалтаа авчир — Хичээл 8-д launch хийнэ | — |

</details>
