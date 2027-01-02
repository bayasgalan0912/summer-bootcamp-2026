# JS 09 — Функцийн бодлого

> **Агуулга:** Палиндром тоо, нэг функцээс нөгөөг дуудах, тооны машин.

> Хэсэг бүр дээр **дарж нээнэ**.

Дасгал 3–7 нь хялбар. Хүсвэл тэднийг эхэлж хийгээд 1, 2, 8 руу ор.

---

## Hands-on

<details>
<summary><b>0. Бэлтгэл</b></summary>

<br>

1. `js-09` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. Кодоо `main.js`-д бич. **Ctrl+S** → браузерт **F5**.
4. Дасгал бүрийг дуусаад кодоо сонгоод **Ctrl+/** (comment) дар. Эс тэгвэл `let x` давхардаж алдаа өгнө.

</details>

<details>
<summary><b>1. Функц дотроос функц дуудах</b></summary>

<br>

```js
const isEven = (n) => {
  return n % 2 === 0;
};

const evenNumbers = (max) => {
  let hariu = [];
  for (let i = 1; i <= max; i++) {
    if (isEven(i)) {
      hariu.push(i);
    }
  }
  return hariu;
};

console.log(evenNumbers(10)); // [2, 4, 6, 8, 10]
```

Том бодлогыг жижиг функцүүдэд хуваавал амархан болдог. Дасгал 2, 8 яг ийм.

</details>

---

## Дасгал ажил

<details>
<summary><b>1. Палиндром тоо</b></summary>

<br>

- Өгөгдсөн тоог палиндром тоо мөн эсэхийг шалгадаг функц бичээрэй. prompt ашиглан утга авч alert ашиглан харуулж шалгаарай. `const isPalindrome = (number) => {}`

  - (Палиндром тоо гэдэг нь ардаасаа, урдаасаа ижил уншигддаг тоог хэлнэ.)

<img src="image.png" width="560" />

<img src="image-1.png" width="560" />

<details>
<summary>Hint</summary>

<br>

| # | Алхам |
| - | ----- |
| 1 | Тоог текст болго: `String(number)` |
| 2 | Текстийг `split("")`-ээр үсгүүд болго |
| 3 | Тонгоруул — JS 08-ын `reverseArray` |
| 4 | `join("")` хийгээд анхныхтай нь жиш |

</details>

</details>

<details>
<summary><b>2. Өгсөн тоо хүртэлх палиндром тоо</b></summary>

<br>

- Дасгал 1 дээр хэрэгжүүлсэн функцээ ашиглан өгөгдсөн тоо хүртэл бүх палиндром тоог 1 массивт хийн alert ашиглан харуулдаг функц бичээрэй. Утгаа prompt ашиглан авна. `const allPalindrome = () => {}`

<img src="image-2.png" width="560" />

<img src="image-3.png" width="560" />

</details>

<details>
<summary><b>3. 2 тоог нэмэх</b></summary>

<br>

- 2 тоог хооронд нь нэмдэг функц бичээрэй. `const add = (a,n) => {} `
  - Үр дүнгээ console.log ашиглан шалгаарай.
    - Оролт: add(67, 90)
    - Гаралт: 157

</details>

<details>
<summary><b>4. 2 тоог хасах</b></summary>

<br>

- 2 тоог хооронд нь хасдаг функц бичээрэй. `const minus = (a,n) => {} `
  - Үр дүнгээ console.log ашиглан шалгаарай.
    - Оролт: minus(140, 99)
    - Гаралт: 41

</details>

<details>
<summary><b>5. 2 тоог үржих</b></summary>

<br>

- 2 тоог хооронд нь үрждэг функц бичээрэй. `const multiply = (a,n) => {} `
  - Үр дүнгээ console.log ашиглан шалгаарай.
    - Оролт: multiply(11, 12)
    - Гаралт: 132

</details>

<details>
<summary><b>6. 2 тоог хуваах</b></summary>

<br>

- 2 тоог хооронд нь хуваадаг функц бичээрэй. `const divide = (a,n) => {} `
  - Үр дүнгээ console.log ашиглан шалгаарай.
    - Оролт: divide(100, 8)
    - Гаралт: 12.5

</details>

<details>
<summary><b>7. Зэргийг олох</b></summary>

<br>

- a<sup>n</sup> -ийг олдог функц бичээрэй. `const degree = (a,n) => {}`
  - Үр дүнгээ console.log ашиглан шалгаарай.
    - Оролт: degree(2, 10)
    - Гаралт: 1024

<details>
<summary>Hint</summary>

<br>

2<sup>3</sup> = 2 × 2 × 2. `let hariu = 1` гэж эхлээд `n` удаа `a`-аар үржүүл — JS 05-ын факториалтай төстэй.

</details>

</details>

<details>
<summary><b>8. Тооны машин</b></summary>

<br>

- Дээрх 5 функцээ ашиглан тооны машины функц хийгээрэй ингэхдээ 3 удаа prompt ашиглан 1-р тоо, 2-р тоо, тэмдэг аван
  - тэмдэг '+' байвал 2 тоог нэмээд,
  - тэмдэг '-' байвал 2 тоог хасаад,
  - тэмдэг '/' байвал 2 тоог хуваагаад,
  - тэмдэг '\*' байвал 2 тоог үржээд,
  - тэмдэг '^' байвал зэргийг олоод
    үр дүнгээ alert ашиглан харуулна. Эдгээрээс бусад тохиолдолд 'аль нэг утга буруу байна' гэж харуулаад функцийг дахин эхлүүлнэ.

<img src="image-4.png" width="560" />

<img src="image-5.png" width="560" />

<img src="image-6.png" width="560" />

<img src="image-7.png" width="560" />

<details>
<summary>Hint</summary>

<br>

- `prompt` текст өгдөг: `"12" + "4"` → `"124"`. `Number(prompt("..."))` гэж ав.
- Буруу утга орвол функц дотроосоо **өөрийгөө** дахин дуудна: `calculator();`

</details>

</details>
