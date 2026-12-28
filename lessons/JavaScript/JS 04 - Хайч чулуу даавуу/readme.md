# JS 04 — Хайч, чулуу, даавуу

> **Агуулга:** JS 02 (хувьсагч), JS 03 (`if`, `&&`, `||`)-ыг вэб дээр ашиглана: компьютерийн эсрэг тоглоом, оноо тоолох.

### Хувьсагч, `if` хоёр л хангалттай — **компьютер чамтай тоглоно**.

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Бэлтгэл</b> · 3 мин</summary>

<br>

1. `js-04` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [style.css](style.css), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. `index.html`-ийг нээ. 3 товч харагдана, дарахад юу ч болохгүй.

Код засах бүрт: **Ctrl+S** → **F5**.

</details>

---

<details>
<summary><b>1. Аль товчийг дарсныг мэдэх</b> · 5 мин</summary>

<br>

HTML-д товч бүр өөрийн нэрээ дамжуулдаг: `onclick="togloh('чулуу')"`.

```js
const togloh = (minii) => {
  document.getElementById("minii").textContent = minii;
};
```

`minii` хувьсагчид дарсан товчны нэр орж ирнэ. 3 товчоо дарж шалга.

</details>

---

<details>
<summary><b>2. Компьютер сонгоно</b> · 5 мин</summary>

<br>

`togloh` дотор, `}`-ийн өмнө нэм:

```js
  const r = Math.floor(Math.random() * 3); // 0, 1, 2

  let comp = "хайч";
  if (r === 1) {
    comp = "чулуу";
  } else if (r === 2) {
    comp = "даавуу";
  }

  document.getElementById("comp").textContent = comp;
```

`r === 0` үед яагаад `хайч` болох вэ?

</details>

---

<details>
<summary><b>3. Хэн хожсон бэ?</b> · 10 мин</summary>

<br>

Эхлээд блок схемээ цаасан дээр зур: 1-р ромбо "тэнцүү юү?", 2-р ромбо "би хожсон уу?".

`...`-г бөглө:

```js
  let hariu = "Компьютер хожлоо";

  if (minii === comp) {
    hariu = "Тэнцлээ";
  } else if (
    (minii === "чулуу" && comp === "хайч") ||
    (minii === "хайч" && comp === ...) ||
    (minii === "даавуу" && comp === ...)
  ) {
    hariu = "Чи хожлоо";
  }

  document.getElementById("hariu").textContent = hariu;
```

<img src="images/ur-dun.png" width="560" />

10 удаа тоглож, хариу **үргэлж зөв** эсэхийг шалга.

</details>

---

<details>
<summary><b>4. Оноо</b> · 5 мин</summary>

<br>

Оноогоо `togloh`-ын **гадна** үүсгэ. Дотор нь үүсгэвэл товч дарах бүрт 0 болно.

```js
let onoo = 0;

const togloh = (minii) => {
  ...
```

`hariu = "Чи хожлоо";` мөрийн доор:

```js
    onoo = onoo + 1;
    document.getElementById("onoo").textContent = onoo;
```

</details>

---

## Дасгал

| Түвшин | Дасгал |
| ------ | ------ |
| Анхан | 1 |
| Дунд | 2–3 |
| Ахисан | Бонус |

---

<details>
<summary><b>Дасгал 1 — Өнгөтэй хариу</b> · Анхан</summary>

<br>

Хожвол дэвсгэр ногоон, хожигдвол улаан, тэнцвэл саарал болно. (`document.body.style.background`)

</details>

---

<details>
<summary><b>Дасгал 2 — Компьютерийн оноо</b> · Дунд</summary>

<br>

HTML-д `id="comp-onoo"` нэмж, компьютер хожих бүрт 1 нэм.

<details>
<summary>Зөвлөгөө</summary>

<br>

`else { ... }` нэмэх хэрэгтэй: тэнцээгүй, би хожоогүй бол компьютер хожсон.

</details>

</details>

---

<details>
<summary><b>Дасгал 3 — 5 хүртэл</b> · Дунд</summary>

<br>

Аль нэг нь **5** оноо авбал `alert`-оор ялагчийг зарлаад, хоёр оноог 0 болго.

</details>

---

<details>
<summary><b>Бонус — Дүрэм нэм</b> · Ахисан</summary>

<br>

2 шинэ сонголт нэм (жишээ нь `гал`, `ус`). Одоо 5 сонголт. Хэн хэнийг хождогийг эхлээд **хүснэгтээр** бич, дараа нь код болго.

Сонголт бүр яг 2-ыг хожиж, 2-т хожигдвол шударга тоглоом болно.

</details>

---

**Дараагийн хичээл:** [JS 05 — for давталт](../JS%2005%20-%20for%20давталт)
