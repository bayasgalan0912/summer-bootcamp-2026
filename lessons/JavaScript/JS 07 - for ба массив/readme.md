# JS 07 — for давталтаар массивтай ажиллах

> **Агуулга:** `for` + массив, `a[i]`, `.length`, шүүж цуглуулах, object-той массив (сурагчдын дүн).

> Хэсэг бүр дээр **дарж нээнэ**.

### Өмнөх бичлэг: [Lesson 18: Массивтай ажиллах](https://youtu.be/lT4FGjZuuag) — массивыг сэргээж санах бол

---

## Hands-on

<details>
<summary><b>0. Бэлтгэл</b></summary>

<br>

1. `js-07` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. Кодоо `main.js`-д бич. **Ctrl+S** → браузерт **F5**.
4. Дасгал бүрийг дуусаад кодоо сонгоод **Ctrl+/** (comment) дар. Эс тэгвэл `let x` давхардаж алдаа өгнө.

</details>

<details>
<summary><b>1. Массивын элементүүдэд хандах</b></summary>

<br>

- Массивийн элемент бүрээр нь давтаад тэдгээр дээр ямар нэг өөрчлөлт оруулах боломжийг өгдөг.
- Жишээ нь:

```js
const cars = ["Toyota", "Honda", "Ford", "Chevrolet", "BMW", "Mercedes-Benz"];
for (let i = 0; i < cars.length; i++) { // cars.length гэдэг нь cars хүснэгтийн урт буюу нийт хэдэн элементтэйг тодорхойлох ба энэ давталт cars хүснэгт дуустал ажиллана гэсэн үг.
    cars[i] += "-Car" // Toyota-Car гэх мэтээр харагдуулахын тулд cars хүснэгтийн элемент бүр дээр -Car гэсэн текстийг залгаж байна.
    console.log(cars[i]); // Өөрчлөгдсөн элементүүдээ console-руу хэвлэж байна.
}
```

</details>

<details>
<summary><b>2. Шүүж цуглуулах</b></summary>

<br>

Хоосон массиваас эхэлж, таарсныг `push` хийнэ. Дасгал 2–6 бүгд ийм загвартай.

```js
const numbers = [4, 11, 8, 15];
let hariu = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 10) {
    hariu.push(numbers[i]);
  }
}

console.log(hariu);            // [11, 15]
console.log(hariu.join(","));  // 11,15
console.log(hariu.length);     // 2 — хоосон бол 0
```

</details>

<details>
<summary><b>3. Object-той массив</b></summary>

<br>

```js
const nohoi = [
  { name: "Банхар", age: 3 },
  { name: "Хасар", age: 7 },
];

console.log(nohoi[0].name); // Банхар
console.log(nohoi[1].age);  // 7
```

`nohoi[i]` — нэг нохой, `nohoi[i].name` — түүний нэр.

</details>

---

## Дасгал ажил

<details>
<summary><b>1. Массив давталт</b></summary>

<br>

prompt ашиглан numbers нэртэй хувьсагчид тоон утгууд оруулж, `split(",")`-ээр массив болгоод элементүүдийг тус тусад нь console.log ашиглан хэвлэж харуулаарай.

<img src="image.png" width="560" />

<img src="image-1.png" width="560" />

</details>

<details>
<summary><b>2. 3-т хуваагддаг тоонууд</b></summary>

<br>

prompt ашиглан numbers нэртэй хувьсагчид тоон утгууд авч 3-т хуваагддаг элементүүдийг нэгтгэж alert ашиглан харуулаарай. 3-т хуваагдах ганц ч элемент байхгүй байвал "3-т хуваагддаг элемент алга" гэж харуулна.

- Жишээ1:

<img src="image-2.png" width="560" />

<img src="image-3.png" width="560" />

- Жишээ 2:

<img src="image-4.png" width="560" />

<img src="image-5.png" width="560" />

</details>

<details>
<summary><b>3. 3-т ч, 5-д ч хуваагддаггүй тоонууд</b></summary>

<br>

prompt ашиглан numbers хүснэгт авч 3 эсвэл 5-д хуваагддаг элементүүдээс бусдыг нь 1 alert ашиглан харуулаарай.

<img src="image-6.png" width="560" />

<img src="image-7.png" width="560" />

</details>

<details>
<summary><b>4. Цагаан толгойн байрлал олох</b></summary>

<br>

prompt ашиглан 1 үг авч тухайн үгний үсэгнүүд цагаан толгойн хэддэх үсэгнүүд болохыг alert ашиглан харуулаарай.

<img src="image-8.png" width="560" />

<img src="image-9.png" width="560" />

<details>
<summary>Hint</summary>

<br>

```js
const tsagaanTolgoi = "abcdefghijklmnopqrstuvwxyz";
console.log(tsagaanTolgoi.indexOf("c")); // 2
```

Индекс 0-ээс эхэлдэг тул 1 нэмнэ. Үгийн үсэг бүрийг `ug[i]` гэж авна.

</details>

</details>

<details>
<summary><b>5. Сурагчдын дүн хайгч</b></summary>

<br>

Сурагчдийн дүнг хайгч

Дараах students дата өгөгдсөн байна. prompt ашиглан A,B,C,D,F гэсэн дүнгээс сонгон оруулахад тухайн дүнтэй сурагчдийн нэрийг хамтад нь alert ашиглан харуулаарай.

Дүн: 90+ `A`, 80–89 `B`, 70–79 `C`, 60–69 `D`, 60-аас бага `F`.

```js
const students = [
  { name: "Alice", point: 90 },
  { name: "Bob", point: 55 },
  { name: "Charlie", point: 78 },
  { name: "David", point: 22 },
  { name: "Eve", point: 68 },
  { name: "Frank", point: 36 },
  { name: "Grace", point: 95 },
  { name: "Hannah", point: 89 },
  { name: "Ivy", point: 83 },
  { name: "Jack", point: 41 },
  { name: "Katie", point: 87 },
  { name: "Liam", point: 84 },
  { name: "Mia", point: 79 },
  { name: "Noah", point: 93 },
  { name: "Olivia", point: 86 },
  { name: "Peter", point: 57 },
  { name: "Quinn", point: 94 },
  { name: "Ryan", point: 80 },
  { name: "Sophia", point: 75 },
  { name: "Tyler", point: 46 }
];
```

<img src="image-10.png" width="560" />

<img src="image-11.png" width="560" />

</details>

<details>
<summary><b>6. Хичээлдээ унасан, унаагүй сурагчид</b></summary>

<br>

Хичээлдээ унасан болон унаагүй сурагчид.

Дээрхи бодлогоны өгөгдөл дээр prompt ашиглан "unasan" эсвэл "unaagui" гэсэн утгыг авч хичээлдээ унасан эсвэл унаагүй хүүхдүүдийн нэрийг хамтад нь alert ашиглан харуулаарай. 60-аас бага бол унасан. unasan, unaagui-ээс өөр утга байвал "Мэдээллээ зөв оруулна уу" гэж харуулаарай. Нэрсийн дараалал зургаас өөр байж болно.

<img src="image-12.png" width="560" />

<img src="image-13.png" width="560" />

<img src="image-14.png" width="560" />

<img src="image-15.png" width="560" />

</details>

---

**Дараагийн хичээл:** [JS 08 — Функц](../JS%2008%20-%20Функц)
