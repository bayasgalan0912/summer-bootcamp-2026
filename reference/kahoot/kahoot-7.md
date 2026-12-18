# Хичээл 7 — Kahoot (Хичээл 1–6 давтлага)

12 асуулт: HTML/CSS давтлага, Netlify, хуудсыг зургаас хийх (тэмцээний бэлтгэл). Зөв хариу — ✅.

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
