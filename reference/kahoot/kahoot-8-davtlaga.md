# Хичээл 8 — Kahoot (Хичээл 1–7 давтлага, кодын тэмцээний өмнө)

20 асуулт: Хичээл 2, 3–4, 7-ийн Kahoot-оос хамгийн tricky-г сонгосон (Хичээл 7-д Kahoot ороогүй). CSS дүрмийн дараалал, class / id, `:hover`, `border-radius`, Emmet, `video` / `iframe`, холбоос, зургийн зам, Flexbox (аль хайрцагт, `column`, `height`, `wrap`), Netlify. Зөв хариу — ✅.

Зураг, xlsx, cover: `python3 reference/kahoot/template/build.py reference/kahoot/kahoot-8-davtlaga.md`

```cover
Хичээл 8
Kahoot
HTML · CSS · Тэмцээний өмнөх давтлага
.btn:hover { }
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
<summary><b>2. Буруу тэмдэг</b> · 60 сек</summary>

<br>

```html
<style>
  #goal {
    background: yellow;
  }
</style>

<div class="goal">
  <h2>Миний зорилго</h2>
</div>
```

**Хайрцаг ямар болох вэ?**

| # | Хариулт | |
| - | ------- | - |
| 1 | Шар болно | |
| 2 | Хуудас алдаа гарч нээгдэхгүй | |
| 3 | Зөвхөн текст нь шар болно | |
| 4 | Юу ч өөрчлөгдөхгүй | ✅ |

<details><summary>Тайлбар</summary>

`#goal` нь `id="goal"`-ийг хайна. Ийм элемент байхгүй — CSS алдаа өгөхгүй, зүгээр л ажиллахгүй.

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
<summary><b>5. Урт зураг дугуйлах</b> · 60 сек</summary>

<br>

```css
img {
  width: 300px;
  height: 150px;
  border-radius: 50%;
}
```

**Зураг ямар хэлбэртэй болох вэ?**

| # | Хариулт | |
| - | ------- | - |
| 1 | Төгс дугуй | |
| 2 | Өөрчлөгдөхгүй, дөрвөлжин | |
| 3 | Зөвхөн дээд 2 булан мөлгөр | |
| 4 | Зууван (oval) | ✅ |

<details><summary>Тайлбар</summary>

Дугуй болохын тулд өргөн = өндөр байх ёстой. 300 ≠ 150 → зууван.

</details>
</details>

---

<details>
<summary><b>6. Emmet: .</b> · 60 сек</summary>

<br>

```text
div.card   ← Tab
```

**VSCode-д ингэж бичээд Tab дарвал юу гарах вэ?**

| #   | Хариулт                      |     |
| --- | ---------------------------- | --- |
| 1   | div дотор "card" гэсэн текст |     |
| 2   | card гэсэн шинэ таг          |     |
| 3   | class="card"-тэй div         | ✅  |
| 4   | Юу ч гарахгүй                |     |

<details><summary>Тайлбар</summary>

Emmet-д CSS-тэй адил: `.` → `class`.

</details>
</details>

---

<details>
<summary><b>7. controls-гүй видео</b> · 60 сек</summary>

<br>

```html
<video src="my-video.mp4" width="400"></video>
```

**Хуудсан дээр видео юу болох вэ?**

| # | Хариулт | |
| - | ------- | - |
| 1 | Хуудас нээгдэхэд автоматаар тоглоно | |
| 2 | Видео харагдана, гэхдээ тоглуулах товч байхгүй | ✅ |
| 3 | Видео огт харагдахгүй | |
| 4 | Браузер алдаа харуулна | |

<details><summary>Тайлбар</summary>

`controls` бичээгүй — тоглуулах, зогсоох товч гарахгүй. Зөвхөн эхний кадр харагдана.

</details>
</details>

---

<details>
<summary><b>8. YouTube видео</b> · 60 сек</summary>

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
<summary><b>9. .html-гүй холбоос</b> · 60 сек</summary>

<br>

```html
<!-- Хавтсанд: dream-job.html -->

<a href="dream-job">Мөрөөдлийн ажил</a>
```

**Холбоос дээр дарвал юу болох вэ?**

| #   | Хариулт                          |     |
| --- | -------------------------------- | --- |
| 1   | dream-job.html нээгдэнэ          |     |
| 2   | Хуудас олдсонгүй гэсэн алдаа     | ✅  |
| 3   | Google-ээс dream-job хайна       |     |
| 4   | Холбоос хуудсан дээр харагдахгүй |     |

<details><summary>Тайлбар</summary>

Файлын нэр **яг адилхан** байх ёстой — `.html`-ээ ч оруулж.

</details>
</details>

---

<details>
<summary><b>10. Лого гарахгүй</b> · 60 сек</summary>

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
<summary><b>11. flex-ийг доторх хайрцагт бичвэл</b> · 60 сек</summary>

<br>

```html
<style>
  .box {
    display: flex;
  }
</style>

<div class="parent">
  <div class="box">1</div>
  <div class="box">2</div>
  <div class="box">3</div>
</div>
```

**1, 2, 3 хайрцгууд яаж байрлах вэ?**

| #   | Хариулт                   |     |
| --- | ------------------------- | --- |
| 1   | Хажуу хажууд              |     |
| 2   | Бүгд голдоо               |     |
| 3   | Дээрээс доош хэвээр       | ✅  |
| 4   | Нэгнийхээ дээр давхарлана |     |

<details><summary>Тайлбар</summary>

`display: flex`-ийг **хүрээлж буй** хайрцагт (`.parent`) бичнэ — доторх хайрцгуудыг тэр эгнүүлнэ.

</details>
</details>

---

<details>
<summary><b>12. Дэлгэц хуваах: аль хайрцагт flex</b> · 60 сек</summary>

<br>

```html
<div class="page">
  <div class="sidebar">Цэс</div>
  <div class="videos">Видеонууд</div>
</div>
```

**Цэс зүүн талд, видеонууд баруун талд хажуу хажууд байх ёстой. display: flex-ийг хаана бичих вэ?**

| #   | Хариулт                      |     |
| --- | ---------------------------- | --- |
| 1   | .sidebar                     |     |
| 2   | .videos                      |     |
| 3   | .sidebar ба .videos хоёуланд |     |
| 4   | .page                        | ✅  |

<details><summary>Тайлбар</summary>

Хажуу хажууд тавих хоёр хайрцгийг **хүрээлж буй** `.page`-д бичнэ.

</details>
</details>

---

<details>
<summary><b>13. Emmet: #</b> · 60 сек</summary>

<br>

```text
VSCode-д .html файлд бичээд Tab дарна:

#logo
```

**Emmet-ээр юу үүсэх вэ?**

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
<summary><b>14. column үед justify-content</b> · 60 сек</summary>

<br>

```css
.parent {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 300px;
}
```

**Доторх хайрцгууд аль чиглэлд голдох вэ?**

| #   | Хариулт              |     |
| --- | -------------------- | --- |
| 1   | Хэвтээ → голд        |     |
| 2   | Босоо ↓ голд         | ✅  |
| 3   | Хоёр чиглэлд яг голд |     |
| 4   | Огт голдохгүй        |     |

<details><summary>Тайлбар</summary>

`column` үед сум **эргэнэ**: `justify-content` босоо, `align-items` хэвтээ.

</details>
</details>

---

<details>
<summary><b>15. height-гүй align-items</b> · 60 сек</summary>

<br>

```css
.parent {
  display: flex;
  align-items: flex-end;
  /* height бичээгүй */
}
```

**Доторх хайрцгууд хүрээлж буй хайрцгийн доод захад очих уу?**

| #   | Хариулт                          |     |
| --- | -------------------------------- | --- |
| 1   | Тийм, доод захад наалдана        |     |
| 2   | Үгүй, баруун тийш явна           |     |
| 3   | Хайрцгууд алга болно             |     |
| 4   | Харагдах өөрчлөлт бараг гарахгүй | ✅  |

<details><summary>Тайлбар</summary>

Хүрээлж буй хайрцаг доторхтойгоо ижил өндөр — доош явах **зай алга**. `height` өг.

</details>
</details>

---

<details>
<summary><b>16. Зургаас код: онооны самбар</b> · 60 сек</summary>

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
<summary><b>17. Зургаас код: босоо, голд</b> · 60 сек</summary>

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
<summary><b>18. wrap-гүй нарийн дэлгэц</b> · 60 сек</summary>

<br>

```css
.cards {
  display: flex;
  gap: 20px;
  /* flex-wrap бичээгүй */
}
.card {
  min-width: 200px;
}
```

**5 карт, утасны нарийн дэлгэц. Картууд яах вэ?**

| #   | Хариулт                                   |     |
| --- | ----------------------------------------- | --- |
| 1   | Нэг мөрөндөө үлдэж, дэлгэцээс хальж гарна | ✅  |
| 2   | Автоматаар доод мөр рүү бууна             |     |
| 3   | Дээрээс доош нэг багана болно             |     |
| 4   | Сүүлийн картууд алга болно                |     |

<details><summary>Тайлбар</summary>

Доош буулгах бол `flex-wrap: wrap;` заавал бичнэ.

</details>
</details>

---

<details>
<summary><b>19. Зургаас код: баруун доод булан</b> · 60 сек</summary>

<br>

```preview
<style>.parent { display: flex; justify-content: flex-end; align-items: flex-end; }</style>
<div class="parent">
  <div class="box">🐑</div>
</div>
```

**Хонь хашааны баруун доод буланд орсон. Аль код вэ?**

| #   | Хариулт                                             |     |
| --- | --------------------------------------------------- | --- |
| 1   | justify-content: center; align-items: flex-end;     |     |
| 2   | justify-content: flex-end; align-items: center;     |     |
| 3   | justify-content: flex-start; align-items: flex-end; |     |
| 4   | justify-content: flex-end; align-items: flex-end;   | ✅  |

<details><summary>Тайлбар</summary>

→ баруун = `justify-content: flex-end`, ↓ доош = `align-items: flex-end`.

</details>
</details>

---

<details>
<summary><b>20. Засвар сайтад гарахгүй</b> · 60 сек</summary>

<br>

```text
1. my-first-web-ээ Netlify-д гаргасан
2. Компьютер дээрээ index.html-ийн гарчгийг сольсон, Ctrl+S
3. Сайтаа refresh хийсэн — хуучин гарчиг хэвээр
```

**Шинэ гарчгийг сайтад гаргахын тулд яах вэ?**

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
