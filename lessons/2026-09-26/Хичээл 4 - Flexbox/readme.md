# Хичээл 4 — Flexbox

### Өнөөдөр **Flexbox**-ыг 3 хайрцгаар ойлгож, тоглоомоор дасгалжуулж, бүтэн хуудсыг flex-ээр цэгцэлнэ. HTML, CSS хэсгийн сүүлийн хичээл.

> **Агуулга:** Flexbox — эцэг/хүүхэд хайрцаг, `justify-content`, `align-items`, `flex-direction`, `gap`, `flex-wrap`. 3 хайрцгийн жишээ, "Малаа хашаандаа" тоглоом (14 түвшин), тоглоомын сайтын хуудас, `dream-job.html`-ийг flex-ээр хэсэгт хуваах. Гэрийн даалгавар: YouTube нүүр хуудас.

---

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Kahoot</b> · 10 мин</summary>

<br>

[Kahoot: HTML, CSS, VSCode](https://create.kahoot.it/details/34-emmet-flexbox/a8cfb1fc-ea53-4044-93c3-af4bb77a4687) — [kahoot.it](https://kahoot.it)-д PIN оруулна.

</details>

---

<details>
<summary><b>Видео</b></summary>

<br>
| Видео | Хэзээ үзэх |
| --- | --- |
| [Flexbox layout](https://youtu.be/TFYeIKxjTCc) | 1–4-р алхмын өмнө |
| [Flex хайрцаг байрлуулах дасгал](https://youtu.be/eEBJDTk3xnQ) | 5-р алхмын өмнө |

</details>

---

<details>
<summary><b>1. 3 хайрцаг — flex-ийг ЭЦЭГТ бичнэ</b></summary>

<br>

**[hairtsag.html](hairtsag.html)**-ийг VSCode-д нээ. Нэг **эцэг** хайрцаг (тасархай хүрээ), дотор нь 3 **хүүхэд**.

```html
<div class="parent">
  <!-- эцэг: flex энд -->
  <div class="box">1</div>
  <!-- хүүхэд -->
  <div class="box">2</div>
  <div class="box">3</div>
</div>
```

`.parent { }` дотор мөр нэмээд хадгал → браузерт хар.

| flex-гүй — дээрээс доош                          | `display: flex` — хажуу хажууд                       |
| ------------------------------------------------ | ---------------------------------------------------- |
| <img src="images/00-flex-gui.png" width="300" /> | <img src="images/01-display-flex.png" width="300" /> |

| ✅ Зөв                       | ❌ Буруу                  |
| ---------------------------- | ------------------------- |
| `.parent { display: flex; }` | `.box { display: flex; }` |

</details>

---

<details>
<summary><b>2. → Хэвтээ: justify-content</b></summary>

<br>

`display: flex;`-ийн доор нэмж, утгыг нь сольж үз:

| `center`                                              | `flex-end`                                           |
| ----------------------------------------------------- | ---------------------------------------------------- |
| <img src="images/02-center.png" width="300" />        | <img src="images/03-flex-end.png" width="300" />     |
| **`space-between`**                                   | **`space-around`**                                   |
| <img src="images/04-space-between.png" width="300" /> | <img src="images/05-space-around.png" width="300" /> |

Хоорондоо зай: `gap`

<img src="images/06-gap.png" width="300" />

</details>

---

<details>
<summary><b>3. ↓ Босоо: align-items</b></summary>

<br>

Эцэг хайрцаг **өндөртэй** байх ёстой (`height`) — тэгэхгүй бол доош явах зай алга.

| `align-items: center`                                | `align-items: flex-end`                           |
| ---------------------------------------------------- | ------------------------------------------------- |
| <img src="images/07-align-center.png" width="300" /> | <img src="images/08-align-end.png" width="300" /> |

**Яг голд нь** — хоёуланг нь:

<img src="images/09-yag-gold.png" width="300" />

<details>
<summary>Цээжлэх</summary>

<br>

| Сум          | Хэн удирдах       |
| ------------ | ----------------- |
| **→** хэвтээ | `justify-content` |
| **↓** босоо  | `align-items`     |

</details>

</details>

---

<details>
<summary><b>4. column ба wrap</b></summary>

<br>

`flex-direction: column` → дахиад дээрээс доош, гэхдээ одоо flex удирдана.

| `column`                                       | `column` + `align-items: center`                      |
| ---------------------------------------------- | ----------------------------------------------------- |
| <img src="images/10-column.png" width="300" /> | <img src="images/11-column-center.png" width="300" /> |

**Анхаар:** column үед сум **эргэнэ** — `align-items` хэвтээ, `justify-content` босоо болно.

`flex-wrap: wrap` → багтахгүй бол доод мөр рүү:

<img src="images/12-wrap.png" width="300" />

</details>

---

<details>
<summary><b>5. Дасгал — Малаа хашаандаа оруул 🐑</b></summary>

<br>

**[togloom.html](togloom.html)**-ийг браузерт нээ.

1. Даалгавраа унш.
2. CSS-ээ бич → мал шууд хөдөлнө.
3. Тасархай дугуйнд орвол **Зөв!** → дараагийн түвшин.

14 түвшин. Сүүлийн 2 нь **Босс**.

<details>
<summary>Гацвал</summary>

<br>

- **Сануулга** товч дар
- Улаан бичиг гарвал: үсэг, `:` ба `;` зөв эсэх
- 2–4-р алхмын зургуудыг хар

</details>

</details>

---

<details>
<summary><b>6. Жинхэнэ хуудас — Тоглоомын сайт</b></summary>

<br>

**[tusul.html](tusul.html)**-ийг VSCode-д нээ. HTML бэлэн, flex-ийн мөрүүд дутуу.

| Эхлэл                               | Зорилго                               |
| ----------------------------------- | ------------------------------------- |
| <img src="ehlel.png" width="300" /> | <img src="zorilgo.png" width="300" /> |

CSS дотор `/* ← энд ... мөр */` гэсэн **5** газрыг бөглө:

| #   | Хэсэг     | Хүсэлт                                             |
| --- | --------- | -------------------------------------------------- |
| 1   | `.header` | Лого зүүн, цэс баруун, босоо голдоо                |
| 2   | `.nav`    | Холбоосууд хажуу хажууд, 15px зай                  |
| 3   | `.hero`   | Доош цуваа, бүгд голдоо                            |
| 4   | `.cards`  | Хажуу хажууд, 20px зай, багтахгүй бол доош, голдоо |
| 5   | `.bottom` | Оноо зүүн, товч баруун, босоо голдоо               |

<details>
<summary>Зөвлөгөө</summary>

<br>

- Бүгд `display: flex;`-ээр эхэлнэ.
- №1 ба №5 — тоглоомын **Босс 1**-тэй адилхан.
- Утсан дээр шалга: **F12** → утасны дүрс. Картууд доош бууж байна уу?

</details>

</details>

---

<details>
<summary><b>7. Өөрийн хуудсаа flex-ээр хуваах — dream-job.html</b></summary>

<br>

Хичээл 3-ын гэрийн даалгавар `dream-job.html` бүх зүйл дээрээс доош цувсан. Flex-ээр **хэсгүүдэд хуваая**.

| Өмнө                                          | Дараа                                           |
| --------------------------------------------- | ----------------------------------------------- |
| <img src="dream-job-ehlel.png" width="200" /> | <img src="dream-job-zorilgo.png" width="300" /> |

Бүрэн жишээ: **[dream-job.html](dream-job.html)**

| #   | Хэсэг     | Хуваалт                          | Гол мөр                                 |
| --- | --------- | -------------------------------- | --------------------------------------- |
| 1   | `.header` | Нэр зүүн, цэс баруун             | `justify-content: space-between;`       |
| 2   | `.intro`  | Зураг зүүн, текст баруун         | `display: flex;` `align-items: center;` |
| 3   | `.row`    | Ур чадвар, төлөвлөгөө — 2 багана | хайрцаг бүрт `flex: 1;`                 |
| 4   | `.video`  | Видео зүүн, тайлбар баруун       | `display: flex;` `gap: 20px;`           |

**Санаа:** хажуу хажууд тавих зүйлсээ **нэг div-д хий** → тэр div-д `display: flex`.

```html
<div class="intro">
  <!-- flex энд -->
  <img src="job.jpg" />
  <!-- зүүн -->
  <div class="intro-text">
    <!-- баруун -->
    <h1 id="job">Тоглоом хөгжүүлэгч</h1>
    <p>10 жилийн дараа ...</p>
  </div>
</div>
```

```css
.intro {
  display: flex;
  align-items: center; /* босоо голдоо */
  gap: 20px;
  flex-wrap: wrap; /* утсан дээр доош */
}
.intro-text {
  flex: 1; /* үлдсэн зайг эзэлнэ */
}
```

<details>
<summary>Утсан дээр эвдэрвэл</summary>

<br>

Flex хайрцаг бүрт `flex-wrap: wrap;`, доторх хайрцагт `min-width: 250px;` нэм → багтахгүй бол доош бууна. **F12** → утасны дүрсээр шалга.

</details>

</details>

---

<details>
<summary><b>8. ✨ Бонус</b></summary>

<br>

| Тоглоом                                          | Юу                          |
| ------------------------------------------------ | --------------------------- |
| [Flexbox Froggy](https://flexboxfroggy.com)      | Мэлхийг навчинд — 24 түвшин |
| [Flexbox Defense](http://www.flexboxdefense.com) | Цамхгаа flex-ээр байрлуул   |

</details>

---

<details>
<summary><b>Гэрийн даалгавар — YouTube нүүр хуудас</b></summary>

<br>

**[youtube.html](youtube.html)**-ийг нээ. HTML бэлэн — flex-ээр YouTube шиг болго.

| Эхлэл                                       | Зорилго                                       |
| ------------------------------------------- | --------------------------------------------- |
| <img src="youtube-ehlel.png" width="300" /> | <img src="youtube-zorilgo.png" width="300" /> |

CSS дотор `/* ← энд ... мөр */` гэсэн **9** газрыг бөглө:

| #   | Хэсэг      | Хүсэлт                                           |
| --- | ---------- | ------------------------------------------------ |
| 1   | `.header`  | Лого зүүн, хайлт голд, дүрс баруун, босоо голдоо |
| 2   | `.search`  | input ба товч хажуу хажууд                       |
| 3   | `.icons`   | Хажуу хажууд, 15px зай                           |
| 4   | `.page`    | Зүүн цэс ба видеонууд хажуу хажууд               |
| 5   | `.sidebar` | Дээрээс доош, 20px зай                           |
| 6   | `.chips`   | Хажуу хажууд, 10px зай                           |
| 7   | `.videos`  | Хажуу хажууд, 20px зай, багтахгүй бол доош       |
| 8   | `.thumb`   | Emoji яг голд нь                                 |
| 9   | `.info`    | Дугуй зураг ба текст хажуу хажууд, 10px зай      |

| #   | Юу хийх                                      | ✔️  |
| --- | -------------------------------------------- | --- |
| 1   | `youtube.html`-ийн 9 газрыг бөглө            | ⬜  |
| 2   | Өөрийн дуртай 3 видео нэм (нэр, өнгө, emoji) | ⬜  |
| 3   | Screenshot-оо Discord-д тавь                 | ⬜  |

Дараагийн хичээлд: YouTube-ийг **хоосон файлаас** өөрсдөө бүтээгээд **интернэтэд** гаргана.

</details>
