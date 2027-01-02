# Хичээл 7 — Kahoot (Хичээл 1–7 давтлага, тэмцээний өмнөх шалгалт)

20 асуулт: HTML таг, class / id, `:hover`, Flexbox (`justify-content`, `align-items`, `flex-direction`, `flex-wrap`, `gap`), `iframe`, `<a target>`, зургийн зам, Emmet, VSCode, Netlify, хуудсыг зургаас хийх. Зөв хариу — ✅.

Зураг, xlsx, cover: `python3 reference/kahoot/template/build.py reference/kahoot/kahoot-7.md`

```cover
Хичээл 7
Kahoot
HTML · CSS · Тэмцээний бэлтгэл
.card { display: flex; }
```

---

<details>
<summary><b>1. Хоёр дүрэм зөрвөл</b> · 60 сек</summary>

<br>

```html
<style>
  h1 { color: blue; }
  h1 { color: red; }
</style>

<h1>Сайн уу</h1>
```

**Гарчиг ямар өнгөтэй гарах вэ?**

| #   | Хариулт                      |     |
| --- | ---------------------------- | --- |
| 1   | Цэнхэр                       |     |
| 2   | Улаан                        | ✅  |
| 3   | Хар — хоёр дүрэм зөрөөд ажиллахгүй |     |
| 4   | Нил ягаан — хоёр өнгө холилдоно |     |

<details><summary>Тайлбар</summary>

Ижил зүйлд 2 дүрэм бичвэл **доор** бичсэн нь ялна.

</details>
</details>

---

<details>
<summary><b>2. Бүх div-д хүрээ</b> · 60 сек</summary>

<br>

```html
<style>
  div { border: 2px solid red; }
</style>

<div class="header">Лого</div>
<div class="page">
  <div class="sidebar">Цэс</div>
  <div class="main">Видео</div>
</div>
```

**Хэдэн хайрцаг улаан хүрээтэй болох вэ?**

| #   | Хариулт                  |     |
| --- | ------------------------ | --- |
| 1   | 1 — зөвхөн эхний div     |     |
| 2   | 2 — зөвхөн гаднах div-үүд |     |
| 3   | 4 — бүх div              | ✅  |
| 4   | 0 — class-аар сонгоогүй  |     |

<details><summary>Тайлбар</summary>

`div { }` бүх div-ийг сонгоно — доторх хайрцгуудыг ч. Хуудсаа хуваахдаа ингэж харна, дуусахаар хасна.

</details>
</details>

---

<details>
<summary><b>3. Хоёр class</b> · 60 сек</summary>

<br>

```html
<style>
  .photo { height: 140px; }
  .p1 { background-color: skyblue; }
</style>

<div class="photo p1"></div>
```

**Хайрцаг ямар харагдах вэ?**

| #   | Хариулт                               |     |
| --- | ------------------------------------- | --- |
| 1   | 140px өндөр, цэнхэр                   | ✅  |
| 2   | Зөвхөн 140px өндөр, өнгөгүй           |     |
| 3   | Юу ч ажиллахгүй — class-д зай байж болохгүй |     |
| 4   | Зөвхөн цэнхэр, өндөргүй               |     |

<details><summary>Тайлбар</summary>

Зайгаар тусгаарлавал **2 class**. Хоёулангийнх нь CSS ажиллана.

</details>
</details>

---

<details>
<summary><b>4. Зай тавьсан :hover</b> · 60 сек</summary>

<br>

```html
<style>
  .btn :hover { background-color: orange; }
</style>

<a class="btn" href="#">Холбогдох</a>
```

**Товч дээр хулгана очиход юу болох вэ?**

| #   | Хариулт                    |     |
| --- | -------------------------- | --- |
| 1   | Улбар шар болно            |     |
| 2   | Товч алга болно            |     |
| 3   | Бүх хуудас улбар шар болно |     |
| 4   | Өөрчлөгдөхгүй              | ✅  |

<details><summary>Тайлбар</summary>

`.btn:hover` гэж **зайгүй** бичнэ. Зайтай бол "btn-ийн **доторх** элемент" гэсэн утгатай болно.

</details>
</details>

---

<details>
<summary><b>5. Зургаас код: голд, зайтай</b> · 60 сек</summary>

<br>

```preview
<style>.parent { display: flex; justify-content: center; gap: 40px; }</style>
<div class="parent">
  <div class="box">1</div><div class="box">2</div><div class="box">3</div>
</div>
```

**Хайрцгууд голдоо, хооронд 40px. .parent-д flex-ийн доор аль код вэ?**

| #   | Хариулт                                 |     |
| --- | --------------------------------------- | --- |
| 1   | justify-content: space-between;         |     |
| 2   | align-items: center; gap: 40px;         |     |
| 3   | justify-content: space-around;          |     |
| 4   | justify-content: center; gap: 40px;     | ✅  |

<details><summary>Тайлбар</summary>

`space-between` захууд руу шахна. Голдоо, тогтмол зайтай бол `center` + `gap`.

</details>
</details>

---

<details>
<summary><b>6. Зургаас код: дугуй зураг</b> · 60 сек</summary>

<br>

```preview
<style>
  body { display: flex; justify-content: center; align-items: center; height: 860px; }
  .avatar { width: 300px; height: 300px; border-radius: 50%; background: #4f46e5; color: #fff;
    font-size: 140px; display: flex; justify-content: center; align-items: center; }
</style>
<div class="avatar">Б</div>
```

**Аль CSS ингэж харагдуулах вэ?**

| #   | Хариулт                                            |     |
| --- | -------------------------------------------------- | --- |
| 1   | width: 300px; height: 150px; border-radius: 50%;   |     |
| 2   | width: 300px; height: 300px; border-radius: 10px;  |     |
| 3   | width: 300px; height: 300px; border-radius: 50%;   | ✅  |
| 4   | width: 300px; border-radius: 50%;                  |     |

<details><summary>Тайлбар</summary>

Дугуй = өргөн, өндөр **тэнцүү** + `50%`. Өндөр нь бага бол зууван болно.

</details>
</details>

---

<details>
<summary><b>7. Зургаас код: босоо, голд</b> · 60 сек</summary>

<br>

```preview
<style>.parent { display: flex; flex-direction: column; align-items: center; gap: 20px; }</style>
<div class="parent">
  <div class="box">1</div><div class="box">2</div><div class="box">3</div>
</div>
```

**Хайрцгууд доош дараалж, хэвтээ голд. Аль хослол вэ?**

| #   | Хариулт                                          |     |
| --- | ------------------------------------------------ | --- |
| 1   | flex-direction: column; align-items: center;     | ✅  |
| 2   | flex-direction: column; justify-content: center; |     |
| 3   | justify-content: center; align-items: center;    |     |
| 4   | flex-wrap: wrap; align-items: center;            |     |

<details><summary>Тайлбар</summary>

`column` үед хэвтээ голд оруулдаг нь `align-items`. `justify-content` бол босоо чиглэлд ажиллана.

</details>
</details>

---

<details>
<summary><b>8. Хайлтын нүд</b> · 60 сек</summary>

<br>

```html
<input type="text" placeholder="Хаашаа явах вэ?">
```

**Нүдэнд бичиж эхлэхэд "Хаашаа явах вэ?" текст юу болох вэ?**

| #   | Хариулт                          |     |
| --- | -------------------------------- | --- |
| 1   | Хэвээр үлдэж, ард нь бичигдэнэ   |     |
| 2   | Устгаж байж бичих боломжтой      |     |
| 3   | Алга болно                       | ✅  |
| 4   | Нүдний дээр гарчиг болж гарна    |     |

<details><summary>Тайлбар</summary>

`placeholder` — сануулга. Бичиж эхлэхэд алга болж, арилгахад буцаж гарна.

</details>
</details>

---

<details>
<summary><b>9. img-ийг хаах</b> · 60 сек</summary>

<br>

```html
<img src="cat.jpg" width="200">
```

**Үнэн үү, худал уу: img-ийн араас заавал хаах таг бичнэ.**

| #   | Хариулт |     |
| --- | ------- | --- |
| 1   | Үнэн    |     |
| 2   | Худал   | ✅  |

<details><summary>Тайлбар</summary>

`img` дотроо текстгүй тул хаах таг **хэрэггүй**. `<h1>`, `<p>`, `<div>`, `<a>` хаана.

</details>
</details>

---

<details>
<summary><b>10. Netlify: эхний хуудас</b> · 60 сек</summary>

<br>

```text
my-first-web/
  dream-job.html
  index.html
  my-youtube.html
```

**Сайтын хаягийг нээхэд аль хуудас эхэлж гарах вэ?**

| #   | Хариулт                        |     |
| --- | ------------------------------ | --- |
| 1   | index.html                     | ✅  |
| 2   | dream-job.html — эхэнд байгаа  |     |
| 3   | Хамгийн сүүлд засварласан файл |     |
| 4   | Файлын жагсаалт                |     |

<details><summary>Тайлбар</summary>

Вэб сервер үргэлж `index.html`-ийг нүүр хуудас гэж нээнэ.

</details>
</details>

---

<details>
<summary><b>11. Netlify Drop: юуг чирэх</b> · 60 сек</summary>

<br>

```text
my-first-web/
  index.html
  my-youtube.html
  images/logo.png
```

**Бүх хуудас, зураг зөв гарахын тулд Netlify Drop-д юуг чирэх вэ?**

| #   | Хариулт                          |     |
| --- | -------------------------------- | --- |
| 1   | Зөвхөн index.html                |     |
| 2   | index.html, my-youtube.html хоёр |     |
| 3   | my-first-web хавтсыг бүтнээр     | ✅  |
| 4   | Зөвхөн images хавтас             |     |

<details><summary>Тайлбар</summary>

Ганц файл чирвэл бусад хуудас, зураг олдохгүй. Хавтсаа бүтнээр нь.

</details>
</details>

---

<details>
<summary><b>12. Засвар сайтад гарахгүй</b> · 60 сек</summary>

<br>

```text
1. my-first-web-ээ Netlify-д гаргасан
2. Компьютер дээрээ index.html-ийн гарчгийг сольсон, Ctrl+S
3. Сайтаа refresh хийсэн — хуучин гарчиг хэвээр
```

**Яах ёстой вэ?**

| #   | Хариулт                                      |     |
| --- | -------------------------------------------- | --- |
| 1   | 1 цаг хүлээх — өөрөө шинэчлэгдэнэ            |     |
| 2   | VSCode-оо хааж нээх                          |     |
| 3   | Шинэ Netlify account нээх                    |     |
| 4   | Хавтсаа Netlify-ийн Deploys хэсэгт дахин чирэх | ✅  |

<details><summary>Тайлбар</summary>

Netlify таны компьютерийг хардаггүй. Засвар бүрийн дараа хавтсаа **дахин** чирнэ.

</details>
</details>

---

<details>
<summary><b>13. Зургаас код: онооны самбар</b> · 60 сек</summary>

<br>

```preview
<style>
  body { flex-direction: column; gap: 28px; }
  .row { display: flex; justify-content: space-between; width: 1000px; padding: 24px 40px;
         font: bold 56px Arial; background: #f5f3ff; border: 6px solid #7c3aed; border-radius: 20px; }
</style>
<div class="row"><div>Улаан баг</div><div>120</div></div>
<div class="row"><div>Цэнхэр баг</div><div>95</div></div>
<div class="row"><div>Ногоон баг</div><div>80</div></div>
```

**Багийн нэр зүүн захад, оноо баруун захад. .row-д flex-ийн доор аль нь вэ?**

| #   | Хариулт                         |     |
| --- | ------------------------------- | --- |
| 1   | justify-content: center;        |     |
| 2   | gap: 600px;                     |     |
| 3   | justify-content: space-around;  |     |
| 4   | justify-content: space-between; | ✅  |

<details><summary>Тайлбар</summary>

`space-between` — эхнийх нь зүүн, сүүлийнх нь баруун зах руу. `gap` тогтмол тул нэр урт, богино бол оноо нэг шугамд буухгүй.

</details>
</details>

---

<details>
<summary><b>14. Үнийн өнгө</b> · 60 сек</summary>

<br>

```html
<style>
  #une { color: red; }
</style>

<p class="une">Пицца — 25000₮</p>
```

**Үнэ улаан болох уу?**

| #   | Хариулт                         |     |
| --- | ------------------------------- | --- |
| 1   | Тийм, улаан болно               |     |
| 2   | Үгүй, хар хэвээр                | ✅  |
| 3   | Алдаа гарч хуудас нээгдэхгүй    |     |
| 4   | Зөвхөн ₮ тэмдэг улаан болно     |     |

<details><summary>Тайлбар</summary>

`#` — id, `.` — class. `class="une"` бол CSS-д `.une`.

</details>
</details>

---

<details>
<summary><b>15. YouTube видео</b> · 60 сек</summary>

<br>

```html
A:  <iframe src="https://www.youtube.com/embed/abc123"></iframe>
B:  <video src="https://www.youtube.com/watch?v=abc123"></video>
C:  <img src="https://www.youtube.com/watch?v=abc123">
D:  <a href="https://www.youtube.com/watch?v=abc123">Видео</a>
```

**YouTube видеог хуудас дотроо тоглуулах аль нь вэ?**

| #   | Хариулт |     |
| --- | ------- | --- |
| 1   | A       | ✅  |
| 2   | B       |     |
| 3   | C       |     |
| 4   | D       |     |

<details><summary>Тайлбар</summary>

YouTube-ийг `iframe` (Share → Embed)-ээр. `video` зөвхөн өөрийн видео файлд. `a` нь YouTube руу шилжүүлнэ.

</details>
</details>

---

<details>
<summary><b>16. Шинэ таб</b> · 60 сек</summary>

<br>

```html
<a href="https://youtube.com" target="_blank">Миний суваг</a>
```

**Холбоос дээр дарахад юу болох вэ?**

| #   | Хариулт                                  |     |
| --- | ---------------------------------------- | --- |
| 1   | Миний сайтын оронд YouTube нээгдэнэ      |     |
| 2   | Хуудас дотор жижиг цонхоор гарна         |     |
| 3   | Шинэ таб нээгдэж, миний сайт хэвээр үлдэнэ | ✅  |
| 4   | Юу ч болохгүй — _blank хоосон гэсэн үг   |     |

<details><summary>Тайлбар</summary>

`target="_blank"` — шинэ таб. Байхгүй бол таны сайтын оронд нээгдэнэ.

</details>
</details>

---

<details>
<summary><b>17. Зургаас код: 2 эгнээ</b> · 60 сек</summary>

<br>

```preview
<style>.parent { display: flex; flex-wrap: wrap; gap: 60px 200px; padding: 60px; }</style>
<div class="parent">
  <div class="box">1</div><div class="box">2</div><div class="box">3</div>
  <div class="box">4</div><div class="box">5</div><div class="box">6</div>
</div>
```

**6 зураг багтахгүй тул 2 эгнээнд орлоо. flex, gap-аас гадна юу бичсэн бэ?**

| #   | Хариулт                          |     |
| --- | -------------------------------- | --- |
| 1   | flex-direction: column;          |     |
| 2   | justify-content: space-between;  |     |
| 3   | flex-wrap: wrap;                 | ✅  |
| 4   | align-items: center;             |     |

<details><summary>Тайлбар</summary>

`flex-wrap: wrap` — багтахгүй бол дараагийн мөрөнд. Үгүй бол бүгд нэг мөрөнд шахагдаж жижгэрнэ.

</details>
</details>

---

<details>
<summary><b>18. Emmet: #</b> · 60 сек</summary>

<br>

```text
VSCode-д .html файлд бичээд Tab дарна:

#logo
```

**Юу үүсэх вэ?**

| #   | Хариулт                        |     |
| --- | ------------------------------ | --- |
| 1   | id="logo"-той div              | ✅  |
| 2   | class="logo"-той div           |     |
| 3   | logo нэртэй шинэ таг           |     |
| 4   | Юу ч болохгүй — # ажиллахгүй   |     |

<details><summary>Тайлбар</summary>

`.logo` → class-тай div, `#logo` → id-тай div. CSS-ийн `.` ба `#`-тэй адил.

</details>
</details>

---

<details>
<summary><b>19. Лого гарахгүй</b> · 60 сек</summary>

<br>

```text
my-first-web/
  index.html        img src="logo.png"
  images/
    logo.png
```

**index.html-д лого гарах уу?**

| #   | Хариулт                                   |     |
| --- | ----------------------------------------- | --- |
| 1   | Гарна — файл хавтсанд байгаа              |     |
| 2   | Гарахгүй — src="images/logo.png" байх ёстой | ✅  |
| 3   | Гарахгүй — .png биш .jpg байх ёстой       |     |
| 4   | Зөвхөн Netlify-д гарна                    |     |

<details><summary>Тайлбар</summary>

`src` нь `index.html`-ээс эхэлж хайна. Зураг `images/` дотор бол замыг бүтнээр нь бич.

</details>
</details>

---

<details>
<summary><b>20. Замбараагүй код</b> · 60 сек</summary>

<br>

```html
<div class="card">
<h2>Бат</h2>
        <p>Ангийн дарга</p>
   </div>
```

**Догол мөр замбараагүй боллоо. VSCode-д юугаар цэгцлэх вэ?**

| #   | Хариулт                              |     |
| --- | ------------------------------------ | --- |
| 1   | Ctrl+Enter                           |     |
| 2   | Ctrl+S                               |     |
| 3   | Win+→                                |     |
| 4   | Ctrl+Shift+P → Format Document       | ✅  |

<details><summary>Тайлбар</summary>

Format Document догол мөрийг автоматаар зөв болгоно. Ctrl+S хадгална, Win+→ цонхоо хагаслана.

</details>
</details>
