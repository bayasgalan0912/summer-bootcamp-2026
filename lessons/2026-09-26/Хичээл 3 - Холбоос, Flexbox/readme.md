# Хичээл 3 — Холбоос, Flexbox

### Өнөөдөр хоёр хуудсаа **холбоос**-оор холбож, **Flexbox**-оор цэгцэлнэ.

> **Агуулга:** VSCode-ийн код бөглөлт (Emmet), `<a>` таг, хоёр хуудсаа хооронд нь холбох, Flexbox-оор цэс, хайрцгуудыг байрлуулах, `:hover`.

---

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Kahoot</b> · 10 мин</summary>

<br>

[Kahoot: HTML, CSS, VSCode](https://create.kahoot.it/details/2-html-css-vscode/40c9d2f6-9a4c-4428-8460-8e218d6bad19) — [kahoot.it](https://kahoot.it)-д PIN оруулна.

</details>

---

<details>
<summary><b>1. Код сурвал юу хийж чадах вэ?</b> · 10 мин</summary>

<br>

**Энэ курсээр:** HTML/CSS → JavaScript → AI-аар **өөрийн тоглоом** (Anime Guess, тулааны тоглоом) → Demo Day дээр эцэг эхдээ үзүүлнэ.

**Өсвөр насныхан юу хийсэн бэ?**

| Хэн | Юу хийсэн | Үр дүн |
| --- | --------- | ------ |
| 16 настай хүү | Roblox-д **Grow a Garden** тоглоомыг хэдхэн өдөрт хийсэн (2025) | Нэг зэрэг **21.6 сая** тоглогч — Fortnite-ийн рекордыг давсан ([AP](https://tech.yahoo.com/gaming/articles/millions-flocking-grow-virtual-gardens-160456564.html)) |
| Zach Yadegari | 7 настайдаа код сурсан → 17 настайдаа калори тоолох AI апп **Cal AI** | 15 сая татан авалт, жилд **$30 сая** орлого, 2025-д MyFitnessPal худалдаж авсан ([Fortune](https://fortune.com/2025/09/27/gen-z-founder-treats-college-like-vacation-30-million-app-by-18/)) |
| Roblox бүтээгчид | Тоглоом хийж Roblox-д байршуулдаг | 2025-д бүтээгчиддээ **$1.5 тэрбум** төлсөн ([Statista](https://statista.com/statistics/1376672/roblox-developer-payout)) |

**AI-аар юу хийж байна вэ?**

| Хэн | Юу хийсэн | Үр дүн |
| --- | --------- | ------ |
| Pieter Levels | Тоглоом хийж үзээгүй ч AI-д хэлж **3 цагт** онгоцны тоглоом хийсэн (2025) | 17 хоногт жилд **$1 сая** орох хурдад хүрсэн ([levels.io](https://levels.io/full-multiplayer-python-websockets-game-ai)) |
| AI бүтээлүүд | Видео, зураг, сайт — бүгд AI-аар | [Видео](https://www.instagram.com/p/DZT9BgyN0Ej/) · [1](https://www.instagram.com/p/DgPGamfkgOQ/?img_index=3) · [2](https://www.instagram.com/p/DfmVFX0kg7T/?img_index=5) · [3](https://www.instagram.com/p/DfosPNZkqC0/?img_index=4) · [N1njaCodex](https://www.instagram.com/N1njaCodex/) |

<details>
<summary>Тайлбар</summary>

<br>

- AI код бичдэг болсон ч **юу бичсэнийг ойлгодог** хүн л зөв засаж, том зүйл бүтээнэ. Тиймээс эхлээд HTML/CSS, JS-ийн суурийг хурдан сурна.
- Zach ч, Grow a Garden-ийн бүтээгч ч яг одоо та нар шиг жижиг хуудаснаас эхэлсэн.
- Асуулт: "Чи ямар тоглоом / апп хиймээр байна?" — 2–3 хүнээс асуу.

</details>

</details>

---

<details>
<summary><b>2. Гэрийн даалгавар үзүүлэх</b></summary>

<br>

`dream-job.html` хуудсаа ангийнхандаа үзүүл. `dream-job.html`-ээ `my-first-page.html`-тэй **нэг хавтсанд** хий.

</details>

---

<details>
<summary><b>3. Код бөглөлт — хурдан бичих</b></summary>

<br>

VSCode-д товчилж бичээд **Tab** (эсвэл **Enter**) дар:

| Бичих        | Гарах                                         |
| ------------ | --------------------------------------------- |
| `!`          | HTML суурь код                                |
| `div.card`   | `<div class="card"></div>`                    |
| `h1#name`    | `<h1 id="name"></h1>`                          |
| `p*3`        | 3 ширхэг `<p></p>`                             |
| `a`          | `<a href=""></a>`                              |

CSS дотор: `bg` → `background`, `dis` → `display` — жагсаалтаас сонгоно.

<details>
<summary>Юу ч гарахгүй бол</summary>

<br>

Файлын нэр `.html`-ээр төгссөн эсэхийг шалга. Жагсаалт гарвал **↑ ↓** сумаар сонгоод **Enter**.

</details>

</details>

---

<details>
<summary><b>4. a — холбоос</b></summary>

<br>

`href` — хаашаа очих.

```html
<a href="https://www.youtube.com">YouTube</a>
```

Шинэ цонхонд нээх бол `target="_blank"` нэм:

```html
<a href="https://www.youtube.com" target="_blank">YouTube</a>
```

</details>

---

<details>
<summary><b>5. Хоёр хуудсаа холбох</b></summary>

<br>

Нэг хавтсанд байгаа файл руу зөвхөн **нэрээр** нь холбоно.

`my-first-page.html` дотор:

```html
<a href="dream-job.html">Миний мөрөөдлийн ажил</a>
```

`dream-job.html` дотор — буцах холбоос:

```html
<a href="my-first-page.html">Нүүр хуудас</a>
```

Дарж үз → хуудас хооронд шилжих ёстой.

<details>
<summary>Холбоос ажиллахгүй бол</summary>

<br>

- Хоёр файл **нэг хавтсанд** байгаа эсэх
- Файлын нэр **яг адилхан** эсэх (том жижиг үсэг, `.html`)

</details>

</details>

---

<details>
<summary><b>6. Flexbox — цэс хийх</b></summary>

<br>

Холбоосуудаа нэг хайрцагт хий → `display: flex` → **хажуу хажууд** эгнэнэ.

```html
<div class="nav">
  <a href="my-first-page.html">Нүүр</a>
  <a href="dream-job.html">Мөрөөдлийн ажил</a>
  <a href="https://www.youtube.com" target="_blank">YouTube</a>
</div>
```

```css
.nav {
  display: flex; /* хажуу хажууд */
  justify-content: center; /* голлуулах */
  gap: 20px; /* хоорондын зай */
}
.nav a {
  color: white;
  background: #7c3aed;
  padding: 10px 20px;
  border-radius: 10px;
  text-decoration: none; /* доогуур зураасгүй */
}
```

Энэ цэсийг **хоёр хуудсандаа** хоёуланд нь хуул.

</details>

---

<details>
<summary><b>7. Flexbox — хайрцгууд эгнүүлэх</b></summary>

<br>

Зорилго, факт гэх мэт хайрцгуудаа нэг мөрөнд тавь.

```html
<div class="row">
  <div class="box">
    <h2>Зорилго</h2>
    <p>Вэб сайт хийж сурах</p>
  </div>
  <div class="box">
    <h2>Бүтээх зүйл</h2>
    <p>Өөрийн тоглоом</p>
  </div>
  <div class="box">
    <h2>Сонирхолтой факт</h2>
    <p>Зүүн гараараа бичдэг</p>
  </div>
</div>
```

```css
.row {
  display: flex;
  flex-wrap: wrap; /* багтахгүй бол доош */
  gap: 10px;
}
.box {
  flex: 1; /* ижил өргөн */
  min-width: 150px;
  background: #fef3c7;
  padding: 10px;
  border-radius: 10px;
}
```

<details>
<summary>justify-content утгууд</summary>

<br>

| Утга            | Байрлал         |
| --------------- | --------------- |
| `center`        | Голд            |
| `flex-start`    | Зүүн талд       |
| `flex-end`      | Баруун талд     |
| `space-between` | Хоёр захад тарна |

Сольж туршаарай. Босоо чиглэлд: `flex-direction: column`.

</details>

</details>

---

<details>
<summary><b>8. ✨ Бонус</b></summary>

<br>

Бүрэн жишээ: **[index.html](index.html)**

- Гурав дахь хуудас нэмж цэсэндээ холбо (жишээ нь: `games.html`)
- Утсан дээр хар: Chrome → **F12** → утасны дүрс — хайрцгууд доош бууж байна уу?

</details>

---

<details>
<summary><b>Гэрийн даалгавар</b></summary>

<br>

| #   | Юу хийх                                                    | ✔️  |
| --- | ---------------------------------------------------------- | --- |
| 1   | `dream-job.html`-д мөн **цэс** + **flex хайрцгууд** нэм           | ⬜  |
| 2   | Хоёр хуудас хоорондоо **хоёр тийш** холбогдсон байх          | ⬜  |
| 3   | Хуудсынхаа screenshot-ыг Discord-д тавь                     | ⬜  |

Дараагийн хичээлд: Flexbox-ыг **тоглоомоор** гүнзгийрүүлнэ.

</details>
