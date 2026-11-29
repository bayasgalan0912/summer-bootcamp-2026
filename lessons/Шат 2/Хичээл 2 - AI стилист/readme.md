# Хичээл 2 — Claude-ийн боломжууд, AI стилист skill

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

120 мин · Хүүхэд + Adult хамт · Өмнөх: [Хичээл 1](../Хичээл%201%20-%20Agentic%20AI) (агент, `deal-finder`, үс засалт 3x3)

| # | Хэсэг | Хугацаа |
| - | ----- | ------- |
| 0 | Kahoot: Хичээл 1-ийн давтлага | 10 мин |
| 1 | Claude-ийн боломжууд | 15 мин |
| 2 | Skill хэрхэн үүсгэх | 10 мин |
| 3 | Дасгал 3: Тохирох өнгө | 20 мин |
| 4 | Дасгал 4: `ai-stylist` skill | 30 мин |
| 5 | Найз дээрээ турших | 15 мин |
| 6 | Skill-ийн файл, хуваалцах, GitHub | 15 мин |
| 7 | Дүгнэлт, гэрийн даалгавар | 5 мин |

> Хэсэг бүр дээр **дарж нээнэ**. Эх материал: [reference/Lab 8 - Claude](../../../reference/Lab%208%20-%20Claude)

---

<details>
<summary><b>0. Kahoot: Хичээл 1-ийн давтлага</b> · 10 мин</summary>

<br>

[Kahoot: 2-1 Agentic AI](https://create.kahoot.it/details/2-1-agentic-ai/307fa478-7626-4ff4-a810-98da553ec24e) — багш нээнэ → сурагчид [kahoot.it](https://kahoot.it)-д PIN оруулна.

</details>

<details>
<summary><b>1. Claude-ийн боломжууд</b> · 15 мин</summary>

<br>

Claude = чатлах хэрэгсэл биш, таны өмнөөс ажилладаг **дижитал ажилтан**. [claude.com/download](https://claude.com/download)-аас суулгасан desktop app дээр үзнэ.

| Боломж | Юу хийдэг | Жишээ |
| ------ | --------- | ----- |
| **Chat** | Энгийн чат | Асуулт, тайлбар |
| **Cowork** | Компьютер дээрх файлтай ажилладаг агент | Хавтас цэгцлэх, Excel-ээс dashboard |
| **Code** | Кодын агент | Вэб сайт, апп барих |
| **Connectors** | Gmail, Calendar, Drive-тай холбогдоно | "Өнөөдөр ямар уулзалттай вэ?" |
| **Skills** | Дахин ашиглах заавар | `ai-stylist`, `deal-finder` |
| **Projects, Memory** | Контекст, шийдвэрээ санана | Төслийн дүрэм, нэр томъёо |
| **Artifacts, Design** | Харагдах бүтээл: вэб, постер, слайд | Social постер |
| **Scheduled tasks** | Тогтсон цагт өөрөө ажиллана | Өглөө 07:00-д өдрийн төлөвлөгөө |
| **Dispatch** | Утаснаасаа компьютер дээрх Claude-д даалгавар өгнө | Автобусанд сууж байхдаа |
| **Chrome** | Browser tab-тай ажиллана | Сайтаас мэдээлэл цуглуулах |

<details>
<summary>Cowork vs Dispatch — ялгаа</summary>

| | Cowork | Dispatch |
| - | ------ | -------- |
| Юу вэ | Ажлыг **хийдэг** агент | Cowork-д **утаснаас** даалгавар өгөх суваг |
| Хаана ажиллана | Компьютер дээр | Ажил нь мөн **компьютер дээр** хийгдэнэ, утас зөвхөн удирдана |
| Нөхцөл | Апп нээлттэй | Компьютер асаалттай, унтаагүй, интернэттэй |

Dispatch = утсаар өгсөн Cowork-ийн даалгавар. ChatGPT-д: Work ↔ Remote.

</details>

<details>
<summary>Demo санаа (5 мин)</summary>

- Connectors: Calendar холбоод "Энэ 7 хоногийн хуваарийг хүснэгтээр гарга".
- Artifacts: "Хичээл 1-ийн Black Friday хүснэгтийг гоё вэб хуудас болго".
- Global instructions-ийг хар (Монголоор, эргэлзвэл асуух, товч).

</details>

Codex, Antigravity-д ч ижил ойлголтууд байдаг — **нэрс нь л өөр**.

</details>

<details>
<summary><b>2. Skill хэрхэн үүсгэх</b> · 10 мин</summary>

<br>

| Алхам | Claude | Codex |
| ----- | ------ | ----- |
| Үүсгэх | Нэр → **Customize** → **Skills** → **+** → **Create Skill** → Skill Creator-той ярилцана | Чатад "... skill үүсгэ" гэж хэлнэ |
| Хадгалах | **Save Skill** | Codex өөрөө файл болгож хадгална |
| Дуудах | Чатад **/** → skill сонгох | Skill-ийн нэрээр дуудна |
| Хуваалцах | **Download** → `.skill` файл → **Upload Skill** | `SKILL.md` файл |

Skill = **тайлбар** (хэзээ ашиглах) + **заавар** (юу хийх, дүрэм).

</details>

<details>
<summary><b>3. Дасгал 3: Тохирох өнгө</b> · 20 мин</summary>

<br>

1. Өөрийн зургаа (урдаас, өдрийн гэрэлд) Gemini эсвэл ChatGPT-д хавсаргаад [prompts/color.md](prompts/color.md)-г өг.
2. "Тохирно" ✅ гэсэн 2 өнгийг дэвтэртээ бич.
3. Хөрштэйгөө харьцуул: дулаан өнгө үү, хүйтэн өнгө үү?

</details>

<details>
<summary><b>4. Дасгал 4: <code>ai-stylist</code> skill</b> · 30 мин</summary>

<br>

Хичээл 1-ийн үсний prompt + өнөөдрийн өнгөний prompt → **нэг skill**.

1. Codex-д 2 prompt файлаа өгөөд:

```text
hair.md, color.md-г ашигладаг "ai-stylist" skill үүсгэ.
- Эхлээд надаас асуу: үс уу, өнгө үү, хоёулаа юу? Хүйс, одоогийн үсний урт.
- Миний хариултаар бэлэн prompt гарга, хаана ажиллуулахыг хэл.
- Зөвшөөрөлгүй хүний зургийг ашиглахгүй гэсэн дүрэм нэм.
```

2. Skill-ийн файлыг уншаад, асуулт нь ойлгомжтой эсэхийг шалга.
3. Турш: `ai-stylist: надад богино үс зохих уу?`

Жишээ skill: [skills/ai-stylist/SKILL.md](skills/ai-stylist/SKILL.md) · Үсний prompt: [Хичээл 1 prompts/hair.md](../Хичээл%201%20-%20Agentic%20AI/prompts/hair.md)

**Adult бонус:** Claude дээр Skill Creator-оор ижил skill хийж, Codex-ийнхтэй харьцуул. Мөн "нүүрний хэлбэрээр 3 үс засалт санал болгох" алхам нэм.

</details>

<details>
<summary><b>5. Найз дээрээ турших</b> · 15 мин</summary>

<br>

1. Хосоороо: найзынхаа зургаар (зөвшөөрөлтэй) `ai-stylist`-ийг ажиллуул.
2. Найз чинь "энэ би байна" гэж хэлэв үү? 1–5 оноо өг.
3. Ангиараа: хамгийн бодит гарсан 3 зургийг дэлгэцэнд үзүүлнэ.

</details>

<details>
<summary><b>6. Skill-ийн файл, хуваалцах, GitHub</b> · 15 мин</summary>

<br>

**A. Skill хаана, ямар файлаар хадгалагддаг вэ?** · 5 мин

Skill = энгийн **хавтас**. Агентаас асуу: `ai-stylist skill-ийг хаана хадгалсныг харуулж, хавтсыг нээ.`

```text
ai-stylist/
├── SKILL.md        ← заавал: тайлбар + заавар
├── prompts/        ← нэмэлт: prompt файлууд
└── images/         ← нэмэлт: жишээ зураг
```

`SKILL.md`-г нээгээд хар:

```markdown
---
name: ai-stylist                  ← нэр (дуудахдаа)
description: Нүүрний зурагнаас... ← ХЭЗЭЭ ашиглахыг агент үүгээр шийднэ
---
# AI стилист
## Алхам ...                      ← ЮУ хийх
## Дүрэм ...                      ← юуг бүү хий
```

| Tool | Хаана хадгалагдах |
| ---- | ----------------- |
| ChatGPT / Codex | Агентаас асуу — компьютер дээрх `skills` хавтас |
| Claude | Account-д. **Download** → `.skill` файл (zip) |
| Antigravity | Төслийн `.agents/skills/<нэр>/` |

Нэг файл засвал skill шинэчлэгдэнэ: `description`-д `"үс", "өнгө" гэж бичихэд ашигла` гэж нэмээд турш.

**B. Хуваалцах** · 3 мин — _заавал биш_

Skill бол нээлттэй стандарт ([agentskills.io](https://agentskills.io)) — Claude, ChatGPT / Codex, Antigravity бүгд уншдаг.

1. `ai-stylist` хавтсаа zip болгоод найздаа өг (Discord / USB).
2. Найз өөрийн tool-доо нэмнэ: Claude → **Upload Skill**, ChatGPT / Codex → хавсаргаад `Үүнийг skill болгож суулга`, Antigravity → `.agents/skills/`-д хуулна.
3. Ижил форматаар гарч байна уу?

**C. GitHub-ийн шилдэг skill-үүд** · 7 мин — багш нээж үзүүлнэ

| Repo | Юу байдаг | Сонирхолтой skill |
| ---- | --------- | ----------------- |
| [anthropics/skills](https://github.com/anthropics/skills) | Anthropic-ийн албан ёсны | `canvas-design` (постер), `algorithmic-art`, `frontend-design`, `skill-creator` |
| [openai/skills](https://github.com/openai/skills) | OpenAI-ийн Codex-д зориулсан | Codex-ийн skill catalog |
| [obra/superpowers](https://github.com/obra/superpowers) | Хамгийн олон од авсан skill багцын нэг | Код бичих, debug, төлөвлөх workflow |
| [skills.sh](https://skills.sh) | Skill хайх сан (Vercel) | `npx skills add <repo>` — олон агентад зэрэг суулгана |

<details>
<summary>Тайлбар</summary>

- GitHub-аас татсан skill = бусдын бичсэн заавар. Суулгахаасаа өмнө `SKILL.md`-г **уншаад** юу хийдгийг шалга.
- Хавтасны зам tool шинэчлэгдэхэд өөрчлөгдөж болно. Олдохгүй бол агентаас асуу: `Skill-ийг хаана хадгалдаг вэ?`

</details>

</details>

<details>
<summary><b>7. Дүгнэлт, гэрийн даалгавар</b> · 5 мин</summary>

<br>

- Сайн prompt = **дүрэмтэй** (юуг хийх, юуг бүү хийх).
- Урт prompt → skill → нэг үгээр дуудна.

**Гэрийн даалгавар:** `ai-stylist`-ийг **аав эсвэл ээж** дээрээ турш (зөвшөөрөлтэй). Өмнө / дараа зургийг авчир — тохирсон үс засалт, өнгийг нь хэл.

</details>
