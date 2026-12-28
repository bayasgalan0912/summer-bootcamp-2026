# JS 07 — Функц

> **Агуулга:** Функц зарлах, дуудах, параметр, `return`, анхны утга, хамрах хүрээ. Код автоматаар шалгагдана.

### JS 01-ийн `solih`-ыг санаж байна уу? Энэ нь **функц** байсан. Өнөөдөр өөрийн командуудаа зохионо.

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>Видео</b> · 20 мин</summary>

<br>

| Видео | Хугацаа | |
| ----- | ------- | - |
| [Lesson 20: JS функц](https://youtu.be/tPp99i5_Kjo) | 19:29 |  |
| [Lesson 20: Бодлого](https://youtu.be/n7E1EXcYeZ0) | 0:00–17:30 | Дасгал 2–6-г бодсоны **дараа** |
| [Хичээл 24: Функцтэй ажиллах](https://youtu.be/erj5btotdQY) | 35:42 | нэмэлт |

Кодыг нь зогсоогоод **өөрөө бичиж** үз.

</details>

---

<details>
<summary><b>0. Бэлтгэл</b> · 3 мин</summary>

<br>

1. `js-07` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [main.js](main.js), [shalga.js](shalga.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. `index.html`-ийг нээ → **F12** → **Console** → `⬜` тэмдэгтэй жагсаалт гарч байна уу?

Код засах бүрт: **Ctrl+S** → **F5**.

</details>

---

<details>
<summary><b>1. Зарлах, дуудах</b> · 5 мин</summary>

<br>

Функц = **жор**. Бичихэд юу ч болохгүй, **дуудахад** л ажиллана.

```js
const mend = () => {
  console.log("Сайн уу!");
};

mend(); // Сайн уу!
mend(); // Сайн уу!
```

</details>

---

<details>
<summary><b>2. Параметр — орц</b> · 5 мин</summary>

<br>

```js
const mend = (ner) => {
  console.log("Сайн уу, " + ner + "!");
};

mend("Бат");   // Сайн уу, Бат!
mend("Сараа"); // Сайн уу, Сараа!
```

Нэг жор, өөр орц → өөр хоол.

</details>

---

<details>
<summary><b>3. return — гарц</b> · 10 мин</summary>

<br>

```js
const niilber = (a, b) => {
  return a + b;
};

let x = niilber(3, 2);        // 5
let y = niilber(x, 10) * 2;   // 30
```

| | `console.log` | `return` |
| - | ------------- | -------- |
| Юу хийдэг | Дэлгэцэд **харуулна** | Утгыг **буцааж өгнө** |
| Цааш ашиглаж болох уу | Үгүй | Тийм |

`return`-ий дараах мөр **ажиллахгүй** — функц тэнд дуусна.

<details>
<summary>Хариу <code>undefined</code> гарвал</summary>

<br>

`return` бичихээ мартсан байна.

</details>

</details>

---

<details>
<summary><b>4. Анхны утга, хамрах хүрээ</b> · 5 мин</summary>

<br>

```js
const urjih = (a, b = 2) => {
  let hariu = a * b;
  return hariu;
};

urjih(5);    // 10 — b-г өгөөгүй тул 2
urjih(5, 3); // 15
console.log(hariu); // алдаа: hariu is not defined
```

Функц **дотор** үүсгэсэн хувьсагч гаднаас харагдахгүй.

</details>

---

## Дасгал

| Түвшин | Дасгал |
| ------ | ------ |
| Анхан | 1–4 |
| Дунд | 5–7 |
| Ахисан | 8, Бонус |

Код бүрээ `main.js`-д бич. `shalga.js` автоматаар шалгаж, Console-д хариу гаргана:

| Тэмдэг | Утга |
| ------ | ---- |
| ⬜ | Хараахан бичээгүй |
| ❌ | Хариу буруу. Юу гарсан, юу гарах ёстойг бичнэ |
| ✅ | Зөв |

> **Бүгд ⬜ болвол** `main.js`-д `SyntaxError` байна. Console-ийн улаан мөрийг хар.

---

<details>
<summary><b>Дасгал 1 — mendleh</b> · Анхан</summary>

<br>

`mendleh(ner)` → мэндчилгээг **буцаана** (`return`).

| Дуудлага | Хариу |
| -------- | ----- |
| `mendleh("Бат")` | `"Сайн уу, Бат!"` |

</details>

---

<details>
<summary><b>Дасгал 2 — calculate</b> · Анхан</summary>

<br>

`calculate(B, C, D)` → `B * C - D`

| Дуудлага | Хариу |
| -------- | ----- |
| `calculate(10, 20, 30)` | 170 |

</details>

---

<details>
<summary><b>Дасгал 3 — totalTime</b> · Анхан</summary>

<br>

`totalTime(day, time)` → хоног, цагийг **нийт цаг** болгоно.

| Дуудлага | Хариу |
| -------- | ----- |
| `totalTime(3, 10)` | 82 |

</details>

---

<details>
<summary><b>Дасгал 4 — max</b> · Анхан</summary>

<br>

`max(a, b)` → их тоог буцаана. `Math.max` ашиглахгүй.

| Дуудлага | Хариу |
| -------- | ----- |
| `max(3, 9)` | 9 |
| `max(-5, -2)` | -2 |

</details>

---

<details>
<summary><b>Дасгал 5 — checkPoint</b> · Дунд</summary>

<br>

`checkPoint(onoo)` → үсгэн дүн. 90+ `A`, 80+ `B`, 70+ `C`, 60+ `D`, бусад `F`.

`if` дотроо `return` бичвэл `else` хэрэггүй. Яагаад?

</details>

---

<details>
<summary><b>Дасгал 6 — calculateArea</b> · Дунд</summary>

<br>

`calculateArea(urt, urgun)` → талбай. `urgun`-ийг өгөөгүй бол **квадрат** гэж тооц.

| Дуудлага | Хариу |
| -------- | ----- |
| `calculateArea(5, 3)` | 15 |
| `calculateArea(5)` | 25 |

<details>
<summary>Зөвлөгөө</summary>

<br>

Анхны утга өөр параметр байж болно: `(urt, urgun = urt)`.

</details>

</details>

---

<details>
<summary><b>Дасгал 7 — isPrime</b> · Дунд</summary>

<br>

`isPrime(n)` → анхны тоо бол `true`, үгүй бол `false`. JS 06-ийн дасгал 7-г функц болго.

| Дуудлага | Хариу |
| -------- | ----- |
| `isPrime(17)` | true |
| `isPrime(91)` | false |
| `isPrime(1)` | false |

</details>

---

<details>
<summary><b>Дасгал 8 — primeCount</b> · Ахисан</summary>

<br>

`primeCount(n)` → `n` хүртэл **хэдэн** анхны тоо байна? Дасгал 7-гийн `isPrime`-аа **дотор нь дууд**.

| Дуудлага | Хариу |
| -------- | ----- |
| `primeCount(20)` | 8 |
| `primeCount(100)` | 25 |

Нэг функц нөгөөгөө ашиглана — том програм ингэж бүтдэг.

</details>

---

<details>
<summary><b>Бонус — calculator</b> · Ахисан</summary>

<br>

`calculator(a, b, temdeg)` → `"+"`, `"-"`, `"*"`, `"/"`, `"^"` (зэрэг). Өөр тэмдэг бол `"Буруу тэмдэг"`.

| Дуудлага | Хариу |
| -------- | ----- |
| `calculator(100, 8, "/")` | 12.5 |
| `calculator(2, 10, "^")` | 1024 |

Зэргийг давталтаар бод.

</details>

---

**Дараагийн хичээл:** [JS 08 — Тоо таах тоглоом](../JS%2008%20-%20Тоо%20таах%20тоглоом)
