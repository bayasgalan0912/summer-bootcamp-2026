# Хичээл 5 — Апп-аа бизнес болгох 2: cron, AI тайлбар, зар, админ

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

120 мин · Хүүхэд + Adult хамт · Өмнөх: [Хичээл 4](../Хичээл%204%20-%20Бизнес%20болгох) (frontend, backend, `api/air` → Firestore)

| #   | Хэсэг                                  | Хаана   | Хугацаа |
| --- | -------------------------------------- | ------- | ------- |
| 0   | Kahoot + апп-аа хэдэн хүн нээв?        | —       | 10 мин  |
| 1   | Бүтэн infrastructure   | —       | 10 мин  |
| 2   | Дасгал 1: Cron — хэрэглэгчгүй үед ч түүх | Desktop | 10 мин  |
| 3   | Дасгал 2: AI тайлбар — хэмнэлттэй      | Desktop | 20 мин  |
| 4   | Дасгал 3: Зар — view, click тоолох     | Desktop | 25 мин  |
| 5   | Дасгал 4: Админ хэсэг                  | Desktop | 20 мин  |
| 6   | Дүгнэлт, гэрийн даалгавар              | —       | 10 мин  |

> Хэсэг бүр дээр **дарж нээнэ**. Апп-аа AI Studio + Vercel дээр нээлттэй байлга. Prompt бүрийн дараа GitHub push → **Vercel линкээр** шалга (AI Studio preview-д `api/` ажиллахгүй).

---

<details>
<summary><b>0. Kahoot + апп-аа хэдэн хүн нээв?</b> · 10 мин</summary>

<br>

1. [Kahoot: Хичээл 5](https://create.kahoot.it/details/249b6e03-76f8-4447-8388-6694ede0d0ec) — сурагчид [kahoot.it](https://kahoot.it)-д PIN оруулна.
2. Firestore → `readings`-ийн тоог үзүүл (Хичээл 4-ийн гэрийн даалгавар).
3. Шөнө `readings` нэмэгдсэн үү? Үгүй бол яагаад? → Дасгал 1.

</details>

<details>
<summary><b>1. Бүтэн infrastructure</b> · 10 мин</summary>

<br>

<img src="images/infra-l5.svg" width="900">

Figma: [Infrastructure diagram](https://www.figma.com/board/zpFnrezaeyvsCBLeBvTSIt/%D0%A8%D0%B0%D1%82-2-%E2%80%94-%D0%90%D0%B3%D0%B0%D0%B0%D1%80%D1%8B%D0%BD-%D0%B1%D0%BE%D1%85%D0%B8%D1%80%D0%B4%D0%BB%D1%8B%D0%BD-%D0%BC%D1%8D%D0%B4%D1%8D%D0%B3%D0%B4%D1%8D%D0%BB--Infrastructure?node-id=0-1&t=A9N8pzkodkjy3hqM-1) · Database: [Хичээл 4](../Хичээл%204%20-%20Бизнес%20болгох/images/firestore-db.svg)

| Backend | Юу хийдэг | Firestore |
| ------- | --------- | --------- |
| `api/air` | WAQI-аас татна (Хичээл 4) | `cache`, `readings` |
| `api/insight` | Gemini-ээр тайлбар, cache-тэй | `insights` |
| `api/track`, `api/click` | Зар харсан, дарсныг +1 | `ads` |

Орлогын 2 зам (AdSense ба хамтрагчийн зар) — [Хичээл 4](../Хичээл%204%20-%20Бизнес%20болгох). Өнөөдөр **хамтрагчийн зар**-аа хийнэ.

</details>

<details>
<summary><b>2. Дасгал 1: Cron — хэрэглэгчгүй үед ч түүх</b> · 10 мин</summary>

<br>

**Зорилго:** хэн ч апп нээгээгүй шөнө ч `readings` 30 минут тутам хуримтлагдана.

1. Хөтөч дээр `https://<сайт>.vercel.app/api/air` нээ → JSON гарч байгаа эсэхийг шалга.
2. [cron-job.org](https://cron-job.org) → бүртгүүл → **Create cronjob**.
3. URL: дээрх хаяг · Schedule: **Every 30 minutes** → **Create**.
4. **Шалга:** job-ийн **History** → `200 OK` · 30 минутын дараа Firestore `readings` +1.

<details>
<summary>Яагаад өмнө нь ажиллаагүй вэ?</summary>

| Алдаа | Шалтгаан |
| ----- | -------- |
| AI Studio preview-ийн хаяг өгсөн | Preview = зөвхөн frontend, `api/air` байхгүй. Зөвхөн `*.vercel.app` |
| `401` / Vercel нэвтрэх хуудас | Vercel → Settings → **Deployment Protection** → Vercel Authentication-ийг **унтраа** |
| `500` | Vercel → **Logs**-ийн алдааг AI Studio-д хуулж өг |
| `200` ч `readings` нэмэгдэхгүй | 10 минутын cache — шинэ дата татсан үед л бичнэ. Хүлээ |

</details>

</details>

<details>
<summary><b>3. Дасгал 2: AI тайлбар — хэмнэлттэй</b> · 20 мин</summary>

<br>

**Зорилго:** Gemini-ээр тайлбар бичүүлэх — гэхдээ хэрэглэгч бүрт биш.

| Арга | 1000 хэрэглэгч × 5 удаа нээвэл | Gemini дуудалт / өдөр |
| ---- | ------------------------------ | --------------------- |
| Нээх бүрт Gemini дуудах | 5000 | 5000 — удаан, хязгаарт хүрнэ |
| Цаг + түвшингээр cache | 5000 | **≤ 24** |

1. [aistudio.google.com/apikey](https://aistudio.google.com/apikey) → key үүсгэ → Vercel env `GEMINI_API_KEY` (`VITE_`-гүй).
2. AI Studio chat-д [prompts/ai-insight.md](prompts/ai-insight.md)-г өг → push → Vercel.
3. **Шалга:** апп-аа 3 удаа refresh хий → Firestore `insights`-д **1** баримт л байх ёстой.

<details>
<summary>AI-г хэмнэх 5 арга</summary>

| Арга | Яагаад |
| ---- | ------ |
| Cache — нэг асуултыг 2 удаа бүү асуу | Цаг + түвшин ижил бол хариу ижил |
| Энгийн дүрмийг код хийнэ | "AQI 182 = Муу" гэдгийг AI-аас асуух хэрэггүй |
| Бага дата явуул | 30 станцын бүх дата биш — 3–4 тоо |
| Хямд загвар | Богино тайлбарт Flash-Lite хангалттай |
| Хариуг богиносго | `maxOutputTokens` — 2 өгүүлбэр |

</details>

</details>

<details>
<summary><b>4. Дасгал 3: Зар — view, click тоолох</b> · 25 мин</summary>

<br>

**Зорилго:** түвшинд тохирсон хамтрагчийн зар, хэдэн хүн харж, дарсныг тоолох.

1. **Жишээ хамтрагчийн постер** — Gemini-д:

```text
"Цэвэр Агаар" маскны дэлгүүрийн зар постер (4:5). KN95 маск, "Утаатай өдөр гэр бүлээ хамгаал".
Цэвэр, цагаан дэвсгэр, том бараа, бага текст.
```

2. **Өөрийн апп-ын зар** — Gemini-д `DESIGN.md` + апп-ын screenshot хавсаргаад:

```text
Энэ апп-ын постер (4:5) зур. DESIGN.md-ийн өнгө, үсгийг яг мөрд.
Гарчиг: "Агаар муудахад танд хэлнэ". Апп-ын дэлгэц голд нь.
```

3. AI Studio chat-д [prompts/ads.md](prompts/ads.md)-г өг → push → Vercel.
4. Firestore → `ads` → 2 зарыг гараар нэм (постерыг AI Studio-д upload хийж URL ав). Админ хэсэг дараагийн дасгалд.
5. **Шалга:** зар харагдав уу? Дарахад постер / сайт руу шилжив үү? Firestore-д `views`, `clicks` нэмэгдэв үү?

<details>
<summary>Тоо хэр итгэлтэй вэ?</summary>

Rules нэг удаад зөвхөн **+1** зөвшөөрнө — гэхдээ хэн нэгэн олон дахин дуудвал тоо өснө. Сурах, эхний хамтрагчид хангалттай. Бодит мөнгө орж ирэхээр серверийн түлхүүр (service account)-тэй болгож, тоолуурыг зөвхөн сервер өөрчилдөг болгоно.

</details>

**Adult бонус:** `api/click`-д өдөр бүрийн тоог `ads/{ID}/daily/{огноо}`-д тусад нь хадгал → админд 7 хоногийн график.

</details>

<details>
<summary><b>5. Дасгал 4: Админ хэсэг</b> · 20 мин</summary>

<br>

**Зорилго:** зараа кодгүйгээр удирдаж, тоо баримтаа харах.

1. Firebase → **Authentication → Email/Password** идэвхжүүл → **Users → Add user** (өөрийн email) → **UID**-аа хуул.
2. [firestore.rules](../Хичээл%204%20-%20Бизнес%20болгох/firestore.rules)-ийн `ЭНД_UID`-г UID-аараа соль → Firebase → **Firestore → Rules**-д хуулж **Publish**.
3. AI Studio chat-д [prompts/admin.md](prompts/admin.md)-г өг → push → Vercel.
4. **Шалга:**

| Шалгах | Хүлээгдэх |
| ------ | --------- |
| `#/admin` нэвтрэлгүй | Зөвхөн нэвтрэх форм |
| Зар нэмэх | Апп дээр гарч ирнэ |
| `active` унтраах | Апп дээрээс алга болно |
| CTR | clicks / views % зөв |

<details>
<summary>Админ хэсгийн дэлгэрэнгүй</summary>

Нэвтрэлт, Rules-ийн тайлбар: [Админ хэсэг](../../AI/Админ%20хэсэг/readme.md) (Шат 1, Adult).

</details>

</details>

<details>
<summary><b>6. Дүгнэлт, гэрийн даалгавар</b> · 10 мин</summary>

<br>

| Ойлголт | Нэг өгүүлбэрээр |
| ------- | --------------- |
| Cron | Хүнгүй үед ч backend-ийг цагаар дуудна |
| AI хэмнэлт | Код тооцоолно, AI зөвхөн тайлбарлана, cache-тэй, хямд загвар |
| Зар | Тохирсон бараа + view / click тоо = хамтрагчид итгэл |
| Админ | Кодгүйгээр удирдах, тоо баримт харах |

**Гэрийн даалгавар:**

| # | Даалгавар | Хаана |
| - | --------- | ----- |
| 1 | Апп-аа 5+ хүнд илгээ → админаас views, clicks-ээ screenshot хий | Mobile |

</details>
