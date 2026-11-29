# Хичээл 1 — Agentic AI: чатбот биш, ажилтан

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

120 мин · Хүүхэд + Adult хамт · Tool: **ChatGPT desktop** (Work таб). Claude, Antigravity — ижил санаа.

| # | Хэсэг | Хаана | Хугацаа |
| - | ----- | ----- | ------- |
| 1 | AI-ийн бүтээлүүд | — | 5 мин |
| 2 | Чатбот vs Агент | Desktop | 10 мин |
| 3 | Setup: ChatGPT desktop, Chrome, Chimege | Хоёулаа | 20 мин |
| 4 | Дасгал 1: Black Friday deal → `deal-finder` skill | Desktop | 35 мин |
| 5 | Дасгал 2: Үс засалт 3x3 | Хоёулаа | 25 мин |
| 6 | Дасгал 3: Өглөөний төлөвлөгөө (schedule) | Хоёулаа | 20 мин |
| 7 | Дүгнэлт, гэрийн даалгавар | — | 5 мин |

> Хэсэг бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>1. AI-ийн бүтээлүүд</b> · 5 мин</summary>

<br>

[Creative introduction video](https://www.instagram.com/p/DZT9BgyN0Ej/)

| Загвар | Бүтээл |
| ------ | ------ |
| Claude Opus 5.6 | [Instagram](https://www.instagram.com/p/DgPGamfkgOQ/?img_index=3) |
| Claude Fable 5.2 | [1](https://www.instagram.com/p/DfmVFX0kg7T/?img_index=5) · [2](https://www.instagram.com/p/DfosPNZkqC0/?img_index=4) |
| GPT Astra / Sol, Opus | [N1njaCodex](https://www.instagram.com/N1njaCodex/) |
| Gemini (сүүлийн загвар) | _(линк)_ |

</details>

<details>
<summary><b>2. Чатбот vs Агент</b> · 10 мин</summary>

<br>

<img src="images/chatbot-vs-agent.svg" width="720">

**Туршиж хар** — нэг prompt-ыг вэб чатбот болон desktop агентад өг:

```text
ai-lab хавтсанд "өнөөдөр.md" файл үүсгээд өнөөдрийн огноог бич.
```

Чатбот → зөвхөн текст. Агент → файлыг **жинхэнэ** үүсгэнэ. Хавтсаа нээж шалга.

<details>
<summary>Багшид: слайд, нэмэлт</summary>

- [Слайд (NotebookLM)](https://notebooklm.google.com/notebook/0fc71156-38ac-42a9-bb21-8869ed9e01a9/artifact/87a8be43-ed74-4a02-8cbc-c484820d950a?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_) · [claude-cowork.md](../../../reference/Lab%208%20-%20Claude/1-cowork/claude-cowork.md) (1.1, 2.1)
- ChatGPT desktop (Work), Claude desktop (Cowork), Antigravity — бүгд ижил зарчим. Нэгийг сурвал бусдыг шууд ашиглана. Нэршил: [chatgpt-desktop.md](chatgpt-desktop.md)

</details>

</details>

<details>
<summary><b>3. Setup: ChatGPT desktop, Chrome, Chimege</b> · 20 мин</summary>

<br>

1. [chatgpt.com/download](https://chatgpt.com/download)-аас суулгаж нэвтэр (хүүхэд — эцэг эхийн зөвшөөрөлтэй).
2. **Work** таб → `ai-lab` хавтас үүсгээд ажлын хавтас болго.
3. Settings → **Personalization** → Custom instructions:

```text
- Монгол хэлээр харилцах (Англи нэршил)
- Эргэлзээтэй зүйл дээр таахын оронд асууж байх
- Нуршсан текстын оронд богино, тодорхой хариулт өгөх
```

4. **Chrome холбох:** Chrome Web Store → **ChatGPT** extension → Add. Дараа нь ChatGPT → Settings → **Computer Use** → **Chrome** → Install → toggle асаа.
5. Тест:

```text
@Chrome
Нээлттэй tab-уудыг жагсаагаад тус бүрийг 1 мөрөөр тайлбарла. Юу ч бүү дар.
```

<details>
<summary>@Chrome vs @Browser</summary>

| | Таны login | Хэзээ |
| - | ---------- | ----- |
| `@Chrome` | Ашиглана | Facebook, Gmail г.м. нэвтэрсэн сайт |
| `@Browser` | Үгүй | Энгийн вэб хайлт |

`@Chrome` таны account-аар үйлдэл хийж чадна → prompt-доо **"юу ч бүү өөрчил"** гэж бич.

</details>

**Монголоор дуугаар prompt бичих (Chimege)** · 5 мин — бичихээс 3 дахин хурдан.

1. Утсандаа **Chimege Keyboard** суулга: [App Store](https://apps.apple.com/us/app/id1521445021) · Play-д `Chimege` гэж хай.
2. Settings → Keyboard → Chimege нэмж, **Full Access** зөвшөөр.
3. Утасны ChatGPT-г компьютертэйгээ **нэг account**-аар нээ → Chimege → микрофон дараад ярь:

```text
ai-lab хавтсанд "chimege.md" үүсгээд "Сайн уу" гэж бич.
```

4. Компьютерийн ChatGPT-д ч гарч ирэв үү? Дасгалуудын prompt-ыг цаашид дуугаар бичиж болно.

<details>
<summary>Тайлбар</summary>

- Нэг удаад 1 минут хүртэл ярина. Илгээхээсээ өмнө текстээ уншаад зас.
- Англи нэр томъёог (skill, Chrome) гараар бичих нь найдвартай.

</details>

<details>
<summary>Claude desktop ашиглах бол</summary>

Дасгалууд ижил. Setup: [claude-cowork.md — 1.2](../../../reference/Lab%208%20-%20Claude/1-cowork/claude-cowork.md#12-тохиргоо-setup)

</details>

</details>

<details>
<summary><b>4. Дасгал 1: Black Friday deal → <code>deal-finder</code> skill</b> · 35 мин</summary>

<br>

**Зорилго:** Агент хямдрал хайж **линктэй** хүснэгт гаргана → skill болгоно.

**A. Хайх** · 22 мин

1. Нэг бараа сонго (AirPods, пүүз, гоо сайхан…).
2. Prompt:

```text
@Chrome
Монголд Black Friday хямдралтай [БАРАА]-г хай.
Эх сурвалж: онлайн дэлгүүр, Facebook page, Instagram.
Хүснэгт: бараа | хуучин үнэ | хямд үнэ | хямдрал % | дэлгүүр | линк | огноо.
Дүрэм:
- Линкгүй мэдээллийг бүү оруул.
- Үнийг зохиож болохгүй — олдохгүй бол "тодорхойгүй".
- Хамгийн хямдыг дээр нь тавь.
Эхлээд хаанаас хайхаа жагсаагаад надаас зөвшөөрөл ав.
```

3. Төлөвлөгөөг уншаад зөвшөөр.
4. **Шалга:** 2 линкийг өөрөө нээж үнэ таарч байгааг хар.

<details>
<summary>Яагаад <code>@Chrome</code>?</summary>

FB, Insta-ийн пост login шаарддаг → энгийн вэб хайлт уншиж чадахгүй. `@Chrome` таны нэвтэрсэн browser-оор уншина. `@Chrome`-гүй туршаад ялгааг хар — AI-ийн **хязгаар**.

</details>

**B. Skill болгох** · 13 мин

**Skill** = нэг заагаад, олон ашиглах заавар. Тусгай цэс хэрэггүй — **чатад хэл**:

```text
Сая хийсэн хайлтаа "deal-finder" skill болго.
Оролт: барааны нэр, дээд үнэ (заавал биш). Миний дүрмүүдийг хадгал.
```

Өөр бараагаар турш: `deal-finder: Nintendo Switch, 1,000,000₮-өөс доош`

Жишээ: [skills/deal-finder/SKILL.md](skills/deal-finder/SKILL.md)

**Adult бонус:** "Миний дуртай дэлгүүрүүд" жагсаалт нэмж, тэндээс эхэлж хайдаг болго.

</details>

<details>
<summary><b>5. Дасгал 2: Үс засалт 3x3</b> · 25 мин</summary>

<br>

**Зорилго:** Ямар үс засалт зохихыг өөрийн зургаар харна. Дүрэмтэй урт prompt хэрхэн ажилладгийг мэдэрнэ.

| Өгсөн зураг | Үр дүн |
| :---------: | :----: |
| <img src="images/hair-before.jpg" width="220"> | <img src="images/hair-after.jpg" width="220"> |

1. Өөрийгөө урдаас, гэрэлтэй, үс нүүрээ халхлаагүй зургаа ав.
2. Gemini эсвэл ChatGPT-д зургаа хавсаргаад [prompts/hair.md](prompts/hair.md)-ийн **A** prompt-ыг өг.
3. Нүүр өөрчлөгдсөн бол: `The face changed. Keep the exact face from my photo.`
4. Хамгийн зохисон 1-ийг дэвтэртээ тэмдэглэ.

<details>
<summary>Яагаад prompt ийм урт вэ?</summary>

AI нүүрийг "гоёжуулах" хандлагатай. `[Face Identity - PRIORITY]` хэсэг үүнийг хориглоно. Нэг хэсгийг устгаад турш — юу өөрчлөгдөхийг хар.

</details>

**Бонус:** Pinterest-ээс `hairstyles grid` 3x3 зураг олоод **B** prompt-оор турш.

Энэ prompt-ыг Хичээл 2-т **skill** болгоно.

</details>

<details>
<summary><b>6. Дасгал 3: Өглөөний төлөвлөгөө (schedule)</b> · 20 мин</summary>

<br>

**Зорилго:** Өглөө бүр 07:00-д ChatGPT өөрөө цаг агаар, Calendar, Gmail-ийг уншаад өдрийг төлөвлөнө.

1. Settings → **Plugins** → **Gmail**, **Google Calendar** холбо. **Location** → Allow.
2. Calendar хоосон бол 2–3 тест event нэм.
3. Work-д нэг удаа ажиллуул:

```text
Өнөөдрийн "Daily Plan" бэлд:
- Цаг агаар: юу өмсөх, шүхэр хэрэгтэй юу
- Calendar: өнөөдрийн хуваарь
- Gmail: сүүлийн 24 цагийн хариу шаардсан имэйл (линктэй)
- Сул цагт хийх ажил, анхаарах 3 зүйл
Богино. Имэйл илгээх, устгах, уулзалт өөрчлөх зүйл бүү хий.
```

4. Дутууг засуул: `Сурталчилгааны имэйлийг бүү оруул.`
5. Таарвал: `Үүнийг өдөр бүр 07:00-д ажилладаг scheduled task болго.`
6. Хажуугийн **Scheduled** цэснээс task-аа хар (зогсоох, засах, устгах).

<details>
<summary>Ажиллахгүй байвал</summary>

- Мэдэгдэл ирэхгүй → утас, компьютерийн ChatGPT notification асаалттай эсэх.
- Location асаахгүй бол prompt-доо хотоо бич.
- Цэс олдохгүй бол ChatGPT-ээс асуу: `Gmail-ийг хаана холбох вэ?`
- Free plan-д хязгаартай бол хөрштэйгөө хос болж ажилла.

</details>

<details>
<summary>Нэмэлт: ChatGPT-г туслах шиг ашиглах 6 trick</summary>

| Trick | Яаж |
| ----- | --- |
| Санах ой | `Санаж ав: би 7-р ангид сурдаг.` → Settings → Memory-д харна |
| Эхлээд асуулга | `Хариулахаасаа өмнө надаас 3 асуулт асуу.` |
| Хэлбэр заах | `хүснэгтээр`, `3 мөрөөр`, `12 настайд ойлгогдохоор` |
| Screenshot | Зураг хавсаргаад `Энэ юу гэсэн үг вэ?` |
| Project | Нэг сэдвийн чатыг Project-д цуглуул |
| Temporary chat | Хувийн зүйл асуухад — санах ойд үлдэхгүй |

</details>

</details>

<details>
<summary><b>7. Дүгнэлт, гэрийн даалгавар</b> · 5 мин</summary>

<br>

| Ойлголт | Нэг өгүүлбэрээр |
| ------- | --------------- |
| Агент | Зорилго → төлөвлөх → tool → шалгах |
| Skill | Чатад "skill болго" гэхэд л болно — дахин ашиглах заавар |
| Schedule | Цагт нь өөрөө ажиллана |
| Шалгах | AI алдаа гаргана — **линкээр, нүдээр** шалга |

**Гэрийн даалгавар** (маргааш Хичээл 2):

1. Маргааш 07:00-д **Daily Plan** ирэв үү? Screenshot авчир.
2. Гэрийнхэндээ хэрэгтэй 1 барааг `deal-finder`-ээр хайж хүснэгтээ авчир.

Гэр бүлийн хувийн туслах → Хичээл 2-ын гэрийн даалгавар. Утаснаас удирдах (Remote): [chatgpt-desktop.md](chatgpt-desktop.md).

</details>
