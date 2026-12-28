# JS 10 — Функц + массив бодлого

> **Агуулга:** Массив авдаг, массив буцаадаг функц. Хамгийн их, тонгоруулах, шүүх, тоолох, палиндром.

### Массив + давталт + `if` + функц. Энэ дөрөв нэгдвэл **ихэнх бодлогыг** бодож чадна.

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>Видео</b> · 13 мин</summary>

<br>

| Видео | Хугацаа | |
| ----- | ------- | - |
| [Lesson 20: Бодлого](https://youtu.be/n7E1EXcYeZ0?t=1080) | 18:00–31:00 | Дасгал 1, 2-ыг бодсоны **дараа** |

Кодыг нь зогсоогоод **өөрөө бичиж** үз.

</details>

---

<details>
<summary><b>0. Бэлтгэл</b> · 3 мин</summary>

<br>

1. `js-10` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [main.js](main.js), [shalga.js](shalga.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. `index.html`-ийг нээ → **F12** → **Console** → `⬜` жагсаалт гарч байна уу?

Код засах бүрт: **Ctrl+S** → **F5**.

</details>

---

<details>
<summary><b>1. Массив буцаадаг функц</b> · 10 мин</summary>

<br>

```js
const ihToonuud = (a, hyzgaar) => {
  let hariu = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] > hyzgaar) {
      hariu.push(a[i]);
    }
  }
  return hariu;
};

ihToonuud([5, 12, 8, 20], 10); // [12, 20]
```

Хоосон массиваас эхэлж, таарсныг `push` хийнэ — JS 05-ын **хуримтлагч** шиг.

</details>

---

<details>
<summary><b>2. Текст бол үсгийн массив шиг</b> · 5 мин</summary>

<br>

```js
let ug = "codely";

ug[0];      // "c"
ug.length;  // 6
```

`for`-оор үсэг бүрээр гүйж болно. Харин `ug[0] = "K"` гэж **өөрчилж болохгүй** — шинэ текст угсарна.

</details>

---

<details>
<summary><b>3. Бодлого бодох 4 алхам</b> · 5 мин</summary>

<br>

| # | Юу хийх |
| - | ------- |
| 1 | Жишээг **гараар** бод. Чи өөрөө яаж олсон бэ? |
| 2 | Алхмаа Монголоор бич |
| 3 | Алхам бүрийг код болго |
| 4 | Онцгой тохиолдлоор шалга: хоосон массив, 1 элемент, хасах тоо |

Гацвал давталт дотор `console.log(i, a[i])` тавиад юу болж байгааг **хар**.

</details>

---

## Дасгал

| Түвшин | Дасгал |
| ------ | ------ |
| Анхан | 1–4 |
| Дунд | 5–8 |
| Ахисан | 9, Бонус |

`shalga.js` автоматаар шалгана (⬜ бичээгүй, ❌ буруу, ✅ зөв) — [JS 07](../JS%2007%20-%20Функц)-той адил.

---

<details>
<summary><b>Дасгал 1 — findLargestElement</b> · Анхан</summary>

<br>

`findLargestElement(a)` → хамгийн их тоо. `Math.max` ашиглахгүй.

| Дуудлага | Хариу |
| -------- | ----- |
| `findLargestElement([3, 5, 1, 12, 7, 8])` | 12 |
| `findLargestElement([-7, -2, -9])` | -2 |

2-р жишээ буруу гарвал: `max`-ыг 0-ээс биш, `a[0]`-ээс эхлүүл.

</details>

---

<details>
<summary><b>Дасгал 2 — reverseArray</b> · Анхан</summary>

<br>

`reverseArray(a)` → тонгорсон **шинэ** массив. `.reverse()` ашиглахгүй.

| Дуудлага | Хариу |
| -------- | ----- |
| `reverseArray([1, 2, 3])` | [3, 2, 1] |

<details>
<summary>Зөвлөгөө</summary>

<br>

Сүүлчийнхээс эхэл: `let i = a.length - 1` → `i >= 0` → `i--`.

</details>

</details>

---

<details>
<summary><b>Дасгал 3 — sum</b> · Анхан</summary>

<br>

`sum(a)` → нийлбэр. Хоосон массив бол 0.

| Дуудлага | Хариу |
| -------- | ----- |
| `sum([1, 2, 3, 4])` | 10 |
| `sum([])` | 0 |

</details>

---

<details>
<summary><b>Дасгал 4 — divisibleBy3</b> · Анхан</summary>

<br>

`divisibleBy3(a)` → 3-т хуваагддаг тоонуудын массив.

| Дуудлага | Хариу |
| -------- | ----- |
| `divisibleBy3([3, 4, 9, 10])` | [3, 9] |
| `divisibleBy3([1, 2])` | [ ] |

</details>

---

<details>
<summary><b>Дасгал 5 — countLetter</b> · Дунд</summary>

<br>

`countLetter(text, useg)` → үсэг хэдэн удаа орсон бэ?

| Дуудлага | Хариу |
| -------- | ----- |
| `countLetter("banana", "a")` | 3 |
| `countLetter("codely", "z")` | 0 |

</details>

---

<details>
<summary><b>Дасгал 6 — reverseText</b> · Дунд</summary>

<br>

`reverseText(text)` → тонгорсон текст.

| Дуудлага | Хариу |
| -------- | ----- |
| `reverseText("codely")` | "yledoc" |

</details>

---

<details>
<summary><b>Дасгал 7 — isPalindrome</b> · Дунд</summary>

<br>

Урдаасаа, ардаасаа **ижил** уншигддаг бол `true`. Тоо ч орж ирж болно — `String(x)` тоог текст болгоно.

| Дуудлага | Хариу |
| -------- | ----- |
| `isPalindrome("level")` | true |
| `isPalindrome(12321)` | true |
| `isPalindrome("codely")` | false |

Дасгал 6-г дуудвал 2 мөр л болно.

</details>

---

<details>
<summary><b>Дасгал 8 — allPalindrome</b> · Дунд</summary>

<br>

`allPalindrome(n)` → 1-ээс `n` хүртэлх палиндром тоонууд.

| Дуудлага | Хариу |
| -------- | ----- |
| `allPalindrome(30)` | [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22] |

</details>

---

<details>
<summary><b>Дасгал 9 — secondLargest</b> · Ахисан</summary>

<br>

`secondLargest(a)` → **хоёр дахь** их тоо. Ижил тоог нэг гэж үз.

| Дуудлага | Хариу |
| -------- | ----- |
| `secondLargest([3, 9, 7])` | 7 |
| `secondLargest([10, 10, 4])` | 4 |
| `secondLargest([-5, -1, -3])` | -3 |

<details>
<summary>Зөвлөгөө</summary>

<br>

2 удаа гүй: эхлээд хамгийн ихийг, дараа нь түүнээс **бага** дундаас хамгийн ихийг.

</details>

</details>

---

<details>
<summary><b>Бонус — mostFrequent</b> · Ахисан</summary>

<br>

`mostFrequent(a)` → хамгийн олон давтагдсан утга.

| Дуудлага | Хариу |
| -------- | ----- |
| `mostFrequent([1, 3, 3, 2, 3])` | 3 |
| `mostFrequent(["а", "б", "б"])` | "б" |

Давталт дотор давталт (JS 06) хэрэгтэй.

</details>

---

**Дараагийн хичээл:** [JS 11 — Жагсаалт апп](../JS%2011%20-%20Жагсаалт%20апп)
