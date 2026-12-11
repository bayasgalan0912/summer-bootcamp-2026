# Хичээл 4 — Апп-аа бизнес болгох: frontend, backend, Firestore

> **Агуулга:** Stitch-ийн дизайнаа эцэслээд AI Studio-д оруулж, WAQI токеноор бодит дата холбосон. Prompt нь датаг **сервер** (`api/air`) талаас татдаг код бичсэн тул AI Studio preview-д ажиллаагүй, Vercel-д байршуулсны дараа ажиллаж Firestore-д хадгалагдсан. Cron, AI тайлбар, зар, админ → [Хичээл 5](../Хичээл%205%20-%20AI%20тайлбар,%20зар,%20админ).

120 мин · Хүүхэд + Adult хамт · Өмнөх: [Хичээл 3](../Хичээл%203%20-%20Агаарын%20бохирдлын%20мэдэгдэл) (бизнес, infrastructure, Stitch, агаарын бохирдлын мэдэгдэл, Vercel)

| #   | Хэсэг                                  | Хаана   | Хугацаа |
| --- | -------------------------------------- | ------- | ------- |
| 0   | Апп-аа хэрхэн сайжруулах вэ?           | —       | 10 мин  |
| 1   | Frontend, backend, database            | —       | 15 мин  |
| 2   | Дасгал 1: Дата → Firestore             | Desktop | 25 мин  |
| 3   | Дүгнэлт, гэрийн даалгавар              | —       | 10 мин  |

> Хэсэг бүр дээр **дарж нээнэ**. Өчигдрийн апп (AI Studio + Vercel) нээлттэй байлга.

---

<details>
<summary><b>0. Апп-аа хэрхэн сайжруулах вэ?</b> · 10 мин</summary>

<br>

1. Хажуудаа сууж буй хүнтэйгээ Vercel линкээ солилцож нээ.
2. Бие биедээ хэл: **1 гоё зүйл**, **1 сайжруулах зүйл**.
3. Ангиараа ярилц: зөвхөн одоогийн тоо харуулдаг апп-д юу дутуу вэ? Хэрхэн мөнгө олох вэ?

<details>
<summary>Тайлбар: ярилцлагыг хаашаа чиглүүлэх</summary>

| Сурагчдын хэлэх магадлалтай | Өнөөдөр |
| --------------------------- | ------- |
| "Өчигдөр ямар байсан бэ?" | Түүх хадгалах → Дасгал 1 |
| "Ойлгомжтой тайлбар" | AI тайлбар → Хичээл 5 |
| "Яаж мөнгө олох вэ?" | Зар → Хичээл 5 |
| "Зараа хэн удирдах вэ?" | Админ → Хичээл 5 |

</details>

</details>

<details>
<summary><b>1. Frontend, backend, database</b> · 15 мин</summary>

<br>

**Хичээл 3** — апп WAQI-г шууд дууддаг, токен нь утсан дээр харагдана:

<img src="../Хичээл%203%20-%20Агаарын%20бохирдлын%20мэдэгдэл/images/infra-l3.svg" width="560">

**Өнөөдөр** — дунд нь **backend** + **database** орно:

<img src="images/infra-l4.svg" width="900">

Figma: [Infrastructure diagram](https://www.figma.com/board/zpFnrezaeyvsCBLeBvTSIt/%D0%A8%D0%B0%D1%82-2-%E2%80%94-%D0%90%D0%B3%D0%B0%D0%B0%D1%80%D1%8B%D0%BD-%D0%B1%D0%BE%D1%85%D0%B8%D1%80%D0%B4%D0%BB%D1%8B%D0%BD-%D0%BC%D1%8D%D0%B4%D1%8D%D0%B3%D0%B4%D1%8D%D0%BB--Infrastructure?node-id=0-1&t=A9N8pzkodkjy3hqM-1)

| Хэсэг | Хаана ажилладаг | Манай апп-д |
| ----- | --------------- | ----------- |
| Frontend | Хэрэглэгчийн утас, browser — F12-оор хэн ч харна | Дизайн, AQI тоо, газрын зураг |
| Backend | Vercel-ийн сервер — хэрэглэгч харахгүй | `api/air` — токеноор WAQI-аас татна |
| Database | Firestore | `cache/latest` — сүүлийн дата, `readings` — түүх |

**Яагаад AI Studio дээр ажиллаагүй, Vercel дээр ажилласан бэ?**

<img src="images/ai-studio-vs-vercel.svg" width="900">

AI Studio preview зөвхөн **frontend**-ийг ажиллуулна. `api/` хавтас бол Vercel-ийн **backend** — Vercel дээр л ажиллана, `WAQI_TOKEN` ч Vercel-ийн Environment Variables-д л байгаа.

<details>
<summary>Токен: <code>VITE_WAQI_TOKEN</code> ба <code>WAQI_TOKEN</code> ялгаа</summary>

| Нэр | Хаашаа орно | Харагдах уу? |
| --- | ----------- | ------------ |
| `VITE_WAQI_TOKEN` (Хичээл 3) | Frontend-ийн кодонд | F12 → Network-д харагдана |
| `WAQI_TOKEN` (өнөөдөр) | Зөвхөн backend-д | Нууц |

`VITE_`-ээр эхэлсэн бүх зүйл browser руу явна. Нууц key-д `VITE_` бүү тавь.

</details>

**Database (Firestore) дотор юу байна?** Өнөөдөр `cache`, `readings`; Хичээл 5-д `insights`, `ads` нэмэгдэнэ:

<img src="images/firestore-db.svg" width="720">

<details>
<summary>Яагаад database хэрэгтэй вэ?</summary>

| Database-гүй | Firestore-той |
| ------------ | ------------- |
| 1000 хүн нээвэл WAQI-г 1000 удаа дуудна | Эхний хүн татна, бусад нь Firestore-оос уншина |
| Өчигдрийн дата алга | `readings`-д түүх хуримтлагдана |

</details>

</details>

<details>
<summary><b>2. Дасгал 1: Дата → Firestore</b> · 25 мин</summary>

<br>

**Зорилго:** дата татах, хадгалахыг сервер рүү шилжүүлэх (data ingestion) — токен нуугдаж, түүх хуримтлагдана.

1. **Firebase** → project (Шат 1, Хичээл 13-ынх эсвэл шинэ) → **Firestore** идэвхтэй эсэхийг шалга.
2. [firestore.rules](firestore.rules)-ийг Firebase → **Firestore → Rules**-д хуулж **Publish** (`ЭНД_UID`-г Хичээл 5-д солино).
3. Vercel → **Environment Variables:** `WAQI_TOKEN`.
4. AI Studio chat-д [prompts/ingestion.md](prompts/ingestion.md)-г өг → GitHub push → Vercel.
5. **Шалга** (AI Studio preview-д биш, Vercel линкээр): `https://<сайт>.vercel.app/api/air` JSON буцаана уу? Firestore-д `cache`, `readings` гарч ирэв үү?

<details>
<summary>Яагаад 10 минутын cache вэ?</summary>

1000 хүн апп нээвэл WAQI-г 1000 удаа дуудах шаардлагагүй — станцууд 1 цагт 1 удаа л шинэчлэгддэг. Эхний хүн татна, дараагийн 999 нь Firestore-оос уншина. WAQI-ийн хязгаарт хүрэхгүй, апп хурдан.

</details>

Хэрэглэгчгүй үед ч түүх хадгалах (cron) → [Хичээл 5](../Хичээл%205%20-%20AI%20тайлбар,%20зар,%20админ).

<details>
<summary>Ажиллахгүй байвал</summary>

- AI Studio **service account / `FIREBASE_SERVICE_ACCOUNT`** нэхвэл chat-д:

  ```text
  firebase-admin, service account бүү ашигла — хас. Сервер талд ч энгийн firebase SDK-аар
  initializeApp(firebaseConfig) хийж Firestore-д бич. Хамгаалалтыг Firestore Rules хийнэ.
  ```

- `PERMISSION_DENIED`: Rules Publish хийсэн эсэх, талбарын нэр prompt-той яг ижил эсэхийг шалга.
- Vercel → **Logs**-ийн алдааг AI Studio-д хуулж өг.

</details>

</details>

<details>
<summary><b>3. Дүгнэлт, гэрийн даалгавар</b> · 10 мин</summary>

<br>

| Ойлголт | Нэг өгүүлбэрээр |
| ------- | --------------- |
| Frontend | Хэрэглэгчийн утсан дээр ажиллана — харагдах бүх зүйл, нууц хадгалж болохгүй |
| Backend | Vercel-ийн сервер — нууц токен, дата татах |
| Database | Firestore — датаг хадгална, апп эндээс уншина |
| Data ingestion | Backend датаг татаж database-д хадгална |
| Cache | Нэг зүйлийг дахин дахин татахгүй, хадгалсныг ашиглана |
| AI Studio vs Vercel | Preview = зөвхөн frontend; `api/` зөвхөн Vercel дээр ажиллана |

**Гэрийн даалгавар:**

| # | Даалгавар | Хаана |
| - | --------- | ----- |
| 1 | Vercel линкээ 5+ хүнд илгээ → Firestore `readings`-ийн тоог screenshot хий | Хоёулаа |
| 2 | Хичээл 3-ын "3 асуудал"-аа доорх prompt-оор шүүж, 1-ийг сонго — Хичээл 17-д өөрийн төсөл болно | — |

```text
Миний олсон 3 асуудал: 1. ... 2. ... 3. ...
Тус бүрийг: цаг хэмнэх / мөнгө хэмнэх / зардал бууруулах / орлого нэмэх — алинд нь тусалдгаар үнэл.
Хэдэн хүнд хэрэгтэй вэ? Аль хэдийн шийдсэн апп байгаа юу? Хамгийн сайн 1-ийг 2 өгүүлбэрээр сонго.
```

</details>
