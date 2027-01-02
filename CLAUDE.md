# AI Summer Bootcamp — хичээлийн материал

Хүүхдүүдэд (~10–15 нас) зориулсан вэб + AI + тоглоом хөгжүүлэлтийн курс. Монгол хэлээр.

## Бүтэц

- 2 сар, амралтын 2 өдөр, хичээл бүр ~2 цаг, **нийт 18 хичээл**. Хуваарь: [readme.md](readme.md) (7 Тэмцээний бэлтгэл (Kahoot, баг, зургаас хуудас) → 8 багийн кодын тэмцээн → 9 AI-ийн урам + AI Studio portfolio → 10 Anime Guess → 11 Firestore leaderboard + GitHub/Vercel → 12 3D тоглоом + 3D баатар (G1, G2) → 13 Street Fighter (хуучин 16–17-г 1 болгоно) → 14 Roblox: түүх, баатар, зохиомж (шинээр бичнэ) → 15 Roblox Obby (G3) → 16 Roblox сайжруулах (G4) → 17 Roblox туршуулж засах, publish (G4) + Demo бэлтгэл → 18 Demo Day; Firestore форм хасагдсан; G1–G4 = `lessons/Game Dev/`). Сэдвийн дараалал шинэчлэгдэж болно, тоо нь 18.
- **11.28-нд эхэлсэн анги: JS хичээл (хуучин 8–12) орохгүй** — бага насны, амархан уйддаг хүүхдүүд. HTML/CSS → AI-аар апп, тоглоом. Сонирхсон цөөн сурагчид JS-ийг **бие даан** судлах үүргийг багш дараа нь өгнө. Доорх JS-ийн дүрэм бусад ангид хэвээр.
- Дараалал (бусад анги): HTML/CSS → JavaScript + алгоритм (кодын суурь) → AI-аар код бичүүлэх, апп, тоглоом.
- **`lessons/`** — эцсийн хичээлүүд энд л байна: `lessons/Хичээл 1 - HTML танилцуулга`, `lessons/Хичээл 2 - div, class, id` … Шинэ хичээлийг энд бич.
- **`reference/pending/`** — одоогийн сурагчдаас **нуусан**, хараахан ороогүй Шат 1 хичээлүүд (8 JS basic … 18 Demo Day — дугаар нь **хуучин**, орох үед шинэчил) + нууц материал (Хичээл 7-ийн дасгалын шийдэл `Хичээл 7 - шийдэл/`, Хичээл 8-ын тэмцээний даалгавар). Хичээл орох үед `lessons/` руу буцааж зөө. Сурагчийн материалаас (`lessons/`, `readme.md`) pending руу линк бүү хий.
- `w1/` … `w8/` — хуучин төлөвлөгөө. Зөвхөн **reference, санаа** авах. Шууд засахгүй, линк хийхгүй.
- `lessons/AI/` — AI сэдэвт хичээлүүд: `Эхлэл 10 минут` (хичээл бүрийн эхний AI туршилт, нэг хичээлд нэг; Хэрэгтэй / Хөгжилтэй / Болгоомжтой; шинэ tool нэмэхээс өмнө browser дээр туршина), `Anime Guess` (нэмэлт, хуучин хувилбар — JSON нь одоо Хичээл 13-д орсон), `Idol Coach` (нэмэлт, сайтдаа Gemini чат — key нь Vercel env `GEMINI_API_KEY`), `Service захиалга` (Adult 16+, for-ийн дараа: portfolio-д үйлчилгээ + форм → Firestore `leads`, Vercel `api/notify.js` → Discord webhook, key нь Vercel env `DISCORD_WEBHOOK_URL`), `Админ хэсэг` (Adult 16+, Service захиалгын дараа: Firebase Auth email/нууц үг, Rules-д админ UID, `#/admin` — dashboard, `leads` хүснэгт, `status`, `notes` subcollection; эх: GitHub `adult` branch Lab 3,4 + Lab 5), `NotebookLM` (нэг удаагийн, хүүхэд + Adult: сурах бичгийн бүлэг → Audio Overview podcast, эшлэлтэй чат, Quiz / Flashcards / Mind Map, бонус YouTube, Share линкээр portfolio-д карт; эхлээд багшийн `source.md` — Тэмүжиний бага нас, Монголын нууц товчоо §59–110-ын хураангуй; дараа нь өөрийнх), `Live translation…`.
- Street Fighter (Хичээл 13; эх: `reference/pending/` хуучин 16–17): тоглоомын код тусдаа repo — `bayasgalan0912/vibe-fighter` (Phaser 4 + Vite). Сурагч зураг **засахгүй**, файл гараар зөөхгүй: түүхий sheet-ээ (`idle` `walk` `punch` `kick` `hit` `ko` + бонус) AI Studio chat-д хавсаргаад "`ADD_CHARACTER.md`-г дага" гэж prompt өгнө (агент `public/assets/<id>/`-д хадгалж `myFighters.ts`-д 1 мөр нэмнэ). Алдартай баатрыг AI Studio өөрөө зурна, **өөрийгөө** Gemini-ээр. Gemini prompt-д дүрмийг бүтнээр нь бич (LAYOUT / EVERY POSE / MOVE / BACKGROUND / DO NOT DRAW) — товчилбол pose шүргэлцэж, буруу гардаг. Агентын дүрэм, зургийн prompt-ыг зөвхөн repo-ийн `ADD_CHARACTER.md`-д засна; тоглоом ачаалахдаа дэвсгэр арилгаж, pose салгаж, 256px нүдэнд тааруулна (`src/game/rawSheet.ts`, дүрэм: repo-ийн `ADD_CHARACTER.md`). Хуучин `teenage` branch-ийн `w3/Хичээл 7, 8` (remove.bg, ezgif, sprites.json, хитбокс) — зөвхөн reference.
- `_archive/` — хуучин round, ашиглахгүй.
- `reference/` — Өмнөх хичээлийн сэдвүүд
- Хичээл бүрийн `readme.md` эхэнд `> **Агуулга:**` мөр — ангид **бодитоор юу заасныг** 1–2 өгүүлбэрээр. Хичээл орсны дараа шинэчил.
- Гэрийн даалгавар: хичээлийн `readme.md`-ийн төгсгөлд эсвэл `homework.md`.
- **Portfolio:** Хүүхэд бүр `my-first-web/` хавтсаа (жишээ: `lessons/Хичээл 5 - YouTube нүүр/my-first-web/`) Netlify-д байршуулна (Хичээл 5, 6-д амжаагүй → Хичээл 7-ийн эхэнд). Хичээл 9-өөс хойш portfolio = AI Studio Build апп (хуучин хуудсууд руу Netlify линкээр холбоно), Хичээл 14-өөс GitHub `my-portfolio` → Vercel. JS (Хичээл 8–12): `my-first-web/js.html` ("Миний JavaScript") → `js-N.html`, portfolio-д **нэг** "JavaScript" карт (Хичээл 8, 8-р алхам). Цаашид HTML/CSS дасгал бага — portfolio-гоо AI Studio-д vibe coding-оор сайжруулж, JS + алгоритм үзнэ. Хичээл бүрийн бүтээлийг карт болгон **AI-аар** (prompt) нэмүүл. Demo Day дээр Vercel линкээр үзүүлнэ.
- CSS хичээл: тайлбарын жишээ + `images/` screenshot (playwright-аар), тоглоом `togloom.html` (түвшин, автомат шалгагч), төсөл `tusul.html` + `ehlel.png`/`zorilgo.png`.
- JS хичээл: `readme.md` (хүүхдэд), `js-N.html` (бодлогын карт: HTML/CSS бэлэн, хүүхэд **зөвхөн функцийн дотор** бичиж `return` хийнэ), `helper.js` (карт ↔ функц, `data-test`-ээр автомат ✅, syntax алдааны анхааруулга — хичээл бүрт ижил хуулбар, `Хичээл 8/helper.js` эх), `tulaan-N.html` (тэмцээний карт). Хичээл бүр: блок схем 15–20 мин → JS → карт (Анхан/Дунд/Ахисан) → тэмцээн (Code / Debug / Build Battle ээлжилнэ) → `js.html`-д мөр + Netlify.
- JS-д **DOM заахгүй** (`document`, `querySelector` г.м.) — AI бичнэ. Scratch, Flowgorithm ашиглахгүй — блок схемийг зураг/самбараар.
- **`lessons/JavaScript/`** — JS огт үзээгүй сурагч **бие даан** үзэх хичээл. Дүрэм, эх, төлөвлөгөө: доорх "JavaScript" хэсэг.

## JavaScript (`lessons/JavaScript/`)

- **Хэнд:** HTML/CSS мэддэг, JS **огт үзээгүй**, сонирхсон сурагч. Гэртээ бие даан үзнэ (амралтын даалгавар). Бүх сэдвийг хамрах нь зорилго биш.
- **Зорилго:** ~70% алгоритм, програмчлал (логик сэтгэлгээ), ~30% JS + React-аар гоё юм хийх. Дараа нь AI-аар код бичүүлэхэд хэрэгтэй суурь ойлголт. Сайн сурагчийг олимпиад руу урамшуулна.
- **Гол эх:** `Codely-academy/lesson-web-app-dev` → `2023.9.25/Веб хөгжүүлэлт` (багшийн сайжруулсан хувилбар). Бодлогыг **хэвээр** хуулж, алдааг нь засаад, accordion болгоно. Өөр хуучин repo-оос авахгүй.
- **DOM заахгүй** (`document`, `getElementById` …). Оролт `prompt`, гаралт `alert` / `console.log`; дэлгэц хэрэгтэй бол React.

| JS | Эх | Бичлэг (YouTube id) |
| -- | -- | ------------------- |
| 01 Хувьсагч | w5 lesson13 | `vAsq_VNXoyY` (0:00–26:00) |
| 02 if нөхцөл | w5 lesson14 | `u_VmC_s4kl4` |
| 03 if давтлага | w5 lesson15 | `Rt74uV58rE0` (бодолт) |
| 04 for давталт | w6 lesson16 | `1XBTeo6enx8`, `Zrci_8LCY-M` (бодолт) |
| 05 Давталтын бодлого | w6 lesson17 | `XHLmyO8jfsQ` (нэмэлт) |
| 06 Массив | w6 lesson18 | `lT4FGjZuuag` |
| 07 for ба массив | w7 lesson19 | — |
| 08 Функц | w7 lesson20 | `tPp99i5_Kjo`, `n7E1EXcYeZ0` (бодолт, 1–7) |
| 09 Функцийн бодлого | w7 lesson21 | — |
| _дараагийн:_ Тоо таах (prompt) | w8 lesson22 | — |
| _дараагийн:_ React: component, state, map | w8–w10 lesson23–30 | `UJdgnI-RKdM`, `Rt44bao83mY`, `AavU60x-JUg`, `ZyZyFQjOjrA` |
| _дараагийн:_ React тоглоом: тоо таах, Fast click, X–O | w11–w12 lesson31–35 | `fIh4YSTwe24`, `1granYknAmI`, `n8YStE5nsZM`, `RlZfOMNEPuk`, `20IoiuLIShA` |

**Дүрэм**

- Нэр: `JS NN - Сэдэв`. "Хичээл N" гэж нэрлэхгүй — codely-web ангийн N-р хичээлтэй андуурна. codely-web `lessons/` хавтсыг шууд заадаг тул энд орсон зүйл **шууд харагдана**.
- Хавтас бүр: `readme.md`, `index.html`, `main.js` (`// Дасгал N` мөртэй), зураг. Дараалал: Агуулга → Бичлэг → Hands-on → Дасгал ажил → Дараагийн хичээл. Шинэ хичээл нэмбэл `lessons/JavaScript/readme.md`-ийн хүснэгтэд мөр нэм.
- **Бодолтыг repo-д оруулахгүй** (public). Эх repo-ийн `main.js`-д бодолт байдаг — хуулахгүй.
- Эх repo-ийн Хичээл 13-ын бичлэг, `Challenge/` хавтсыг ашиглахгүй. Kahoot, анги дотор тоглох мөрийг авна.

**Эхээс хуулахад шалгах түгээмэл алдаа**

- Код блок доторх `#` тайлбар → `//`, ` ```sh ` → ` ```js `
- `{ }`-гүй `for` / `if` (зөвхөн эхний мөр давтагдана), нэг блокт `let` 2 удаа зарласан
- Жишээний хариу буруу эсвэл солигдсон — хариу бүрийг node дээр ажиллуулж шалга
- `prompt`, `split` **текст** өгдөг: `Number(...)`, `indexOf("40")`
- `push`, `pop` массивыг буцаадаггүй (урт, хассан элементийг буцаана); `%` = үлдэгдэл; `parseInt` (жижиг p)

## Шат 2 (одоо)

- 2 анги нийлсэн, **нэг материал** (хүүхэд + Adult хамт, Adult-д бонус). **25 хичээл** (18 + Agentic AI 2 + ангийн төсөл 5 — 20-оос хэтэрч болно). Том зураг: [lessons/Шат 2/readme.md](lessons/Шат%202/readme.md).
- Зорилго: асуудал → шийдэл → хэрэглэгч → мөнгө. ~30% AI tool (жижгийг хичээл дотор, дадлагыг тусдаа хичээлд), ~70% бодит систем + сурталчилгаа + monetize.
- Модуль: 0 Agentic AI (1: ChatGPT desktop (Work) дээр — Claude, Antigravity ижил санаа; нэмэлт `chatgpt-desktop.md` — Remote, Gmail/Calendar, Scheduled; ChatGPT утасны app-аас schedule, plugin тохируулж болно — дасгалд Desktop / Mobile / Хоёулаа гэж тэмдэглэ; Black Friday → `deal-finder` skill, үс засалт 3x3 · 2: Claude-ийн боломжууд (эх: `reference/Lab 8 - Claude`), өнгө → `ai-stylist` skill) → A Ангийн төсөл (3–9: агаарын бохирдлын мэдэгдэл; 3: сурагчдын боломж өмнө нь ба одоо, бизнесийн тодорхойлолт + 4 үнэ цэнэ, апп-ын боломжууд, infrastructure, infrastructure Mermaid-аар (зураг биш), Dribbble screenshot → Google Stitch → Export → AI Studio → багштай хамт бодит дата холбох (aqicn газрын зураг); `DESIGN.md` зөвхөн Хичээл 4-ийн постерт + key авах, Vercel (env), `api/today` (ChatGPT schedule) · 4: frontend / backend / database (Figma infra diagram), data ingestion `api/air` → Firestore (cache, readings) — `api/` зөвхөн Vercel дээр ажиллана, AI Studio preview-д биш · 5 (4-өөс шилжсэн): cron-job.org, `api/insight` Gemini cache, хамтрагчийн зар `ads` (view/click, redirect), `#/admin` · 6: нэг API — олон апп, утасны апп хийх 3 зам + Expo Go хэрхэн ажилладаг (SVG), `npx create-expo-app@latest air-app --template blank` → `npx expo start` → Expo Go (iPhone: `npx expo login` + Expo Go-д ижил account), agent (Copilot / Codex / Antigravity — сурагч сонгоно) нэг prompt-оор `App.js` (JSON жишээ, "ХИЙХГҮЙ" жагсаалт — free tier; `AGENTS.md`-ийн docs/lint-ийг алгасуулна), бусдад `eas update` → expo.dev QR (компьютергүй), Snack **хассан**; Leaflet зөвхөн нэмэлт — Google Maps ажиллахгүй бол. Админ нэвтрэлт (5) email/нууц үг хэвээр — Google popup AI Studio preview-д гацдаг · 7: PWA — 0-р хэсэгт тухайн 7 хоногийн `weekly-ai/<огноо>/` тойм, утас vs вэбийн тоо (StatCounter, Sensor Tower, DataReportal — эх сурвалжтай), утасны апп 4 шат (вэб → PWA → Expo/Flutter → Native) + PWA ба Expo хүснэгт, AI Studio-д `manifest.webmanifest` + `sw.js` (зөвхөн PROD, `/api/` cache хийхгүй) · 8: Push мэдэгдэл — стандарт **Web Push** (`web-push` сан; FCM, service account биш — AI Studio-гийн Starter Tier Firebase зөвшөөрдөггүй), `keys.html` (VAPID түлхүүр + `ALERT_SECRET` browser дээр үүсгэнэ, terminal-гүй) → Vercel env → Redeploy, Firestore `pushSubs`, `api/push-key`, `api/alert?key=` (`&test=1` туршилт; AQI 151+), cron-job.org өдөрт 2 удаа (08:00, 17:00); iPhone — iOS 16.4+, нүүрэнд нэмсний дараа л; OneSignal ашиглахгүй; алхам бүрд курсортой бичлэг (`images/*.webp`); сурагчдын апп өөр өөр түвшинд — `checklist.md` (AI Studio-д өөрийг нь шалгуулах prompt + 19 боломж, 1–8 заавал) · 9: Launch + маркетинг — шинэ постер хийхгүй: Хичээл 5-ын QR постер → **өөрийн хоолойтой 15 сек видео реклам** (AI текст → утсаар өөрөө бичсэн хоолой; Gemini текстгүй хувилбар → Kling image to video, багшийн / эцэг эхийн account, зөвхөн зурмал дүр, нүүр биш; CapCut-аар угсрах), OG зураг (1200×630, QR-гүй), Vercel Analytics, Google Form, анхны 10 хэрэглэгч. Хоолой хуулбарлах (Fish Audio free — хоолой нийтэд нээлттэй болдог) зөвхөн Adult бонус. 3 постер, "алдаа ол", `offer-builder` skill, MT5 **хасагдсан**). Infra diagram: Figma FigJam `zpFnrezaeyvsCBLeBvTSIt` → SVG-г хичээлийн `images/`-д хуулна → B Багийн төсөл (10–24) → Pitch Day (25).
- **Хичээл 10-аас (2027.01.02): 2–3 хүний баг өөрсдийн санаагаа хэрэгжүүлнэ** (Roblox тоглоом, арилжааны indicator — зөвхөн DEMO, эцэг эхийн дэлгүүрийн 3D сайт г.м.); амжвал багийн дараагийн санаа. Хичээл бүр: сонирхолтой шинэ AI tool (багштай, ~40 мин) → туршина → **төсөлдөө ашиглана**; хэрэгжүүлэх дарааллыг багш удирдана. Төслийн төрөл бүрийн заавар: `Хичээл 10 .../prompts/` (`roblox`, `trade`, `delguur`, `busad`). Tripo free загвар — арилжаанд хориотой; жинхэнэ дэлгүүрт 3D-г кодоор (Three.js) + өөрийн зураг. **Нэг хичээлд хоорондоо холбоогүй олон tool бүү оруул**: баг бүр 2–3 хэрэгсэл, өмнөх алхмын үр дүн дараагийнхдаа орно (санаа → төлөвлөгөө → эхний алхам → танилцуулга). AI Studio-гоор хийж болох зүйлд тусдаа tool бүү нэм (Tripo = бонус, `prompts/tripo.md`). **Хичээл 10: бүх анги зөвхөн тоглоомын санаагаа гаргана** (3D хуудас, indicator, дэлгүүр — дараагийн хичээлүүдэд). Эхний ээлжинд **монгол хүүхдүүд** тоглоно: бичиг, нэр, видео монголоор. Шууд хийхгүй: алдартай төстэй 3 тоглоомыг задлах (гол давталт, оноо, яагаад дахин ордог) → өөрийн зохиомж → NotebookLM видео танилцуулга (Хичээл 10; хэлний жагсаалтад Монгол байхгүй, Custom topic-д "Монгол хэлээр ярь" гэж бичнэ) → Studio-д эхний хувилбар (Хичээл 11).
- Хичээл: `lessons/Шат 2/Хичээл N - ...`. Шинэ хичээлийг [`lessons/Шат 2/_template/`](lessons/Шат%202/_template/readme.md)-ээс эхэл (дүрэм, өмнө гарсан алдаа: `README-rules.md`). Санаа/төлөвлөгөөнд **2-оос илүү хичээл бүү зарцуул**. Шат 2-д **Kahoot хэрэггүй**.
- Бодит борлуулалт эцэг эхийн зөвшөөрөлтэй, төлбөр эцэг эхийн данс руу.
- Апп/tool санал болгохдоо **бүү санал болго**: төлбөртэй API шаарддаг (caption/постер generator), үнэгүй tool аль хэдийн хийдэг (NotebookLM-ийн quiz), ганц prompt-оор болох (CV бичигч) зүйл. AI tool — үнэгүй давхарга / free trial; олон шинэ tool биш, гол tool-уудыг **хослуулсан workflow**. **Canva бүү ашигла.** Хасагдсан апп: AI merch дэлгүүр, дэлгүүрийн mini game/купон, сайтын AI туслах.
- Хичээл Бямба + Ням дараалж ордог — 2 хичээлийг нэг цикл (Бямба эхлүүлэх → Ням дуусгаж ship) болгож холбо. Эхний 2 хичээл "вов" байх ёстой.
- Доорх "Заасан зүйл" = Шат 1 — Шат 2-т үндэслэж ашигла, дахин заахгүй.

## Заасан зүйл (дараагийн хичээлд давтахгүй, үндэслэж ашигла)

| Хичээл           | Сэдэв                                                                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1                | Вэбийн бүтэц, HTML таг (`h1`, `h2`, `p`, `img`), `<style>` өнгө, зураг (интернэт хаяг / Gemini), VSCode Open Folder                                           |
| 2                | VSCode товчлол (Ctrl+Enter, Win+←/→ хагаслах, Ctrl+Shift+P → Format Document), `div`, `class`, `id`, хайрцагт өнгө; YouTube `iframe` embed, `<video>` файлаар |
| 3                | VSCode код бөглөлт (Emmet), `<a>` таг, 2 хуудас холбох, Flexbox танилцуулга (nav: `display`, `gap`, `justify-content`, `flex-wrap`), `:hover`                          |
| 4 _(төлөвлөсөн)_ | Flexbox гүнзгий: эцэг/хүүхэд, `justify-content`, `align-items`, `flex-direction`, `gap`, `flex-wrap` — 3 хайрцаг (`hairtsag.html`), "Малаа хашаандаа" тоглоом, `tusul.html`, `dream-job.html` хуваах; ГД: `youtube.html` бөглөх |
| 5 _(төлөвлөсөн)_ | YouTube нүүрийг хоосон файлаас алхам алхмаар (`my-youtube.html`): эхлээд хуваалт (`div { border }`), дараа нь элемент; интернэтийн лого/icon/зураг, `input`, `button`, `<a target="_blank">` видео, `:hover`; `my-first-page.html` → `index.html`, хуудсаа `my-first-web/`-д холбож **Netlify Drop**-оор байршуулах — HTML/CSS төгсгөл; ГД: portfolio ноорог |
| 6                | HTML/CSS давтлага, `my-first-web`-ийн 3 хуудсаа сайжруулсан. Netlify-д байршуулж амжаагүй |
| 7 _(төлөвлөсөн)_ | Тэмцээний бэлтгэл: Kahoot (Хичээл 1–6, `kahoot-7.md`), 2–3 хүний баг (Kahoot-ын оноогоор), зургаас хуудас 3 сайт (`dasgal/`: профайл карт, кафены цэс, аялал — шийдэл `reference/pending/Хичээл 7 - шийдэл/`), Хичээл 8-ын тэмцээний дүрэм + шагнал, дараагийн тоглоом (вэб тулааны тоглоом, Roblox — `lessons/Game Dev`), амралтын JS даалгавар `homework.md` (F12 Console: `console.log`, `let`, `+ - * /`, `( )`, текст нийлүүлэх — Хичээл 8 JS basic-ийн урьдчилгаа). |
| 9 _(төлөвлөсөн; `lessons/`)_ | AI-аар бүтээсэн хүүхдүүд, AI Studio Gallery, "Миний санаа" (Би [хэнд] [юу] [яагаад] → portfolio-д "Миний дараагийн төсөл", Demo Day-д эргэж харна), AI Studio + System instructions, загвар (motionsites.ai; screenshot — багш кино сайтаар үзүүлнэ), Build, vibe coding. Доорх 8–18 мөр — `pending/`-ийн хуучин дугаар |
| 10 _(төлөвлөсөн; `lessons/`)_ | Anime Guess (JS үзээгүй ангийн хялбар хувилбар): нэг асуулт = нэг карт (JSON), Gemini-ээр 10 асуулт → шалгаж засах, 5 зураг, JSONLint, AI Studio portfolio-д "Тоглоомууд" + 3 горим (Emoji / Зураг / Баатар — сэжүүрээр), өөр сэдвийн 2 дахь тоглоом. Leaderboard → Хичээл 11 (эх: `pending/Хичээл 13`, 6-р алхам) |
| 11 _(төлөвлөсөн; `lessons/`)_ | Firestore `scores` (`name`, `score`, `game`, `mode`, `createdAt`; login-гүй, Rules-ийг prompt-оор, индексгүй — эрэмбэлэлт апп дотор), Leaderboard, AI Studio → GitHub `my-portfolio` → Vercel (**Domains** линк), шинэчлэх; `git clone`, `npm run dev` ороогүй. Эх: `pending/Хичээл 13`, `pending/old/Хичээл 14`, `w2/Хичээл 3` |
| 12 _(төлөвлөсөн; `lessons/`)_ | 3D endless runner (Three.js, **portfolio апп дотор** `src/games/runner`, lazy load — тусдаа апп, repo үүсгэхгүй; Vercel push-ээр шинэчлэгдэнэ), хүүхдийн мэддэг кино / анимэ / тоглоомын **үзэгдлээр** (fan тоглоом: танигдсан нэр болно, жишээ Konoha Runner; баатар = дуртай баатар 2–3 өөрчлөлттэй эсвэл өөрөө; лого / дуу оруулахгүй); Gemini зураг → **Tripo** (H2.5, 2K, 20000 = 30 credit) → `main.glb` (rig-гүй — хөлийг vertex shader-ээр хөдөлгөнө) → тоглоомд (G2-ийн гол хэсэг энд орсон). Төгсгөлд: AI Studio-гийн чатаар (код өөрчлөхгүй) 2 тоглоомын танилцуулга бичвэр → Gemini Notebook (хуучин NotebookLM, notebook.google.com) Short монголоор (би хэн бэ + вэб + Anime Guess + 3D тоглоом) → portfolio-д "Танилцуулга видео" товч. Infinite Craft хассан. Багшид: `bagsh.md` |
| 8 _(төлөвлөсөн)_ | `main.js` + `console.log`, F12 Console (HTML/карттай холбохгүй). Блок схем (эхлэл, оролт/гаралт, үйлдэл) ↔ код, `let` / `const`, текст / тоо / true, `+ - * /`, `( )`, хувьсагч = математикийн x, текст нийлүүлэх (хувьсагчтай), `x = x + 1`, утга солих; `Math.floor`, `%` (Battle 6); Code Battle (6 раунд); VSCode Copilot (Agent) — JS кодоо UI-тай болгох |
| 9 _(төлөвлөсөн)_ | Блок схемийн ромбо, `if / else`, `else if` (дараалал), `>` `<` `>=` `<=` `===` `!==`, `%`, `&&` `\|\|`; Debug Battle |
| 10 _(төлөвлөсөн)_ | Буцах сум, `for`, хуримтлагч (`s = s + i`, `t = t + "⭐"`), давталт дотор `if`; `main.js`, оролт `Number(prompt())`, гаралт `alert` (`"\n"` олон мөр), 10 дасгал + бонус |
| 11 _(төлөвлөсөн)_ | Массив `[ ]`, `a[i]` (0-ээс), `.length`, `for (i = 0; i < a.length)`, for + if (шүүж тоолох), нийлбэр / дундаж / хамгийн их, 2 массив зэрэгцүүлэх (`anime[i]` ↔ `emoji[i]`), гаралт `console.log`; `Math.random` (бонус) |
| 12 _(төлөвлөсөн)_ | VSCode GitHub Copilot **Agent** mode: Хичээл 8–11-ийн **8** бодлого (багш сонгосон, `js-projects/` бодолттой `prompt`/`alert` + `js-projects.zip`; файл засвал zip-ийг дахин үүсгэ) → **нэг ерөнхий prompt**-оор `index.html`-ээс сонгодог UI апп, шалгах хүснэгт, Netlify Drop (шинэ сайт), AI Studio portfolio-д "JS Projects" карт **prompt-оор** |
| 13 _(төлөвлөсөн)_ | Anime Guess: массив → object (JSON array), `data.json`-д 3 асуултаа өөрөө + ChatGPT-аар 10–15, AI Studio-д "Тоглоомууд" жагсаалт (тусдаа цонх/modal) + 3 горим (Emoji / Anime зураг / Баатар), хариулсны дараа зураг; зөвхөн датаг сольж өөр төрөл (Sport, Movie…); Firestore `scores` + Leaderboard |
| 14 _(төлөвлөсөн)_ | AI Studio → GitHub sync, `git clone` → `npm install` → `npm run dev`, `git pull`, Vercel (Push бүрт автомат) |
| 16 _(төлөвлөсөн)_ | Street Fighter 1: [`vibe-fighter`](https://github.com/bayasgalan0912/vibe-fighter) repo-г AI Studio Build-д **Import from GitHub**, жишээ дүр (`jishee/` 6 зургийг chat-д хавсаргаж prompt-оор), sprite sheet-ийн 7 дүрэм (цул ногоон дэвсгэр, нэг эгнээ 4 pose, зайтай, бүтэн бие, зүүн тийш, 1-р pose зогсоо, текст/сүүдэргүй), **алдартай баатар** — AI Studio өөрөө зурна (`ADD_CHARACTER.md` 4B), **өөрийгөө баатар болгох** — Gemini-д өөрийн зураг → эх зураг → `idle` `walk` `punch` (дүрэмтэй prompt) → AI Studio-д хавсаргаж нэмэх (4A) |
| 17 _(төлөвлөсөн)_ | Хүүхэд (`readme.md`) + Adult (`adult.md`) тусдаа файл. Kahoot → Хүүхэд: тоглоомоо сайжруулах (өөрийгөө баатар болгох эсвэл portrait / тааруулах; нэмэлт хөдөлгөөн, арена **хасагдсан** — AI Studio өөрөө үүсгэдэг) → AI Studio → GitHub → **Vercel** → "Тоглоомууд"-д Vercel линк. Adult (`adult.md`, тоглоом хийгээгүй): **Claude Skill** — эх: `adult` branch `Lab 8 - Claude/1-cowork/claude-cowork-skill.md` (агуулгыг өөрчлөхгүй; Skill гэж юу, Customize Claude → Skills → Create Skill, Skill Creator, Save / `/` дуудах / Download `.skill`, дасгал: `fashion-shoot-prompt` → Gemini постер) + 8. даалгавар: Skill-ийг өөрийн үйлчилгээнд тааруулж постер → сайтын banner (AI Studio → Vercel). Хүүхэд: "Миний сургалтын аялал" (Би хэн бэ / Юу бүтээсэн, сурсан / Хамгийн хэцүү, гоё мөч — дэвтэрт өөрийн үгээр → prompt, slide-гүй) → Demo Day давтлага |
| 18 _(төлөвлөсөн)_ | Demo Day — нэг `readme.md` (хүүхэд + Adult хамт, 90 мин): угтах + Kahoot, багшийн илтгэл (сурагчдын сайтын линк), сурагчдын төсөл 30 мин (эцэг эх 3 асуулт), Q&A, дараагийн курс (Project 01 бодит апп, 02 AI-аар асуудал шийдэх), бүртгэл, сертификат + зураг |

CSS-д **сүүдэр (shadow) заагаагүй** — жишээ кодонд бүү оруул.

## Бичих дүрэм

- **Товч, ойлгомжтой, бага тексттэй.** Нэг алхам = 1–2 өгүүлбэр. Тайлбарыг `<details>` дотор нуу.
- **Emoji бага.** Зөвхөн цөөн тодотгох газарт (жишээ нь: "өнөөдөр" тэмдэг, бонус, шагнал). Гарчиг, жагсаалт, код, тайлбар бүрт бүү тавь.
- Хүснэгт, алхамын дугаар ашиглан бүтэцжүүл — урт догол мөрөөс зайлсхий.
- Дэлгэрэнгүй зааврын **линк** тавьсан бол алхмуудыг дахин бүү бич.
- Сурагчийн материалд "Wow", насны хязгаар ("18+") бүү бич.
- Хичээлийн дугаарыг өөрчилбөл бусад файл дахь "Хичээл N" лавлагааг ч шинэчил.

## Kahoot

- Файл: `reference/kahoot/kahoot-N.md` (N = хичээлийн дугаар). Асуулт бүр `<details>` дотор, гарчигт хугацаа `· 60 сек`.
- **Хугацаа: бүх асуулт 60 сек.** Өөрчлөх бол `build.py --time N` (5/10/20/30/60/90/120/240); Kahoot дотор: Time limit → **Apply to all questions**.
- **Илт биш, tricky** асуулт — түгээмэл андуурал, буруу хэрэглээ, edge case (жишээ нь `class`-д `#` бичих, урт зурагт `border-radius: 50%`).
- **Кодтой асуулт = код блок.** Кодыг текстээр тайлбарлахгүй, асуултын дээр жижиг код (3–8 мөр) тавь → script автоматаар PNG зураг болгоно (доор). Асуулт нь кодын доор богино: "Юу болох вэ?"
- **Хоёр чиглэлд асуу:** код → үр дүн ("Юу болох вэ?") ба **хуудасны зураг → код** ("Аль код ингэж харагдуулах вэ?"). Хуудасны зураг: ` ```preview ` блок (README). CSS/Flex-д layout, дэлгэц хуваах асуулт оруул.
- Нэр томъёо: "эцэг/хүүхэд" биш — **хүрээлж буй хайрцаг**, **доторх хайрцгууд**.
- Заасантай төстэй ч заагаагүй зүйлийг (жишээ нь Emmet `#`) заасан хэсгийнхээ (`.`) **араас**, хэдэн асуултын дараа тавь — хүүхэд холбож бодно.
- Ойролцоо 2 асуулт бүү тавь — нэг сэдвийг өөр өнцгөөс асуу.
- 4 хариулт (эсвэл Үнэн/Худал), зөв хариуг ✅, байрлалыг холь. Тайлбар 1–2 өгүүлбэр, `<details>` дотор.
- Kahoot хязгаар: асуулт ≤120, хариулт ≤75 тэмдэгт.
- Зөвхөн тухайн хичээлд заасан зүйлээс асуу.
- Блок схемийн дүрс/онолын асуулт (жишээ нь "давталтыг юу харуулдаг вэ?") бүү тавь — ач холбогдол бага. Кодтой асуулт тавь.
- Хичээлийн дасгалын жишээг (гахайн хадгаламж, бууз г.м.) давтахгүй — ижил санааг **өөр, амьдралд ойр** жишээгээр асуу.
- Зөв хариуг заавал **кодыг ажиллуулж** (node) шалга.

- Нуршсан урт текст ашиглахгүй
- Товч тодорхой цэгцтэй байх
- Хичээлийн section-уудыг accordion буюу нээж хаах боломжтой байх

### Kahoot template (`reference/kahoot/template/`)

- `kahoot-N.md` бичсэний дараа: `python3 reference/kahoot/template/build.py reference/kahoot/kahoot-N.md` → `reference/kahoot/out/kahoot-N/` дотор `kahoot-N.xlsx` (Kahoot import) + `qNN.png` (кодтой асуулт бүрийн зураг). Гараар screenshot хийхгүй.
- Блок схемийн асуулт: ` ```flow ` блок (`start` / `io` / `op` / `end`, `op!` = шар "?" дүрс) → хичээлийн SVG-тэй ижил өнгийн зураг. Cover: ` ```cover ` блок → `cover.png`, Kahoot Settings → Cover image-д заавал upload хий.
- Kahoot дээрх асуултын текст асуулт бүрд өөр, тодорхой байх (бүгд "Юу гарах вэ?" биш).
- Кодын зургийн style тогтмол: Monokai, 1600×900, дэвсгэр `#272822`, mono фонт. Өөрчлөхгүй; шаардлагатай бол `build.py`-ийн `STYLE` хэсэгт.
- `.md`-д `<` `>` , backtick бүү санаа зов — script Kahoot-д тохируулж цэвэрлэнэ. Хязгаар хэтэрвэл script алдаа өгнө.
- Kahoot-д оруулах алхам, style-ийн дэлгэрэнгүй, **өмнө гарсан алдаанууд**: [reference/kahoot/template/README.md](reference/kahoot/template/README.md). Шинэ алдаа гарвал тэнд нэм.
