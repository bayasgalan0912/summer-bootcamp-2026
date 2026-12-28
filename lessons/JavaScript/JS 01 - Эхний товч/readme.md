# JS 01 — Эхний товч

> **Агуулга:** `onclick`, команд (функц) ажиллуулах, `style`, `textContent`, `Math.random`. Ойлгохоосоо өмнө ажиллуулж үзнэ.

### HTML, CSS-ээр хийсэн хуудас чинь зураг шиг хөдөлгөөнгүй. Өнөөдөр **амь оруулна**.

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Бэлтгэл</b> · 3 мин</summary>

<br>

1. `js-01` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [style.css](style.css), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. `index.html`-ийг браузерт нээгээд товчийг дар. Юу ч болохгүй — одоохондоо зөв.

Код засах бүрт: **Ctrl+S** → **F5**.

</details>

---

<details>
<summary><b>1. Товчийг ажиллуул</b> · 5 мин</summary>

<br>

`main.js`-д бич:

```js
const solih = () => {
  document.body.style.background = "tomato";
};
```

**Ctrl+S** → **F5** → товчоо дар.

| Код | Утга |
| --- | ---- |
| `solih` | Командын нэр. Өөрөө зохионо |
| `{ ... }` | Команд ажиллахад хийх зүйл |
| `document.body` | Хуудасны `<body>` |
| `.style.background` | CSS-ийн `background` |

HTML-д `onclick="solih()"` гэж бичсэн тул товч дарахад `solih` ажиллана.

<details>
<summary>Товч ажиллахгүй бол</summary>

<br>

**F12** → **Console** нээ.

| Алдаа | Шалтгаан |
| ----- | -------- |
| `solih is not defined` | Нэрийг өөр бичсэн, эсвэл `main.js`-ээ хадгалаагүй |
| `SyntaxError` | Хашилт `" "` эсвэл хаалт `{ }` дутуу |

</details>

</details>

---

<details>
<summary><b>2. Санамсаргүй өнгө</b> · 5 мин</summary>

<br>

`main.js`-ээ ингэж өөрчил:

```js
const ongo = ["tomato", "gold", "skyblue", "violet", "limegreen"];

const solih = () => {
  const r = Math.floor(Math.random() * ongo.length);
  document.body.style.background = ongo[r];
};
```

Олон удаа дар. Аль өнгө гарахыг **хэн ч** мэдэхгүй.

| Код | Утга |
| --- | ---- |
| `[ ... ]` | Өнгөний жагсаалт |
| `Math.random()` | Шоо хаяна |
| `ongo[r]` | Жагсаалтаас `r`-р өнгийг авна |

Одоо бүгдийг ойлгох шаардлагагүй. JS 02-оос эхлээд нэг нэгээр нь сурна.

</details>

---

<details>
<summary><b>3. Текст, emoji-г өөрчил</b> · 5 мин</summary>

<br>

HTML-д `id` өгсөн зүйлийг JS-ээс олж болно. `solih` дотор, `}`-ийн **өмнө** нэм:

```js
  document.getElementById("garchig").textContent = ongo[r];
```

| Код | Утга |
| --- | ---- |
| `getElementById("garchig")` | `id="garchig"` гэсэн элементийг олно |
| `.textContent` | Доторх текст |

Товч дарахад гарчиг өнгөний нэр болж байна уу?

<img src="images/ur-dun.png" width="560" />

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
<summary><b>Дасгал 1 — Өөрийн өнгө</b> · Анхан</summary>

<br>

`ongo` жагсаалтад **5** өнгө нэм. Өнгөний нэр: [htmlcolorcodes.com/color-names](https://htmlcolorcodes.com/color-names/). `"#e94560"` гэж ч бичиж болно.

</details>

---

<details>
<summary><b>Дасгал 2 — Emoji солих</b> · Анхан</summary>

<br>

`emojinuud` жагсаалт үүсгэж, товч дарах бүрт `id="emoji"` элементийн emoji санамсаргүй солигддог болго.

<details>
<summary>Зөвлөгөө</summary>

<br>

Өнгөтэй яг адилхан: жагсаалт → шинэ санамсаргүй тоо (`r2`) → `getElementById("emoji").textContent`.

</details>

</details>

---

<details>
<summary><b>Дасгал 3 — Томордог emoji</b> · Дунд</summary>

<br>

Товч дарах бүрт emoji **20px**-ээр томорно.

```js
let hemjee = 80; // solih-ын ГАДНА, дээр нь
```

`solih` дотор: `hemjee`-г 20-оор нэмээд, `.style.fontSize = hemjee + "px"`.

Хэт томорвол яах вэ? JS 03-т `if`-ээр зогсоож сурна.

</details>

---

<details>
<summary><b>Дасгал 4 — Хоёр дахь товч</b> · Дунд</summary>

<br>

HTML-д `<button onclick="butsaah()">Буцаах</button>` нэм. Дарахад дэвсгэр `white`, гарчиг `Сайн уу!` болно.

</details>

---

<details>
<summary><b>Бонус — Emoji бороо</b> · Ахисан</summary>

<br>

Энэ кодыг `main.js`-ийн төгсгөлд хуулаад, HTML-д `boroo()` дууддаг товч нэм.

```js
const boroo = () => {
  for (let i = 0; i < 40; i++) {
    const dusal = document.createElement("span");
    dusal.className = "dusal";
    dusal.textContent = "🎉";
    dusal.style.left = Math.random() * 100 + "%";
    dusal.style.animationDelay = Math.random() * 2 + "s";
    document.body.append(dusal);
  }
};
```

Тоо, emoji-г нь өөрчилж тогло. `40`-ийн оронд `300` бол?

</details>

---

**Дараагийн хичээл:** [JS 02 — Хувьсагч, тооцоо](../JS%2002%20-%20Хувьсагч%2C%20тооцоо)
