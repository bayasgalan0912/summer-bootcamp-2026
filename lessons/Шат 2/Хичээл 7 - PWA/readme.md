# Хичээл 7 — PWA: вэб апп-аа утсандаа суулгах

> **Агуулга:** утасны апп хийх 4 шат, PWA ба Expo-гийн ялгаа; вэбээ PWA болгож утасны нүүрэнд суулгасан. Push мэдэгдэл → [Хичээл 8](../Хичээл%208%20-%20Push%20мэдэгдэл).

75 мин · Хүүхэд + Adult хамт · Өмнөх: [Хичээл 6](../Хичээл%206%20-%20Утасны%20апп) (нэг API — олон апп, Expo Go, EAS Update)

| #   | Хэсэг                                      | Хаана   | Хугацаа |
| --- | ------------------------------------------ | ------- | ------- |
| 0   | Kahoot · Энэ 7 хоногийн AI · Гэр бүл юу гэв? | —       | 10 мин  |
| 1   | Хэрэглэгчид хаана байна вэ?                | —       | 10 мин  |
| 2   | Утасны апп — 4 шат, PWA ба Expo            | —       | 15 мин  |
| 3   | Дасгал 1: Вэбээ PWA болгох                 | Хоёулаа | 30 мин  |
| 4   | Дүгнэлт, гэрийн даалгавар                  | —       | 10 мин  |

> Хэсэг бүр дээр **дарж нээнэ**.
>
> **Хичээлээс өмнө:** Vercel дээр ажилладаг апп. Утас: Android — Chrome, iPhone — Safari.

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
<summary><b>4. Дүгнэлт, гэрийн даалгавар</b> · 10 мин</summary>

<br>

| Ойлголт | Нэг өгүүлбэрээр |
| ------- | --------------- |
| PWA | Вэб сайт + нүүрэнд icon + мэдэгдэл, Store-гүй |
| Service worker | Апп хаалттай ч мэдэгдэл хүлээж авдаг файл |

**Гэрийн даалгавар:**

| # | Даалгавар | Хаана |
| - | --------- | ----- |
| 1 | Гэр бүлийн **3 хүнд** апп-аа суулга → утасных нь нүүрний screenshot | Mobile |
| 2 | Хичээл 6-ын **10 хүний** жагсаалтаа бэлэн байлга — Хичээл 9-д launch хийнэ | — |

</details>
