# JS 11 — Жагсаалт апп

> **Агуулга:** JS-ээр HTML элемент **үүсгэх** (`createElement`, `append`), устгах (`remove`), `class` нэмэх (`classList.toggle`).

### Өнөөдөр JS өөрөө **HTML бичнэ**: нэмдэг, хийснийг зурдаг, устгадаг жагсаалт.

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>Видео</b> · 41 мин</summary>

<br>

| Видео | Хугацаа | |
| ----- | ------- | - |
| [JavaScript 04 (DOM 1)](https://youtu.be/4wCuWinVtGI) | 41:18 | Sports жагсаалт |
| [JavaScript 05 (DOM 2)](https://youtu.be/pGhFhM7uq4M) | 55:18 | устгах товч — нэмэлт |

Кодыг нь зогсоогоод **өөрөө бичиж** үз.

</details>

---

<details>
<summary><b>0. Бэлтгэл</b> · 3 мин</summary>

<br>

1. `js-11` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [style.css](style.css), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. `index.html`-ийг нээ. Хоосон жагсаалт, бичих талбар харагдана.

Код засах бүрт: **Ctrl+S** → **F5**.

</details>

---

<details>
<summary><b>1. Элемент үүсгэх</b> · 10 мин</summary>

<br>

```js
const jagsaalt = document.getElementById("jagsaalt");

const nemeh = (text) => {
  const li = document.createElement("li");
  li.textContent = text;
  jagsaalt.append(li);
};

nemeh("Ном унших");
nemeh("JS 11 хийх");
```

| Код | Утга |
| --- | ---- |
| `createElement("li")` | Шинэ `<li>` үүсгэнэ. Хуудсанд хараахан харагдахгүй |
| `jagsaalt.append(li)` | `<ul>` дотор **төгсгөлд** нь тавина |

</details>

---

<details>
<summary><b>2. Массиваас жагсаалт</b> · 5 мин</summary>

<br>

`nemeh("...")` гэсэн 2 мөрөө үүгээр соль:

```js
const ehnii = ["Ном унших", "JS 11 хийх", "Нохойгоо зугаалуулах"];

for (let i = 0; i < ehnii.length; i++) {
  nemeh(ehnii[i]);
}
```

YouTube, Instagram ч ингэж ажилладаг: **массив → давталт → элемент**.

</details>

---

<details>
<summary><b>3. Товчоор нэмэх</b> · 5 мин</summary>

<br>

```js
const tovch = () => {
  const input = document.getElementById("shine");
  if (input.value === "") return;
  nemeh(input.value);
  input.value = "";
};
```

`if ... return` мөрийг авбал юу болох вэ? Туршаад буцаагаад тавь.

</details>

---

<details>
<summary><b>4. Хийсэн, устгах</b> · 10 мин</summary>

<br>

`nemeh` дотор, `jagsaalt.append(li)`-ийн **өмнө**:

```js
  li.onclick = () => {
    li.classList.toggle("hiisen");
  };

  const x = document.createElement("button");
  x.textContent = "✕";
  x.onclick = () => {
    li.remove();
  };
  li.append(x);
```

<img src="images/ur-dun.png" width="560" />

| Код | Утга |
| --- | ---- |
| `li.onclick = () => { ... }` | HTML-ийн `onclick`-ийг JS-ээс бичих нь |
| `classList.toggle("hiisen")` | Класс байвал авна, байхгүй бол нэмнэ. CSS нь `style.css`-д бэлэн |
| `li.remove()` | Элементийг устгана |

</details>

---

## Дасгал

| Түвшин | Дасгал |
| ------ | ------ |
| Анхан | 1–2 |
| Дунд | 3–4 |
| Ахисан | Бонус |

---

<details>
<summary><b>Дасгал 1 — Өөрийн сэдэв</b> · Анхан</summary>

<br>

Гарчиг, өнгө, `ehnii` массивыг сольж өөрийн апп болго: үзэх кино, авах бэлэг, сурах дуу...

</details>

---

<details>
<summary><b>Дасгал 2 — Тоолуур</b> · Анхан</summary>

<br>

`id="too"` дээр **нийт** хэдэн мөр байгааг үргэлж зөв харуул: нэмэхэд ч, устгахад ч.

Мөрийн тоо: `jagsaalt.children.length`

</details>

---

<details>
<summary><b>Дасгал 3 — Enter</b> · Дунд</summary>

<br>

Enter дарахад нэмдэг болго. HTML-ийн `input`-д:

```html
onkeydown="if (event.key === 'Enter') tovch()"
```

Дараа нь: зөвхөн хоосон зай бичвэл нэмэгдэхгүй болго (`input.value.trim()`).

</details>

---

<details>
<summary><b>Дасгал 4 — Юу хийх вэ?</b> · Дунд</summary>

<br>

"Чи сонгоод өг" товч нэм. Дарахад жагсаалтаас **санамсаргүй** нэгийг `alert`-оор хэлнэ. (`jagsaalt.children[r]`)

</details>

---

<details>
<summary><b>Бонус — Санадаг жагсаалт</b> · Ахисан</summary>

<br>

F5 дарахад жагсаалт алга болдог. `localStorage` хөтчийн санах ой:

| Код | Юу хийнэ |
| --- | -------- |
| `localStorage.setItem("ajil", JSON.stringify(massiv))` | Хадгална |
| `JSON.parse(localStorage.getItem("ajil"))` | Уншина. Байхгүй бол `null` |

Нэмэх, устгах бүрт хадгалж, хуудас нээгдэхэд уншдаг болго.

</details>

---

**Дараагийн хичээл:** [JS 12 — Хайлт, эрэмбэлэлт](../JS%2012%20-%20Хайлт%2C%20эрэмбэлэлт)
