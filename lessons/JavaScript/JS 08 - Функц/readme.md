# JS 08 — Функц

> **Агуулга:** Функц зарлах, ажиллуулах, параметр, `return`, анхны утга, local ба global хувьсагч.

> Хэсэг бүр дээр **дарж нээнэ**.

JavaScript функц нь дахин хэрэглэх боломжтой тодорхой үйлдлийг гүйцэтгэхэд зориулагдсан багц кодууд юм.

### Лекц бичлэг: [Lesson 20: JS функц](https://youtu.be/tPp99i5_Kjo) — 19:29

### Бодлого бичлэг: [Lesson 20: Бодлого](https://youtu.be/n7E1EXcYeZ0) — 31:00. Дасгал 1–7-г **бодсоны дараа** үз.

---

## Hands-on

<details>
<summary><b>0. Бэлтгэл</b></summary>

<br>

1. `js-08` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. Кодоо `main.js`-д бич. **Ctrl+S** → браузерт **F5**.
4. Дасгал бүрийг дуусаад кодоо сонгоод **Ctrl+/** (comment) дар. Эс тэгвэл `let x` давхардаж алдаа өгнө.

</details>

<details>
<summary><b>1. Функцийг зарлах, ажиллуулах</b></summary>

<br>

Зарлах (тодорхойлж өгөх):

```js
const greeting = () => {
  console.log('Hello function');
} 
```

Ажиллуулах:

```js
greeting();
// Үр дүнд нь 'Hello function' гэж console-руу хэвлэнэ.
```

Зарлахад юу ч болохгүй, **дуудахад** л ажиллана.

</details>

<details>
<summary><b>2. Гаднаас параметр дамжуулдаг функц</b></summary>

<br>

```js
// Дугуй хаалтан дотор байгаа x, y нь энэ функцийн параметр болно.
const sum = (x,y) =>{   
  return x + y; // return байхгүй бол функц үр дүн буцаахгүй (undefined)
}
// Бичсэн функцаа ашиглахдаа параметруудын оронд утга өгч ашиглана
sum(3,2) 
// Үр дүн: 5
sum(3)
// Үр дүн: NaN буюу 3 + undefined
sum(3,2,5,4)
// Үр дүн: 5 буюу эхний 2 утгийг аваад бусдыг ашиглахгүй
```

- Жишээ нь:

<img src="image.png" width="560" />

<img src="image-1.png" width="560" />

<img src="image-4.png" width="560" />

<img src="image-3.png" width="800" />

</details>

<details>
<summary><b>3. return ба console.log</b></summary>

<br>

| | `console.log` | `return` |
| - | ------------- | -------- |
| Юу хийдэг | Console-д **харуулна** | Утгыг **буцааж өгнө** |
| Хариуг цааш ашиглах | Болохгүй | Болно |

```js
const sum = (x, y) => {
  return x + y;
};

let niit = sum(3, 2) * 10; // 50
```

Функц `return` дээр **дуусна**, дараах мөрүүд ажиллахгүй.

</details>

<details>
<summary><b>4. Анхны утгатай параметр</b></summary>

<br>

<img src="image-2.png" width="900" />

</details>

<details>
<summary><b>5. Local vs Global scope: Хамрах хүрээ</b></summary>

<br>

```js
let globalVariable = 'энэ бол глобал хувьсагч';

const myFunction = () => {
    let localVariable = 'энэ бол локал хувьсагч';
    console.log(localVariable); // Output: энэ бол локал хувьсагч
    console.log(globalVariable); // Output: энэ бол глобал хувьсагч
}
console.log(globalVariable); // Output: энэ бол глобал хувьсагч
console.log(localVariable); // Error: localVariable is not defined
```

</details>

---

## Дасгал ажил

<details>
<summary><b>1. calculate</b></summary>

<br>

Өгөгдсөн илэрхийллийн утгыг олдог "calculate" нэртэй функц бич. A=B\*C-D ( B, C, D утгийг гараас авна)

- Илэрхийллийн бичиглэлийг өөрчлөхгүйгээр зөвхөн B,C,D-н утгыг өөрчлөхөд илэрхийллийн хариу үнэн байхаар хийнэ. Хариугаа console.log ашиглан шалгаарай.

<img src="image-5.png" width="560" />

<img src="image-6.png" width="560" />

</details>

<details>
<summary><b>2. totalTime</b></summary>

<br>

Гараас хоног, цаг өгсөн бол нийт цаг болохыг олдог "totalTime" нэртэй функц бичээрэй.

- day буюу хоног, time буюу цаг өгсөн 2 хувьсагч байх ба нийт хэдэн цаг байгааг тооцон **буцаана** (`return`). console.log ашиглан шалгаарай.

<img src="image-7.png" width="560" />

<img src="image-8.png" width="560" />

</details>

<details>
<summary><b>3. max</b></summary>

<br>

Гараас өгсөн 2 тооны ихийг олж буцаадаг "max" нэртэй функц бич

<img src="image-9.png" width="560" />

<img src="image-10.png" width="560" />

</details>

<details>
<summary><b>4. calculateArea</b></summary>

<br>

Тэгш өнцөгтийн урт өргөнийг авч талбайг нь олдог calculateArea нэртэй функц бич.

<img src="image-13.png" width="560" />

<img src="image-14.png" width="560" />

</details>

<details>
<summary><b>5. checkPoint</b></summary>

<br>

Өгсөн онооны үсгэн үнэлгээг олдог "checkPoint" нэртэй функц бич

- 90 : 'A'
- 80 - 89: 'B'
- 70 - 79: 'C'
- 60 - 69: 'D'
- < 60 : 'F'
      
функц дээрхийн дагуу үсгийг **буцаана** (`return`).

<img src="image-11.png" width="560" />

<img src="image-12.png" width="560" />

</details>

<details>
<summary><b>6. findLargestElement</b></summary>

<br>

Массив авч түүн доторх хамгийн их элементийг олдог findLargestElement нэртэй функц бич.

<img src="image-15.png" width="560" />

<img src="image-16.png" width="560" />

<details>
<summary>Hint</summary>

<br>

`let max = a[0]` гэж эхлээд, давталтаар илүү их тоо таарвал солино. 0-ээс эхэлбэл `[-7, -2, -9]` дээр буруу гарна.

</details>

</details>

<details>
<summary><b>7. reverseArray</b></summary>

<br>

Массив авч элементүүдийг тонгоргож буцаадаг reverseArray нэртэй функц бич.

<img src="image-17.png" width="560" />

<img src="image-18.png" width="560" />

</details>

<details>
<summary><b>8. sortArray (нэмэлт)</b></summary>

<br>

Массив авч өгөгдсөн элементүүдийг багаас их рүү нь эрэмбэлдэг sortArray нэртэй функц бич.

<img src="image-19.png" width="560" />

<img src="image-20.png" width="560" />

<details>
<summary>Hint</summary>

<br>

`.sort()` ашиглахгүй — тоог **текст** шиг эрэмбэлдэг: `[10, 9, 1].sort()` → `[1, 10, 9]`.

| # | Алхам |
| - | ----- |
| 1 | Зэргэлдээ 2 элементийг жиш: `a[j] > a[j + 1]` |
| 2 | Буруу бол байрыг нь соль (JS 01, дасгал 3) |
| 3 | Үүнийг массивын урт шиг олон удаа давт (давталт дотор давталт, JS 05) |

</details>

</details>

---

**Дараагийн хичээл:** [JS 09 — Функцийн бодлого](../JS%2009%20-%20Функцийн%20бодлого)
