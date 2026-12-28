# JS 08 — Тоо таах тоглоом

> **Агуулга:** `input`-ээс утга авах, санамсаргүй тоо, оролдлого тоолох, тоглоомыг дахин эхлүүлэх функц.

### Компьютер 1–100 хооронд тоо санана. **7 оролдлогод** багтаж чадах уу?

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Бэлтгэл</b> · 3 мин</summary>

<br>

1. `js-08` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [style.css](style.css), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. `index.html`-ийг нээ. Тоо бичих талбар, "Таах" товч харагдана.

Код засах бүрт: **Ctrl+S** → **F5**.

</details>

---

<details>
<summary><b>1. Тоо санах</b> · 5 мин</summary>

<br>

```js
let nuuts = Math.floor(Math.random() * 100) + 1;
console.log(nuuts); // шалгахад хэрэгтэй, дараа нь устгана
```

| Код | Гарах тоо |
| --- | --------- |
| `Math.random()` | 0 … 0.999 |
| `* 100` | 0 … 99.9 |
| `Math.floor(...)` | 0 … 99 |
| `+ 1` | 1 … 100 |

F5 бүрт Console-д өөр тоо гарч байна уу?

</details>

---

<details>
<summary><b>2. Бичсэн тоог авах</b> · 5 мин</summary>

<br>

```js
const taah = () => {
  const too = Number(document.getElementById("too").value);
  document.getElementById("hint").textContent = "Чи " + too + " гэж бичлээ";
};
```

`input`-д бичсэнийг `.value`-аар авна. Үргэлж **текст** ирдэг тул `Number( )` хэрэгтэй.

</details>

---

<details>
<summary><b>3. Жиших, оролдлого тоолох</b> · 10 мин</summary>

<br>

`uldsen`-ийг `taah`-ын **гадна** үүсгэ. `taah`-аа ингэж өөрчилж, `...`-г бөглө:

```js
let uldsen = 7;

const taah = () => {
  const too = Number(document.getElementById("too").value);
  uldsen = uldsen - 1;

  let hint = "";
  if (too === nuuts) {
    hint = "Баяр хүргэе! Тоо нь " + nuuts;
  } else if (uldsen === 0) {
    hint = "Хожигдлоо. Тоо нь " + nuuts + " байсан";
  } else if (too ... nuuts) {
    hint = "Бага байна. " + uldsen + " оролдлого үлдлээ";
  } else {
    hint = "Их байна. " + uldsen + " оролдлого үлдлээ";
  }

  document.getElementById("hint").textContent = hint;
};
```

<img src="images/ur-dun.png" width="560" />

</details>

---

<details>
<summary><b>4. Дахин эхлүүлэх</b> · 5 мин</summary>

<br>

```js
const shine = () => {
  nuuts = Math.floor(Math.random() * 100) + 1;
  uldsen = 7;
  document.getElementById("hint").textContent = "Шинэ тоо саналаа!";
  document.getElementById("too").value = "";
};
```

1-р алхамд `const` биш `let nuuts` гэж бичсэн нь яагаад хэрэгтэй байсан бэ?

`console.log(nuuts)`-оо устгахаа бүү мартаарай.

</details>

---

## Дасгал

| Түвшин | Дасгал |
| ------ | ------ |
| Анхан | 1 |
| Дунд | 2–3 |
| Ахисан | 4, Бонус |

---

<details>
<summary><b>Дасгал 1 — Өнгө</b> · Анхан</summary>

<br>

Хожвол дэвсгэр ногоон, хожигдвол улаан. Шинэ тоглоом эхлэхэд анхны өнгөндөө буцна.

</details>

---

<details>
<summary><b>Дасгал 2 — Буруу оролт</b> · Дунд</summary>

<br>

Хоосон, 0, 500 гэж бичвэл `1–100 хооронд тоо бич` гэж хариулна. Оролдлого **хасагдахгүй**.

<details>
<summary>Зөвлөгөө</summary>

<br>

`uldsen = uldsen - 1`-ээс **өмнө** шалгаад `return;` бичвэл функц тэнд зогсоно.

</details>

</details>

---

<details>
<summary><b>Дасгал 3 — Халуун, хүйтэн</b> · Дунд</summary>

<br>

Зөрүү 5-аас бага бол `Маш халуун`, 15-аас бага бол `Халуун`, бусад үед `Хүйтэн` гэж нэм.

Зөрүүг `Math.abs(too - nuuts)` олно — хасах тоог нэмэх болгодог.

</details>

---

<details>
<summary><b>Дасгал 4 — Тоглоом дууссан</b> · Ахисан</summary>

<br>

Хожсон, хожигдсоны дараа "Таах" дарахад юу ч болохгүй байх ёстой. `let duussan = false;` ашигла.

</details>

---

<details>
<summary><b>Бонус — Үргэлж хожих арга</b> · Ахисан</summary>

<br>

7 оролдлогод **заавал** таадаг арга бий. Эхний таамаг хэд байх вэ?

Цаасан дээр бодоод, 10 удаа тоглож шалга. Энэ арга алдартай алгоритм — JS 12-т үзнэ.

</details>

---

**Дараагийн хичээл:** [JS 09 — Массив](../JS%2009%20-%20Массив)
