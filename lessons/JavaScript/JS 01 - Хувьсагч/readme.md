# JS 01 — JavaScript танилцуулга, хувьсагч

> **Агуулга:** `console.log`, Console, `let` / `const`, өгөгдлийн төрөл, `+ - * / %`, утга солих, тонгорогсон тоо.

> Хэсэг бүр дээр **дарж нээнэ**.

### Slide: [lesson13](https://docs.google.com/presentation/d/1wkwgQtmi6w7o-X3EIntAIBVdHE9a91AdeUzOeYMbJtQ/edit?usp=sharing)

### Бичлэг: [JavaScript 01 (Basic)](https://youtu.be/vAsq_VNXoyY) — 0:00–26:00

---

## Hands-on

<details>
<summary><b>0. Бэлтгэл</b></summary>

<br>

1. `js-01` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. Кодоо `main.js`-д бич. **Ctrl+S** → браузерт **F5**.
4. Дасгал бүрийг дуусаад кодоо сонгоод **Ctrl+/** (comment) дар. Эс тэгвэл `let x` давхардаж алдаа өгнө.

</details>

<details>
<summary><b>1. Javascript гэж юу вэ?</b></summary>

<br>

- Энэ нь дэлхий дээрхи хамгийн өргөн хэрэглэгдэж буй програмын хэл. Netflix, Twitter, Paypal, Uber, Yahoo..
- Javascript хөгжүүлэгчийн цалин:

<img src="image.png" width="560" />

- Javascript юу хийдэг вэ?
    - Гар утас апп
    - Веб 
    - Realtime (чат), 
    - Streaming (netflix) 
    - Game

<img src="image-1.png" width="560" />

</details>

<details>
<summary><b>2. filename.js -р төгссөн файл үүсгэнэ. Жишээ нь: main.js</b></summary>

<br>

<img src="image-6.png" width="560" />

- Дотор нь "Hello world" гэсэн текстийг console-руу хэвлэх код бичье. 

<img src="image-4.png" width="560" />

</details>

<details>
<summary><b>3. HTML дээр холбож ажиллуулах</b></summary>

<br>

```html
<script src="main.js"></script>
```

<img src="image-3.png" width="560" />

- HTML файл дээр холболтоо хийгээд HTML -ээ асаах юм бол javascript код-г  давхар ажиллуулна. Console хэсгээс үр дүнг харах боломжтой

</details>

<details>
<summary><b>4. Inspect tool-н console-той ажиллах</b></summary>

<br>

Бичсэн кодоо шалгахын тулд ашиглана.
- Inspect => Console

<img src="image-5.png" width="560" />

</details>

<details>
<summary><b>5. Javascript variables: Хувьсагч зарлах</b></summary>

<br>

- Өөрчилж болдог хувьсагч зарлах

```js
let x = 5;
let name = 'Ану';
```

- Тогтмол буюу утгийг нь өөрчилж болдоггүй хувьсагч

```js
const pi = 3.14;
```

</details>

<details>
<summary><b>6. Javascript data types: Хувьсагчид оноож болох өгөгдлийн төрөл</b></summary>

<br>

- string: Текст => 'This is string'
- number: Тоо => 100
- boolean: Үнэн, худал => true, false
- object: Бүхэл утга => {}
- array: Цуваа => []

</details>

<details>
<summary><b>7. Javascript operators:</b></summary>

<br>

- arithmetic operations: `+`, `-`, `*`, `/`, `%` (хуваахад гарах **үлдэгдэл**: `13 % 10` → `3`)
- `x = x+1`
- `x++`, `x+=3`

</details>

---

## Дасгал ажил

<details>
<summary><b>1. Нэр насаа хэвлэх</b></summary>

<br>

- name, age гэсэн 2 хувьсагч үүсгэж нэр, насаа хадгалаад доорхи байдлаар хэвлэж харуулаарай.

```js
console.log("Намайг " + name+ " гэдэг. Би " + age + " настай.")
```

- Жишээ нь
    - оролт: Mike, 15
    - гаралт: Намайг Mike гэдэг. Би 15 настай.

</details>

<details>
<summary><b>2. Өгөгдлийг төрлөөр нь ялгах</b></summary>

<br>

Дараах өгөгдөлүүдийг төрлөөр нь ялга:

- Дараах байдлаар бичээд таслалын хойно төрлийн нэрийг бичнэ.

```js
console.log("Hello",  )
console.log(true,  )
console.log("Name",  )
console.log(33,  )
console.log("90",  )
console.log(90+"77",  )
console.log( {name:'Anu', age:15},  )
console.log(false,  )
console.log(1655/5,  )
console.log(["javascript", "html", "css"],  )
```

- Жишээ нь
- console.log("World", "string" )

</details>

<details>
<summary><b>3. Хувьсагчийн байрыг солих</b></summary>

<br>

- a='cola', b='water' байгаа бол хувьсагчийн байрыг сольж a -г 'water', b -г 'cola' утгатай болгоно уу.
- Жишээ нь:
    - оролт: x=5, y=6
    - гаралт: x=6, y=5
- x=2, y=6, z=3 байгаа бол тоон утга оноохгүйгээр x=6, y=3, z=2 болго.

</details>

<details>
<summary><b>4. Илэрхийллийн утга: A=B*C-D</b></summary>

<br>

Өгөгдсөн илэрхийллийн утгыг ол. A=B\*C-D ( B, C, D утгийг гараас авна)

- Илэрхийллийн бичиглэлийг өөрчлөхгүйгээр зөвхөн B,C,D-н утгыг өөрчлөхөд илэрхийллийн хариу үнэн байхаар хийнэ. Илэрхийллийн хариугаа дараах байдлаар бичиж шалгана.

```js
console.log(A);
```

- Жишээ нь
    - оролт: B=6, C=3, D=2
    - гаралт: A=16

</details>

<details>
<summary><b>5. Нийт цаг</b></summary>

<br>

Гараас хоног, цаг өгсөн бол нийт цаг болохыг олдог тооны машин хийгээрэй

- day буюу хоног, time буюу цаг өгсөн 2 хувьсагч байх ба нийт хэдэн цаг байгааг тооцон totalTime хувьсагчид хадгалан харуулаарай.

```js
console.log(totalTime);
```

- Жишээ нь
    - оролт: day=2, time=10
    - гаралт: totalTime=58

</details>

<details>
<summary><b>6. Нас боддог тооны машин</b></summary>

<br>

Хэдэн онд хэдэн настай байхаа бодуулдаг нас боддог тооны машин хийгээрэй.

- futureYear буюу насаа харах гэж буй онийг хадгалдаг 1 хувьсагч, bornYear буюу төрсөн оноо хадгалдаг нэг хувьсагч үүсгэн бодно.
- Жишээ нь
    - оролт: futureYear= 2040, bornYear=1999
    - гаралт: 41

</details>

<details>
<summary><b>7. Хэдэн өдөр амьдарсан бэ?</b></summary>

<br>

Төрсөн оноо оруулахад өнөөдрийг хүртэл хэдэн өдөр амьдарснаа тооцдог тооцоолуур хийгээрэй.

- bornYear буюу төрсөн оноо хадгалдаг хувьсагч, bornMonth буюу төрсөн сараа хадгалдаг хувьсагч, bornDay буюу төрсөн өдрөө хадгалдаг хувьсагч үүсгэн бодно.
- Жишээ нь
    - оролт: bornYear=2003, bornMonth=3, bornDay=20
    - гаралт: 8674 (өнөөдөр 2026 оны 12 сарын 29 бол)
- Өнөөдрийн он, сар, өдрийг ч хувьсагчид хадгална. Ойролцоогоор 1 жил = 365 өдөр, 1 сар = 30 өдөр гэж тооц.

</details>

<details>
<summary><b>8*. Тонгорогсон тоо</b></summary>

<br>

Тонгорогсон тоо: Өгөгдсөн 4 оронтой тооны тонгорогсон тоог ол. (parseInt, %-г ашиглана)

- parseInt нь бүхэл тоог авдаг. a = parseInt(6.5) гэвэл a=6 болж ажилдаг.
- % нь хуваахад гарах **үлдэгдлийг** авдаг. b=13%10 гэвэл b=3 болж ажилдаг.
- Жишээ нь
    - оролт: 1234
    - гаралт: 4321

- Tip:
    - бичсэн кодоо хадгалсан эсэхээ шалгаарай.
    - javascript-ээ холбосон эсэхээ шалгаарай

</details>

---

**Дараагийн хичээл:** [JS 02 — if нөхцөл](../JS%2002%20-%20if%20нөхцөл)
