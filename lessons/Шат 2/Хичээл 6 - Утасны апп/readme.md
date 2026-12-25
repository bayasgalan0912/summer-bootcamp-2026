# Хичээл 6 — Утасны апп: нэг API — олон апп

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

120 мин · Хүүхэд + Adult хамт · Өмнөх: [Хичээл 5](../Хичээл%205%20-%20AI%20тайлбар,%20зар,%20админ) (cron, AI тайлбар, зар, админ)

| #   | Хэсэг                                        | Хаана   | Хугацаа |
| --- | -------------------------------------------- | ------- | ------- |
| 0   | Зараа хэдэн хүн харсан бэ?                   | —       | 5 мин   |
| 1   | Нэг API — олон апп                           | —       | 5 мин   |
| 2   | Утасны апп хэрхэн хийгддэг вэ?               | —       | 15 мин  |
| 3   | Дасгал 1: Expo төсөл үүсгэж утсандаа нээх    | Хоёулаа | 20 мин  |
| 4   | Дасгал 2: Prompt-оор вэб апп-ын логиктой болгох | Хоёулаа | 35 мин  |
| 5   | Дасгал 3: Бусдад үзүүлэх — EAS Update        | Хоёулаа | 10 мин  |
| 6   | Нэмэлт: Google Maps ажиллахгүй бол — Leaflet | Desktop | 10 мин  |
| 7   | Дүгнэлт, гэрийн даалгавар                    | —       | 10 мин  |

> Хэсэг бүр дээр **дарж нээнэ**.
>
> **Хичээлээс өмнө:** компьютерт [Node.js LTS](https://nodejs.org) + agent (VSCode Copilot, Codex эсвэл Antigravity) нэвтэрсэн, утсанд **Expo Go** (App Store / Play Store, үнэгүй), [expo.dev](https://expo.dev/signup) account (үнэгүй). Компьютер, утас **нэг Wi-Fi**-д.

---

<details>
<summary><b>0. Зараа хэдэн хүн харсан бэ?</b> · 5 мин</summary>

<br>

Админаас views, clicks, CTR-ээ үзүүл (Хичээл 5-ын гэрийн даалгавар). Хамгийн их CTR-тэй хүн юугаараа ялгаатай байв?

</details>

<details>
<summary><b>1. Нэг API — олон апп</b> · 5 мин</summary>

<br>

<img src="images/one-api.svg" width="900">

Figma: [Infrastructure diagram](https://www.figma.com/board/zpFnrezaeyvsCBLeBvTSIt/%D0%A8%D0%B0%D1%82-2-%E2%80%94-%D0%90%D0%B3%D0%B0%D0%B0%D1%80%D1%8B%D0%BD-%D0%B1%D0%BE%D1%85%D0%B8%D1%80%D0%B4%D0%BB%D1%8B%D0%BD-%D0%BC%D1%8D%D0%B4%D1%8D%D0%B3%D0%B4%D1%8D%D0%BB--Infrastructure?node-id=0-1&t=A9N8pzkodkjy3hqM-1)

Backend хийсний ашиг одоо гарна: вэб, утас, ChatGPT — бүгд **нэг** `api/air`-аас уншина. Утасны апп WAQI токен, Firestore-ийг мэдэх шаардлагагүй.

| Backend-гүй бол | Backend-тэй |
| --------------- | ----------- |
| Утасны апп бүрт токен хийнэ — хэн ч хулгайлна | Токен зөвхөн Vercel-д |
| WAQI-аас татах, түвшин тооцох кодыг дахин бичнэ | 1 мөр: `fetch('/api/air')` |
| Засвар хийхэд апп бүрийг шинэчилнэ | Backend-ээ засахад бүгд шинэчлэгдэнэ |

<details>
<summary>Өөр вэб сайт таны API-г уншихыг хүсвэл — CORS</summary>

Browser өөр сайтын API-г уншихыг хаадаг. Backend "хэн ч уншиж болно" гэж зөвшөөрөх ёстой — CORS header: [prompts/cors.md](prompts/cors.md). Утасны апп browser биш тул **хэрэггүй**.

</details>

</details>

<details>
<summary><b>2. Утасны апп хэрхэн хийгддэг вэ?</b> · 15 мин</summary>

<br>

**Утасны апп хийх 3 зам.** Өнөөдөр 2-р замаар — нэг кодоор iPhone, Android хоёуланд.

<img src="images/mobile-ways.svg" width="900">

**Код утсанд хэрхэн очдог вэ.** Agent `App.js` бичнэ → `npx expo start` кодыг багцална → утасны Expo Go QR-аар татаж ажиллуулна.

<img src="images/expo-dev.svg" width="900">

**Апп-ын бүтэц.** Апп өөрөө юу ч тооцоолохгүй — вэб апп-тай **ижил** backend-ээс уншина.

<img src="images/mobile-arch.svg" width="900">

<details>
<summary>Expo Go ба жинхэнэ апп — ялгаа</summary>

| | Expo Go (өнөөдөр) | Жинхэнэ апп |
| - | ----------------- | ----------- |
| Суулгах | Expo Go → QR | Play Store / App Store |
| Компьютер | Хөгжүүлэхэд `npx expo start`; бусдад `eas update`-ээр — хэрэггүй | Хэрэггүй |
| Үнэ | Үнэгүй | Google Play $25 нэг удаа, Apple $99 / жил |
| Хэрхэн | — | `eas build` → `.apk` / `.ipa` |

</details>

</details>

<details>
<summary><b>3. Дасгал 1: Expo төсөл үүсгэж утсандаа нээх</b> · 20 мин</summary>

<br>

**Зорилго:** хоосон апп утсан дээр нээгдэж, кодоо сольход шууд өөрчлөгдөх.

1. Agent-аа нээ → **Terminal** (VSCode, Antigravity: `` Ctrl+` ``). Node шалга:

```bash
node -v
```

2. Төсөл үүсгэ (1–2 мин):

```bash
npx create-expo-app@latest air-app --template blank
```

3. Хавтсаа agent-д нээ: **File → Open Folder → `air-app`**. Terminal-д:

```bash
npx expo start
```

4. Terminal-д QR гарна. Утсаараа уншуул:
   - **Android:** Expo Go → **Scan QR code**
   - **iPhone:** эхлээд terminal-д `npx expo login`, Expo Go-д (баруун дээд icon) **ижил account**-аар нэвтэр → Camera апп → линк дээр дар
5. **Шалга:** `App.js`-ийн `Open up App.js...` текстийг өөрийн нэрээр соль → **Ctrl+S** → утсанд 1–2 секундэд солигдов уу?

<details>
<summary>Файлууд юу вэ?</summary>

| Файл | Юу вэ |
| ---- | ----- |
| `App.js` | Дэлгэц — бид зөвхөн үүнийг засна |
| `app.json` | Апп-ын нэр, icon |
| `assets/` | Зураг, icon |
| `AGENTS.md` | AI agent-д зориулсан Expo-гийн заавар |
| `node_modules/` | Суусан сангууд — бүү оролд |

</details>

<details>
<summary>Ажиллахгүй байвал</summary>

| Алдаа | Засвар |
| ----- | ------ |
| `node` танигдахгүй | Node.js LTS суулгаад terminal-аа хааж дахин нээ |
| PowerShell: `running scripts is disabled` | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` → Y. Эсвэл Terminal-ын **+** → Command Prompt |
| QR уншаад удаан ачаалж, алдаа өгнө | Нэг Wi-Fi биш эсвэл сургуулийн Wi-Fi хаасан → `Ctrl+C` → `npx expo start --tunnel`. Эсвэл утасныхаа hotspot-д компьютерээ холбо |
| iPhone: `You need to be signed in to Expo Go and Expo CLI` | `npx expo login` + Expo Go-д ижил account → **Try Again** |
| `Project is incompatible with this version of Expo Go` | Store-оос Expo Go-гоо шинэчил |
| Утсанд өөрчлөлт гарахгүй | Файлаа Save хийсэн үү? Утсаа сэгсэрч → **Reload** |

</details>

</details>

<details>
<summary><b>4. Дасгал 2: Prompt-оор вэб апп-ын логиктой болгох</b> · 35 мин</summary>

<br>

**Зорилго:** вэб апп-тай **ижил тоо**, ижил логиктой утасны апп — нэг prompt-оор.

1. Browser-т `https://<сайт>.vercel.app/api/air` нээ → JSON-ын эхний хэсгийг хуул (2–3 станц хангалттай).
2. `DESIGN.md` байвал `air-app` хавтсанд хуул.
3. Agent-ийн чатыг **Agent** горимд, хурдан загвар сонго → [prompts/expo-app.md](prompts/expo-app.md)-ийн prompt-ыг өг (`<сайт>`, `<JSON>`-ыг соль).
4. Agent дуусмагц **Keep / Accept** → `npx expo start` ажиллаж байвал утсанд шууд гарна.
5. **Шалга:**

| Шалгах | Хүлээгдэх |
| ------ | --------- |
| AQI тоо | Вэб апп-тай яг ижил |
| Өнгө | AQI-тай таарч байна |
| Доош татах | Цаг шинэчлэгдэнэ |
| Wi-Fi унтрааж татах | "Мэдээлэл ирсэнгүй…" |

6. Алдаа гарвал: улаан дэлгэцийн текстийг **бүтнээр** хуулж, [Алдаа засах prompt](prompts/expo-app.md)-оор өг.

**Free tier — prompt хэмнэх дүрэм:**

| Хий | Яагаад |
| --- | ------ |
| JSON жишээгээ prompt-д буулга | Agent API-г тааж, дахин дахин оролдохгүй |
| Засах файлаа нэрлэ (`App.js`) | Бүх хавтсыг уншиж хүсэлт үрэхгүй |
| "ХИЙХГҮЙ" жагсаалт бич | `AGENTS.md` agent-ийг docs татаж, lint хийлгэхийг заадаг — энэ ажилд хэрэггүй |
| Нэг prompt = нэг боломж | Олон зүйл зэрэг хүсвэл алдаа ихсэнэ |
| Алдааг бүтнээр, "зөвхөн үүнийг зас" | "Ажиллахгүй байна" гэвэл agent таана |
| Шинэ боломж → **шинэ чат** | Урт чат бүх түүхээ дахин илгээж хязгаар хурдан дуусна |
| Энгийн ажилд хурдан загвар (Flash, mini) | Хүчтэй загварыг хэцүү алдаанд хадгал |

**Нэмэлт:** [prompts/expo-app.md](prompts/expo-app.md)-ийн доод хэсгээс таб, AI зөвлөгөө (миний байршил), газрын зураг — **нэг нэгээр**.

<details>
<summary>Ажиллахгүй байвал</summary>

| Алдаа | Засвар |
| ----- | ------ |
| `Unable to resolve module` | Agent сан нэмсэн: `Шинэ сан бүү ашигла, зөвхөн react-native` |
| Дата ирэхгүй | Хаяг `vercel.app/api/air` мөн эсэх; browser-т JSON гарч байна уу |
| Тоо вэбээс өөр | Agent дахин тооцоолсон: `avgAqi, level-ийг API-гаас шууд ав` |
| Agent удаан, олон файл уншиж байна | Зогсоо → шинэ чат → prompt-ын "ХИЙХГҮЙ" хэсгийг шалга |

</details>

<details>
<summary>Push мэдэгдэл яах вэ?</summary>

Expo Go дотор push мэдэгдэл хязгаартай (Android-д ажиллахгүй). Хамгийн хялбар зам — вэб апп-аа PWA болгож push илгээх: [Хичээл 7](../Хичээл%207%20-%20PWA,%20push%20мэдэгдэл).

</details>

</details>

<details>
<summary><b>5. Дасгал 3: Бусдад үзүүлэх — EAS Update</b> · 10 мин</summary>

<br>

**Зорилго:** компьютер унтарсан ч гэр бүл, найз QR уншуулаад апп-ыг нээх.

1. `Ctrl+C`-ээр `expo start`-аа зогсоо. Нэвтэр:

```bash
npx eas-cli@latest login
```

2. Нэг удаа тохируул (EAS project үүсгэх үү → **Y**; `expo-updates`-ийг өөрөө суулгана):

```bash
npx eas-cli@latest update:configure
```

3. Нийтэл (засвар бүрийн дараа энийг л дахин ажиллуулна):

```bash
npx eas-cli@latest update --branch preview --message "v1"
```

4. Terminal-д гарсан **EAS Dashboard** линкийг нээ → **Preview** → QR.
5. **Шалга:** найзын утсан дээр Expo Go → QR → апп нээгдэв үү? (компьютерийн Wi-Fi-г унтраагаад ч)

<details>
<summary>Ажиллахгүй байвал</summary>

| Алдаа | Засвар |
| ----- | ------ |
| Uncommitted changes гэж асуувал | **Y** — git commit хийгээд үргэлжилнэ |
| Найзын утсанд хуучин хувилбар | Expo Go-оос апп-аа хаагаад дахин нээ |
| `incompatible with this version of Expo Go` | Найз Expo Go-гоо шинэчилнэ |

</details>

<details>
<summary>EAS Update ба жинхэнэ апп</summary>

- Апп Expo Go **дотор** нээгдэнэ — өөрийн icon-гүй. Expo account-гүй хүн ч QR-аар нээнэ.
- Store-д гаргахгүй, зөвхөн JS кодыг Expo-гийн серверт тавина. Үнэгүй plan-д хангалттай.
- Өөрийн icon-той жинхэнэ апп → `eas build` (Adult бонус).

</details>

**Adult бонус:** Android-д суулгадаг `.apk`: `npx eas-cli@latest build -p android --profile preview` → линкээр найздаа илгээ.

</details>

<details>
<summary><b>6. Нэмэлт: Google Maps ажиллахгүй бол — Leaflet</b> · 10 мин</summary>

<br>

Хичээл 3-ын Google Maps ажиллаж байвал **алгас**. Key, billing (карт) байхгүй, эсвэл газрын зураг саарал / "For development purposes only" гарвал:

1. AI Studio chat-д [prompts/leaflet-map.md](prompts/leaflet-map.md)-г өг.
2. **Шалга:** томруулж болох уу? Станц жинхэнэ байрандаа юу? Жагсаалтаас дарахад шилжих үү?
3. Push → Vercel.

<details>
<summary>Google Maps ба OpenStreetMap — ялгаа</summary>

| | Google Maps | OpenStreetMap (Leaflet) |
| - | ----------- | ----------------------- |
| Key | Хэрэгтэй + **billing (карт)** | Хэрэггүй |
| AI Studio preview | Key-ийн Websites хязгаарт preview хаяг нэмэх ёстой | Шууд ажиллана |
| Үнэ | Сарын үнэгүй хэмжээнээс хэтэрвэл төлбөр | Үнэгүй (жижиг хэрэглээнд) |
| Давуу тал | Танил харагдац, хиймэл дагуул, газрын нэр сайн | Энгийн, хурдан, нээлттэй |

</details>

<details>
<summary>Ажиллахгүй байвал</summary>

- Tile-ууд хэрчигдэж, эмх замбараагүй: `Leaflet-ийн CSS импортлоогүй байна, нэм.`
- Газрын зураг саарал, өндөр нь 0: `Газрын зургийн хайрцагт тогтмол өндөр өг.`
- Marker-ийн зураг гарахгүй: `Default marker биш, CircleMarker эсвэл divIcon ашигла.`

</details>

</details>

<details>
<summary><b>7. Дүгнэлт, гэрийн даалгавар</b> · 10 мин</summary>

<br>

| Ойлголт | Нэг өгүүлбэрээр |
| ------- | --------------- |
| Нэг API — олон апп | Вэб, утас, ChatGPT нэг backend-ээс уншина |
| Cross-platform | React Native (Expo) — 1 код → iPhone + Android |
| Expo Go | `npx expo start` + QR — store-гүйгээр утсан дээр турших |
| EAS Update | `eas update` → QR — компьютергүй, бусдад үзүүлэх |
| Effective prompt | JSON жишээ, нэг файл, "ХИЙХГҮЙ" жагсаалт, нэг prompt = нэг боломж |

**Гэрийн даалгавар:**

| # | Даалгавар | Хаана |
| - | --------- | ----- |
| 1 | EAS Dashboard-ын QR-ыг гэр бүлийн 3 хүнд илгээ → Expo Go-оор нээгээд "Юу ойлгомжгүй байна?" гэж асууж бич | Mobile |
| 2 | Апп-аа илгээх **10 хүний** жагсаалт гарга: хэн, яагаад хэрэгтэй, ямар group-оор — Хичээл 9-д launch хийнэ | — |

</details>
