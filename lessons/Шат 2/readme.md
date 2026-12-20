# Шат 2 — Асуудал шийдэж, бизнес бүтээх

~3 сар · Бямба, Ням · 2 цаг · **24 хичээл** (анх 18 + Agentic AI 2 + ангийн төсөл 4 — сунгасан) · Хүүхэд + Adult хамт (Adult-д бонус даалгавар)

Шат 1: код, технологи, AI-ийн суурь → вэб сайт, тоглоом.
Шат 2: **асуудал → шийдэл → хэрэглэгч → мөнгө**. Код бол хэрэгсэл.

| Хувь | Юу |
| ---- | -- |
| ~30% | AI tool — хичээл, өдөр тутам, ажилд (жижгийг хичээл дотор, дадлага хэрэгтэйг тусдаа хичээлд) |
| ~70% | Бодит систем, сурталчилгаа, monetize |

Эхлээд **ангиараа нэг систем** (багштай) → дараа нь **баг/ганцаараа өөрийн төсөл**.

## Модулиуд

| Модуль | Хичээл | Үр дүн |
| ------ | ------ | ------ |
| 0. Agentic AI | 1–2 | AI агент, skill: `deal-finder`, `ai-stylist` |
| A. Ангийн төсөл | 3–8 | **Агаарын бохирдлын мэдэгдэл**: санаа → вэб + backend → зар, админ → утасны апп → PWA, push → launch, маркетинг |
| B. Систем бүтээх | 9–12 | Ажилладаг сайт: landing, каталог, захиалга, админ, төлбөр |
| C. Сурталчилгаа + Launch | 13–17 | Брэнд, content, automation, анхны бодит борлуулалт |
| D. Өөрийн төсөл | 18–23 | A → C-г бие даан давтана |
| Pitch Day | 24 | Эцэг эх, зочдын өмнө pitch |

> Модуль бүр дээр **дарж нээнэ**.

<details>
<summary><b>0. Agentic AI</b> · Хичээл 1–2</summary>

<br>

| # | Сэдэв | AI tool |
| - | ----- | ------- |
| 1 | [Agentic AI](Хичээл%201%20-%20Agentic%20AI): AI-ийн бүтээлүүд, чатбот vs агент, Black Friday deal → `deal-finder` skill, үс засалт 3x3, өглөөний Daily Plan (schedule) | ChatGPT desktop (Claude, Antigravity — ижил санаа), Gemini / ChatGPT зураг |
| 2 | [Claude + AI стилист](Хичээл%202%20-%20AI%20стилист): Claude-ийн боломжууд (Cowork vs Dispatch), тохирох өнгө → `ai-stylist` skill, найз / гэр бүл дээр турших · Гэрийн даалгавар: гэр бүлийн хувийн туслах (Gmail, Calendar, schedule) | Claude (багш), Codex |

Эх материал: [reference/Lab 8 - Claude](../../reference/Lab%208%20-%20Claude) (`adult` branch-аас хуулсан). n8n хувилбар: [backup](backup/n8n%20AI%20Lab).

</details>

<details>
<summary><b>A. Ангийн төсөл: агаарын бохирдлын мэдэгдэл</b> · Хичээл 3–8</summary>

<br>

| # | Сэдэв | AI tool |
| - | ----- | ------- |
| 3 | [Бизнес гэж юу вэ](Хичээл%203%20-%20Агаарын%20бохирдлын%20мэдэгдэл): сурагчдын боломж өмнө нь ба одоо, бизнесийн тодорхойлолт + 4 үнэ цэнэ, ангийн төсөл (асуудал, хэрэглэгч, боломжууд), infrastructure (Mermaid), Dribbble → Google Stitch → AI Studio, **агаарын бохирдлын мэдэгдэл** багштай хамт, key авах, Vercel (env) + `api/today` (ChatGPT schedule) | Google Stitch, AI Studio Build, Vercel |
| 4 | [Апп-аа бизнес болгох](Хичээл%204%20-%20Бизнес%20болгох): frontend / backend / database, data ingestion `api/air` → Firestore (cache, түүх) | Firebase, Vercel |
| 5 | [Апп-аа бизнес болгох 2](Хичээл%205%20-%20AI%20тайлбар,%20зар,%20админ): cron, AI тайлбар хэмнэлттэй, хамтрагчийн зар (view / click), админ (Хичээл 4-өөс шилжсэн) | Gemini API, Firebase, Vercel |
| 6 | [Утасны апп](Хичээл%206%20-%20Утасны%20апп): нэг API — олон апп, утасны апп хийх 3 зам, `npx create-expo-app` → Expo Go, agent prompt-оор вэбтэй ижил логик (free tier хэмнэлт); нэмэлт: Google Maps ажиллахгүй бол Leaflet | Copilot / Codex / Antigravity, Expo Go |
| 7 | [PWA, push мэдэгдэл](Хичээл%207%20-%20PWA,%20push%20мэдэгдэл): утас ба вэбийн хэрэглээ (тоо), утасны апп — 4 шат, PWA ба Expo, вэбээ PWA болгох, AQI 151+ үед push (`api/alert`, cron) | AI Studio, Firebase Cloud Messaging, cron-job.org |
| 8 | [Launch, маркетинг](Хичээл%208%20-%20Launch,%20маркетинг): OG зураг, Vercel Analytics, үнэ цэнийн тэгшитгэл (Hormozi) → `offer-builder` skill, дуут зар, санал авах форм, анхны 10 хэрэглэгч · AI дасгал: MT5 түүх → алдаа → TradingView indicator | ChatGPT / Claude skill, ElevenLabs, Google Forms, TradingView |

</details>

<details>
<summary><b>B. Систем бүтээх</b> · Хичээл 9–12</summary>

<br>

| # | Сэдэв | AI tool |
| - | ----- | ------- |
| 9 | Landing page + бүтээгдэхүүн / үйлчилгээний жагсаалт — Firestore | Sheets + Gemini (дата бэлдэх) |
| 10 | Захиалгын форм → Firestore + Discord / Telegram мэдэгдэл | — |
| 11 | Админ: захиалга удирдах | — |
| 12 | Төлбөр (банк шилжүүлэг / QPay QR), өртөг, үнэ, ашиг | Sheets-ээр ашиг тооцох |

Эх материал: [Service захиалга](../AI/Service%20захиалга) (10), [Админ хэсэг](../AI/Админ%20хэсэг) (11).

</details>

<details>
<summary><b>C. Сурталчилгаа + Launch</b> · Хичээл 13–17</summary>

<br>

| # | Сэдэв | AI tool |
| - | ----- | ------- |
| 13 | **AI tool өдөр — сургууль, хичээл** (дадлага) | NotebookLM, Gemini Live, quiz / flashcards |
| 14 | Брэнд: нэр, лого, өнгө, постер | Gemini image, Claude Skill |
| 15 | Content: hook, caption, reel / short | CapCut, AI video |
| 16 | Automation + **Launch**: пост хуваарь, авто хариулт, анхны борлуулалт, хэмжих | Make / n8n, Meta Business Suite |
| 17 | **AI tool өдөр — ажил, бизнес** (дадлага) | Gamma, Gmail / Calendar AI, Claude |

Эх материал: [NotebookLM](../AI/NotebookLM) (13), Шат 1 Хичээл 17 `adult.md` — Claude Skill, постер (14).

</details>

<details>
<summary><b>D. Өөрийн төсөл</b> · Хичээл 18–23</summary>

<br>

| # | Сэдэв |
| - | ----- |
| 18 | Баг бүрдүүлэх, санаа сонгох, analysis + төлөвлөгөө (Хичээл 3–4-ийг нэг хичээлд) |
| 19 | MVP эхлэх |
| 20 | MVP дуусгах + төлбөр |
| 21 | Сурталчилгаа + бодит хэрэглэгч |
| 22 | Тоо баримт, сайжруулах |
| 23 | Pitch deck (Gamma) + давтлага |
| 24 | **Pitch Day** — асуудал, шийдэл, хэрэглэгч, орлого |

</details>

<details>
<summary><b>Ангийн төсөл: агаарын бохирдлын мэдэгдэл</b></summary>

<br>

| Талбар | |
| ------ | - |
| Асуудал | Агаар хэр муу байгааг эцэг эх мэддэггүй, юу хийхээ мэддэггүй |
| Шийдэл | Монгол хэлээр мэдэгдэл + "юу хийх вэ" зөвлөгөө (IQAir-аас ялгаа) |
| Орлого | Маск / шүүлтүүрийн дэлгүүр → модуль B (каталог → захиалга → админ → төлбөр) |
| Дараа | Утасны апп — ижил `DESIGN.md` |

Витамин, эм санал болгохгүй. Хуучин 4 санаа (merch, хоол, үйлчилгээ, marketplace) — модуль D-д өөрийн төслийн жишээ болно.

</details>

<details>
<summary><b>Аюулгүй байдал, эцэг эх</b></summary>

<br>

- Бодит борлуулалт — **эцэг эхийн зөвшөөрөлтэй**, төлбөр эцэг эхийн данс руу (зөвшөөрлийн хуудас Хичээл 1-д, **нүүрний зураг** AI-д оруулах заалттай).
- Хэрэглэгчийн мэдээлэл (утас, хаяг) — Firestore Rules-ээр хамгаална, нийтэд харуулахгүй.

</details>
