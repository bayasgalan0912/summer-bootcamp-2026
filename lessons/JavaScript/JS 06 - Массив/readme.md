# JS 06 — Array буюу Массивтай ажиллах

> **Агуулга:** `push`, `pop`, `splice`, `indexOf`, `find`, `slice`, `...` (spread), `split`, `join`.

> Хэсэг бүр дээр **дарж нээнэ**.

### Бичлэг лекц: [Lesson 18: Массивтай ажиллах](https://youtu.be/lT4FGjZuuag) — 20:39

---

## Hands-on

<details>
<summary><b>0. Бэлтгэл</b></summary>

<br>

1. `js-06` хавтас үүсгээд VSCode-д нээ (**Open Folder**).
2. [index.html](index.html), [main.js](main.js)-ийг татаж аваад (**Download raw file**) хавтсандаа хий.
3. Кодоо `main.js`-д бич. **Ctrl+S** → браузерт **F5**.
4. Дасгал бүрийг дуусаад кодоо сонгоод **Ctrl+/** (comment) дар. Эс тэгвэл `let x` давхардаж алдаа өгнө.

</details>

<details>
<summary><b>Массив гэж юу вэ?</b></summary>

<br>

Олон утгыг `[ ]` дотор, таслалаар салгаж **нэг** хувьсагчид хадгална.

```js
let fruits = ["apple", "orange", "kiwi"];
```

| Код | Хариу |
| --- | ----- |
| `fruits[0]` | `"apple"` — индекс **0-ээс** эхэлнэ |
| `fruits[2]` | `"kiwi"` |
| `fruits.length` | `3` — хэдэн элементтэй |

</details>

<details>
<summary><b>1. Массивт шинэ элемент нэмэх</b></summary>

<br>

- array.push(8,9) - массивийн төгсгөлд элемент нэмнэ:
  [1,2,3] => [1,2,3,8,9]
  - Жишээ нь:

```js
let array = [1,2,3];
array.push(8,9); // Хаалтан дотор нэмэх гэж буй элементүүдээ таслалаар тусгаарлан бичнэ.
console.log(array);
// Console дээр: [1,2,3,8,9] гэж харагдах болно.
```

</details>

<details>
<summary><b>2. Массиваас элемент хайх: indexOf, find</b></summary>

<br>

#### indexOf:

- [1,2,3].indexOf(3) - массиваас тухайн утгийг хайж байрлалыг буцаана.
  Үр дүн: 2 буюу элементын индексийг буцаана олдоогүй үед -1 буцаана.
  - Жишээ нь:

```js
let array = [1,2,3];
let index = array.indexOf(3); // Хаалтан дотор хайх гэж буй элементээ бичнэ.
console.log(index)
// Console дээр: 2 буюу 3 гэсэн элементийн индекс харагдах болно.
console.log(array.indexOf(5));
// console.log дотор бас бичиж өгч болно. Энэ тохиолдолд console дээр: 5 гэдэг элементийг хайгаад олдохгүй тул -1 гэж харагдана.
```

#### find:

- `[1,2,3,4,5].find(element => { return element === 4 })`
  Үр дүн: 4 => indexOf дээр тухайн элементийн индексийг гаргаж байсан бол find ашиглан тухайн элементийг харуулна.
- `element => { ... }` бол **функц**. Массивын элемент бүрээр шалгаж, `true` болсон эхнийхийг авна. Функцийг дараагийн хичээлүүдэд үзнэ.
- Жишээ 1:

```js
let array = [1,2,3];
let element = array.find(element=>{ return element==3})
console.log(element)
// Console дээр: 3 буюу 3 гэсэн элементийг харуулах болно.
console.log(array.find(element=>{ return element==3}))
// console.log дотор бас бичиж өгч болно.
```

- Жишээ 2: "lessons" буюу хичээлүүдийн дүнгийн мэдээлэл агуулсан массиваас "Англи хэлний" хичээл хайх:

```js
const lessons = [
{name:'Математик',point: 100},
{name:'Англи хэл',point: 90},
{name:'Монгол хэл',point: 95}
]
const english = lessons.find(element=> element.name ==='Англи хэл')
// object-оос бүтсэн элементийн хувьд object-ийн дотор байгаа зүйлсээр хайж болдог. Элемент олдсон үед элементийг бүхлээр нь харуулна.
console.log(english);
// Console дээр: {name:'Англи хэл',point: 90} гэж элемент бүхлээрээ харагдана.
```

</details>

<details>
<summary><b>3. Массиваас элемент устгах</b></summary>

<br>

#### Бүх элементийг устгах:

- array.length = 0 буюу массивын уртыг 0 болгосноор массивыг хоослоно
- Жишээ нь:

```js
const numbers = [1,2,3,4];
numbers.length = 0
console.log(numbers)
// Console дээр: хоосон array буюу [] гэж харагдах болно.
```

#### Хэсэгчлэн устгах:

- array.splice(startIndex, deleteCount):
  - startIndex - Эхлэх индексийг заана
  - deleteCount - startIndex -с эхлэн хэдэн элемент устгахыг заана
- Жишээ нь:

```js
const numbers = [1,2,3,4];
numbers.splice(1, 2) // 1 индекстэй элементээс эхлэн 2 элемент устгана.
console.log(numbers)
// Console дээр: үлдсэн элементүүд буюу [1,4] гэж харагдана.
```

#### Хамгийн сүүлд байгаа 1 элементийг устгах:

- array.pop() -> Array-н сүүлийн элементийг устгах
  [1,2,3,4] => [1,2,3]
- Жишээ нь:

```js
const numbers = [1,2,3,4];
numbers.pop() // Хамгийн сүүлийн элемент буюу 4 гэсэн элементийг устгана.
console.log(numbers)
// Console дээр: үлдсэн элементүүд буюу [1,2,3] гэж харагдана.
```

</details>

<details>
<summary><b>4. Массив элементүүдийг хуваах</b></summary>

<br>

- slice: Массивын элементүүдээс индексээр нь хэсэгчилэн шинэ массив үүсгэх.
  [1,2,3,4,5,6,7,8].slice(2,5) => [3,4,5] буюу 2 дах индексээс эхлэн индекс 5 дахь индекс хүртэл (5 дах индекс өөрөө орохгүй) элементүүдээр шинэ массив үүсгэнэ.
- Жишээ нь:

```js
let numbers = [1,2,3,4,5,6,7,8]
let minNumbers = numbers.slice(0,4) // 0 индекстэй элементээс эхлээд 4 индекстэй элемент хүртэл хувааж аваад minNumbers гэсэн array-т хадгалж байна. (4 индекстэй элемент өөрөө орохгүй)
console.log(minNumbers) // Хувааж авсан элементүүдээс үүссэн шинэ array буюу [1,2,3,4] гэж харагдана.
console.log(numbers) // Анхны array өөрчлөгдөхгүйгээр [1,2,3,4,5,6,7,8] хэвээрээ байна.
```

</details>

<details>
<summary><b>5. Массивын элементүүдийг нэгтгэх</b></summary>

<br>

- spread operator буюу элементүүдийг тараан байршуулах:
- Жишээ нь:

```js
   const numbers1 = [1,2,3,4]
   const numbers2 = [5,6,7,8]
   const numbers = [...numbers1, ...numbers2] // ... нь numbers1 болон numbers2-ийн элементүүдийг тарааж тавьж байна.
   console.log(numbers) // numbers1, numbers2-ийн элементүүдийн нэгдэл буюу [1,2,3,4,5,6,7,8] гэж харагдана.
   console.log(numbers1) // [1,2,3,4] гэж харагдах ба numbers1 болон numbers2 нь өөрчлөгдөхгүй хэвээрээ байна.
```

</details>

<details>
<summary><b>6. Массив элементүүдийг array → string (join), string → array (split) руу хувиргах</b></summary>

<br>

#### join:

- `[1,2,3].join('-')` - массив дахь бүх элементүүдийг нэгтгэн string үүсгэнэ.
  Үр дүн: 1-2-3

#### split:

- "Hello world".split(' ') - string текст-г салгаж массив болгоно. Энэ тохиолдолд ' ' буюу хоосон зайгаар текстийг салгаж массив болгосон байна.
  Үр дүн: ['Hello','world']

- "Hello world".split(' ').join('-')
  Үр дүн: Hello-world

- Жишээ нь:

```js
let string = "Hello world"
let array = string.split(" ") // string-ийг хоосон зайгаар нь салгаж 2 элементтэй array үүсгэж байна. split(" ") хашилтан дотор хоосон зай авсанаар хоосон зай устаж "Hello", "world" гэсэн 2 элемент үүсч байна.
console.log(array) // ["Hello", "world"] гэж харагдана.
let string2 = array.join("-") // array-н элементүүдээ "-" ээр холбон string үүсгэж байна.
console.log(string2) // "Hello-world" гэж харагдана.
```

</details>

---

## Дасгал ажил

<details>
<summary><b>1. Текстээс массив</b></summary>

<br>

"apple,orange,kiwi" -> ["apple","orange","kiwi"]

- prompt ашиглан жимсний нэрнүүд авч fruits хувьсагчид оноож
- fruits-г split ашиглан array болгон хувиргаж
- console -руу харуулаарай. 

#### Жишээ нь:

<img src="image.png" width="560" />

<img src="image-1.png" width="560" />

</details>

<details>
<summary><b>2. banana нэмэх</b></summary>

<br>

"apple,orange,kiwi" -> ["apple","orange","kiwi","banana"]

- prompt ашиглан жимсний нэрнүүд авч fruits хувьсагчид онооно. String төрөлтэй байгаа
- fruits-г split ашиглан array болгон хувиргаж.
- "banana" -г fruits-руу нэмээд 
- console-руу хэвлэн харуулаарай

#### Жишээ нь:

<img src="image.png" width="560" />

<img src="image-3.png" width="560" />

</details>

<details>
<summary><b>3. Хоосон массив дүүргэх</b></summary>

<br>

[] => [1,2,3]

- "numbers" нэртэй хоосон массив үүсгэ. 
- push аргыг ашиглан массив дээр 1, 2, 3 тоог нэмж
- Үр дүнгээ console.log ашиглан харуулаарай.

<img src="image-2.png" width="560" />

</details>

<details>
<summary><b>4. indexOf('Nomin')</b></summary>

<br>

prompt ашиглан нэрнүүд аваад split ашиглан "name" нэртэй массив үүсгэ. indexOf аргыг ашиглан "Nomin" элементийн индексийг олж alert ашиглан харуулаарай.

#### Жишээ нь:

<img src="image-4.png" width="560" />

<img src="image-5.png" width="560" />

</details>

<details>
<summary><b>5. 40 нас байна уу?</b></summary>

<br>

prompt ашиглан хүний насыг илэрхийлэх тоонууд өгөөд "age" нэртэй массив үүсгэ. "indexOf" аргыг ашиглан массив дотор 40 гэсэн утга массиваас олдоогүй үед "Ийм утга байхгүй", олдсон үед "Ийм утга байна" гэж alert ашиглан дэлгэцэнд харуулаарай.

- Анхаар: `split`-ийн дараа элементүүд **текст** байна. Тиймээс `indexOf(40)` биш, `indexOf("40")`.
- Таслалын ард зай бүү бич: `10, 40` гэвэл элемент нь `" 40"` болно.

#### Жишээ нь:

<img src="image-6.png" width="560" />

<img src="image-7.png" width="560" />

</details>

<details>
<summary><b>6. Сүүлчийн өнгийг устгах</b></summary>

<br>

prompt ашиглан өнгөнүүд аван "colors" нэртэй массив үүсгэ. "pop" аргыг ашиглан массиваас сүүлчийн элементийг устган үр дүнгээ alert ашиглан харуулна уу.

#### Жишээ нь:

<img src="image-8.png" width="560" />

<img src="image-9.png" width="560" />

</details>

<details>
<summary><b>7. Эхний 2 амьтныг устгах</b></summary>

<br>

prompt ашиглан амьтны нэрнүүд аван "animals" нэртэй массив үүсгэ. "splice" аргыг ашиглан массиваас эхний 2 элементийг устган үр дүнгээ alert ашиглан харуулна уу.

#### Жишээ нь:

<img src="image-10.png" width="560" />

<img src="image-11.png" width="560" />

</details>

<details>
<summary><b>8. splice-аар хоослох</b></summary>

<br>

[1,2,3,4] бүхий "numbers" нэртэй массив үүсгэ. Массивыг "splice" ашиглан хоослоод үр дүнгээ console.log ашиглан харуулаарай

#### Жишээ нь:

<img src="image-12.png" width="560" />

</details>

<details>
<summary><b>9. length-ээр хоослох</b></summary>

<br>

[1,2,3,4] бүхий "numbers" нэртэй массив үүсгэ. Массивыг хоослохын тулд массивын уртыг 0 болгож тохируулна уу. Үр дүнгээ console.log ашиглан харуулаарай.

#### Жишээ нь:

<img src="image-12.png" width="560" />

</details>

<details>
<summary><b>10. slice</b></summary>

<br>

"Алим", "гадил", "жүрж", "усан үзэм", "киви" гэсэн элементүүдээр "fruit" нэртэй массив үүсгэ. slice аргыг ашиглан зөвхөн "гадил", "жүрж", "усан үзэм" гэсэн элементүүдийг агуулсан "slicedFruits" нэртэй шинэ массив үүсгэн үр дүнгээ console.log ашиглан харуулаарай.

</details>

<details>
<summary><b>11. spread (...) — тоо нэмэх</b></summary>

<br>

[1, 2, 3] бүхий "numbers" нэртэй массив үүсгэ. "numbers"-ын элементүүдийг 4-ийн тооны хамт агуулсан "newNumbers" нэртэй шинэ массивыг spread operator (...) ашиглан үүсгэн үр дүнгээ console.log ашиглан харуул.

</details>

<details>
<summary><b>12. spread (...) — 2 массив нэгтгэх</b></summary>

<br>

prompt ашиглан дурын утгыг авч "firstArray" болон "secondArray" гэсэн хоёр массив үүсгэ. spread operator (...) ашиглан хоёр массивыг шинэ массив болгон нэгтгэн үр дүнгээ alert ашиглан харуул.

#### Жишээ нь:

<img src="image-13.png" width="560" />

<img src="image-14.png" width="560" />

<img src="image-15.png" width="560" />

</details>

---

**Дараагийн хичээл:** [JS 07 — for ба массив](../JS%2007%20-%20for%20ба%20массив)
