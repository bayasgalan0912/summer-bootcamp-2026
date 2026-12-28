# JS 14 — Санах ойн тоглоом, өөрийн тоглоом

> **Агуулга:** Массив холих, карт эргүүлэх, `setTimeout`, `setInterval` (цаг). Дараа нь өөрийн тоглоом.

### Бүх сурсан зүйлээ нэгтгэж **бүтэн тоглоом** хийнэ. Дараа нь өөрийнхөө тоглоомыг зохионо.

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Бэлтгэл</b> · 3 мин</summary>

<br>

1. `js-14` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [style.css](style.css), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. `index.html`-ийг нээ. "Эхлэх" товч харагдана.

Код засах бүрт: **Ctrl+S** → **F5**.

</details>

---

<details>
<summary><b>1. Картаа бэлдэж, холих</b> · 10 мин</summary>

<br>

```js
const zurag = ["🐶", "🐱", "🐭", "🐰", "🦊", "🐻", "🐼", "🐨"];

const holih = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const r = Math.floor(Math.random() * (i + 1));
    const tur = a[i];
    a[i] = a[r];
    a[r] = tur;
  }
  return a;
};
```

Байр солих — JS 02, JS 12-ын `swap`. Console-д `holih([1, 2, 3, 4, 5])` гэж бичиж үз.

</details>

---

<details>
<summary><b>2. Самбар зурах</b> · 10 мин</summary>

<br>

```js
const sambar = document.getElementById("sambar");

const ehleh = () => {
  sambar.innerHTML = "";
  const kartuud = holih([...zurag, ...zurag]);

  for (let i = 0; i < kartuud.length; i++) {
    const kart = document.createElement("button");
    kart.className = "kart";
    kart.onclick = () => ergeh(kart, kartuud[i]);
    sambar.append(kart);
  }
};
```

`[...zurag, ...zurag]` — 8 зургийг 2 удаа → 16 карт. "Эхлэх" дарж 16 карт гарч байгааг шалга. Карт дарахад алдаа гарна — `ergeh`-ийг дараагийн алхамд бичнэ.

</details>

---

<details>
<summary><b>3. Карт эргүүлэх, жиших</b> · 15 мин</summary>

<br>

```js
let ehniiKart = null;
let huleej = false;

const ergeh = (kart, z) => {
  if (huleej || kart.textContent !== "") return;
  kart.textContent = z;

  if (ehniiKart === null) {
    ehniiKart = kart;
    return;
  }

  if (ehniiKart.textContent === z) {
    ehniiKart = null; // таарлаа
    return;
  }

  huleej = true;
  setTimeout(() => {
    kart.textContent = "";
    ehniiKart.textContent = "";
    ehniiKart = null;
    huleej = false;
  }, 700);
};
```

<img src="images/ur-dun.png" width="560" />

| Код | Утга |
| --- | ---- |
| `null` | Юу ч байхгүй |
| `setTimeout(..., 700)` | 700 миллисекундын **дараа** ажиллуулна |
| `huleej` | Хүлээх хооронд өөр карт нээлгэхгүй |

</details>

---

<details>
<summary><b>4. Цаг</b> · 5 мин</summary>

<br>

```js
let sekund = 0;
let tsag = null;

const tsagEhleh = () => {
  clearInterval(tsag);
  sekund = 0;
  document.getElementById("tsag").textContent = sekund;
  tsag = setInterval(() => {
    sekund = sekund + 1;
    document.getElementById("tsag").textContent = sekund;
  }, 1000);
};
```

`ehleh`-ийн төгсгөлд `tsagEhleh();` дууд.

| Код | Утга |
| --- | ---- |
| `setInterval(..., 1000)` | 1 секунд **тутамд** ажиллуулна |
| `clearInterval(tsag)` | Зогсооно |

</details>

---

## Дасгал

| Түвшин | Дасгал |
| ------ | ------ |
| Анхан | 1 |
| Дунд | 2–3 |
| Ахисан | 4 |

---

<details>
<summary><b>Дасгал 1 — Өөрийн зураг</b> · Анхан</summary>

<br>

`zurag`-ийг өөрийн сэдвээр соль: anime, хоол, спорт.

</details>

---

<details>
<summary><b>Дасгал 2 — Хожлоо</b> · Дунд</summary>

<br>

Таарсан хосыг тоол. 8 болбол цагийг зогсоож, `alert`-оор хэдэн секундэд дуусгасныг хэл.

Шинэ тоглоом эхлэхэд тоолуур, `ehniiKart` хоёрыг эхэнд нь буцаахаа бүү мартаарай.

</details>

---

<details>
<summary><b>Дасгал 3 — Нүүдэл</b> · Дунд</summary>

<br>

2 карт нээх бүрт 1 нүүдэл. Дэлгэцэнд харуул.

</details>

---

<details>
<summary><b>Дасгал 4 — Рекорд</b> · Ахисан</summary>

<br>

Хамгийн хурдан хугацааг `localStorage`-д хадгалж, дэлгэцэнд харуул. (JS 11-ийн бонус)

</details>

---

<details>
<summary><b>Эцсийн төсөл — Өөрийн тоглоом</b></summary>

<br>

Нэгийг сонго, эсвэл өөрөө зохио:

| Тоглоом | Гол зүйл | Санаа авах видео |
| ------- | -------- | ---------------- |
| Хурдан дарагч | 10 секундэд хэдэн удаа дарах вэ? `setInterval` | [Fast click game](https://youtu.be/1granYknAmI) |
| X–O | 9 нүд, ээлж, хожсоныг шалгах | [Tic tac game](https://youtu.be/RlZfOMNEPuk) |
| Үг таах | Үсэг дарж нуусан үгийг олно, 5 амь | — |
| Quiz | Асуултын массив, оноо | — |

Видеонууд **React** ашигладаг тул кодыг нь хуулахгүй. Зөвхөн санаа, дүрмийг нь ажигла.

| # | Алхам | ✔️ |
| - | ----- | -- |
| 1 | Дүрмээ 3–5 өгүүлбэрээр бич | ⬜ |
| 2 | Дэлгэцээ цаасан дээр зур | ⬜ |
| 3 | HTML, CSS | ⬜ |
| 4 | JS: хамгийн жижиг ажилладаг хувилбар | ⬜ |
| 5 | Оноо, дахин эхлэх товч | ⬜ |
| 6 | Найз эсвэл гэр бүлийн хүнээр тоглуулж, 1 зүйл сайжруул | ⬜ |

Бэлэн болбол Netlify-д гаргаж, линкээ багшдаа илгээ.

</details>
