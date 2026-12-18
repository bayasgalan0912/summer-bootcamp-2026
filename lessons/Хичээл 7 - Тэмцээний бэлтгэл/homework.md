# Амралтын гэрийн даалгавар — JavaScript-тэй танилцах

Амралтын дараа **JavaScript** үзнэ. Одооноос жаахан туршаад ир. AI ашиглахгүй — өөрөө бод.

> Дасгал бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Хаана бичих вэ?</b></summary>

<br>

1. Chrome нээ → **F12** → **Console** таб.
2. Кодоо бичээд **Enter**. Хэд хэдэн мөрийг **Shift + Enter**-ээр.
3. Анхааруулга гарвал `allow pasting` гэж бичээд Enter.

```js
console.log("Сайн уу!");
```

`Сайн уу!` гарвал бэлэн.

</details>

---

<details>
<summary><b>1. Нэрээ гаргах</b></summary>

<br>

```js
console.log("Миний нэр ...");
```

`...`-ийн оронд нэрээ бич.

</details>

---

<details>
<summary><b>2. Тооцоолуур</b></summary>

<br>

Доорхыг ажиллуулаад юу гарахыг **эхлээд таа**, дараа нь шалга.

```js
console.log(7 + 5);
console.log(20 - 8);
console.log(6 * 4);
console.log(30 / 5);
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
```

<details>
<summary>Хариу</summary>

`12`, `12`, `24`, `6`, `14`, `20`. Эхлээд `*`, `/` бодогдоно — `( )` дотрохыг түрүүлж.

</details>

</details>

---

<details>
<summary><b>3. Хувьсагч</b></summary>

<br>

Хувьсагч = утга хадгалах хайрцаг.

```js
let nas = 12;
console.log(nas);
console.log(nas + 10);
```

**Даалгавар:** өөрийн насыг `nas`-д хийж, **10 жилийн дараа** хэдэн настай болохыг гарга.

</details>

---

<details>
<summary><b>4. Текст нийлүүлэх</b></summary>

<br>

```js
let ner = "Болд";
console.log("Сайн уу, " + ner + "!");
```

**Даалгавар:** `ner`, `nas` хоёр хувьсагчтай болгоод `Болд 12 настай` гэж гарга.

</details>

---

<details>
<summary><b>5. Дэлгүүр</b></summary>

<br>

Бууз 3500₮. **5 бууз** хэд вэ?

```js
let une = 3500;
let too = 5;
console.log(...);
```

<details>
<summary>Хариу</summary>

`console.log(une * too);` → `17500`

</details>

</details>

---

<details>
<summary><b>6. Хадгаламж</b></summary>

<br>

Долоо хоногт 2000₮ хадгална. **Амралтын 4 долоо хоногт** хэд болох вэ? `hadgalamj`, `doloo_honog` хувьсагчтай бич.

<details>
<summary>Хариу</summary>

```js
let hadgalamj = 2000;
let doloo_honog = 4;
console.log(hadgalamj * doloo_honog);
```

`8000`

</details>

</details>

---

<details>
<summary><b>7. Утга солигдох</b></summary>

<br>

Юу гарахыг **таа**:

```js
let onoo = 10;
onoo = onoo + 5;
onoo = onoo * 2;
console.log(onoo);
```

<details>
<summary>Хариу</summary>

`30`. 10 → 15 → 30.

</details>

</details>

---

<details>
<summary><b>8. Бонус — тоглоомын оноо</b></summary>

<br>

Баатар 100 амьтай. 3 удаа цохиулсан, цохилт бүр 15 хасна. Үлдсэн амийг гарга:

```
Үлдсэн амь: 55
```

<details>
<summary>Сануулга</summary>

`let ami = 100;`, `let tsohilt = 15;` → `ami - tsohilt * 3`-ийг `( )`-д хийгээд тексттэй `+`-ээр нийлүүл. `( )`-гүй бол `NaN` гарна.

</details>

</details>

---

Дууссаныхаа дараа Console-ийнхоо screenshot-ыг авчир.
