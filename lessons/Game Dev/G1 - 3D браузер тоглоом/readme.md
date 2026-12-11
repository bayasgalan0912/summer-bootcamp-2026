# G1 — 3D браузер тоглоом: AI Studio + Three.js

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

### AI Studio-д нэг prompt-оор **3D endless runner** хийж, өөрийн санаагаар өөрчлөөд, Vercel-д гаргана.

Дараах: [G2 — AI 3D model](../G2%20-%20AI%203D%20model) · Хэрэгсэл: [AI Studio](https://aistudio.google.com) · [Vercel](https://vercel.com)

| #   | Алхам | Хугацаа |
| --- | ----- | ------- |
| 0   | Kahoot | 10 мин |
| 1   | 2D vs 3D — юу өөр вэ? | 10 мин |
| 2   | Эхний 3D тоглоом — 1 prompt | 20 мин |
| 3   | Өөрийн сэдэв (theme) | 20 мин |
| 4   | Feature нэмэх — 1 удаад 1 | 30 мин |
| 5   | Vercel-д гаргах | 20 мин |

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Kahoot</b></summary>

<br>

Багш Kahoot нээнэ → [kahoot.it](https://kahoot.it)-д PIN оруулна.

</details>

---

<details>
<summary><b>1. 2D vs 3D — юу өөр вэ?</b></summary>

<br>

| | 2D (Street Fighter) | 3D (өнөөдөр) |
| - | ------------------- | ------------ |
| Тэнхлэг | `x` `y` | `x` `y` **`z`** (гүн) |
| Дүр | Зураг (sprite) | **Model** (mesh) |
| Харагдах | Хажуугаас | **Camera**-гаар |
| Нэмэлт | — | **Гэрэл** (light), сүүдэр |

**Three.js** = браузерт 3D зурдаг JavaScript library. Бид кодыг бичихгүй — **AI бичнэ, бид удирдана**.

</details>

---

<details>
<summary><b>2. Эхний 3D тоглоом — 1 prompt</b></summary>

<br>

1. [AI Studio](https://aistudio.google.com) → **Build**.
2. Доорх prompt-ыг хуулж явуул:

```text
Build a 3D endless runner game with Three.js (React + Vite).

GAME
- Player is a simple low-poly character running forward on a 3-lane road.
- Controls: A / D or ← → to switch lanes, Space or W to jump.
- Obstacles (boxes, barriers) appear ahead. Hitting one = game over.
- Coins float above the road. Collecting one = +1 score.
- Speed slowly increases over time.

LOOK
- Bright, colourful, cartoon low-poly style. Soft shadows. Sky gradient.
- Camera behind and slightly above the player.

UI
- Start screen with "PLAY" button.
- Score and coins at the top. Game over screen with score and "PLAY AGAIN".

Keep all code simple and well organised. No external 3D model files yet — build everything from basic shapes.
```

3. Preview → **PLAY** → 3 удаа тогло.

| Шалга | ✔ |
| ----- | - |
| Эгнээ солигдоно | |
| Үсэрнэ | |
| Саадад мөргөхөд Game Over | |
| Coin оноо нэмнэ | |

> Алдаа гарвал **Fix** товч эсвэл: `Тоглоом ажиллахгүй байна: [ЮУ БОЛЖ БАЙГАА]. Зас.`

</details>

---

<details>
<summary><b>3. Өөрийн сэдэв (theme)</b></summary>

<br>

**Нэгийг сонго** эсвэл өөрөө зохио:

| Сэдэв | Тоглогч | Саад | Coin |
| ----- | ------- | ---- | ---- |
| 🏜️ Говь | Тэмээ | Кактус, чулуу | Алт |
| 🚀 Сансар | Пуужин | Солир | Од |
| 🏙️ УБ хот | Сурагч | Машин, нүх | Хуушуур |
| 🌊 Далай | Акул | Завь | Сувд |
| ❄️ Өвөл | Цанач | Мод, цасан хүн | Бээлий |

```text
Change the theme of the game to: [СЭДЭВ — жишээ: Mongolian Gobi desert].
- Player: [ТОГЛОГЧ — жишээ: a cute camel]
- Obstacles: [САД — жишээ: cactus and rocks]
- Collectibles: [COIN — жишээ: gold coins]
- Ground, sky and colours should match the theme.
Keep all gameplay exactly the same.
```

</details>

---

<details>
<summary><b>4. Feature нэмэх — 1 удаад 1</b></summary>

<br>

**Дүрэм:** 1 prompt = **1 feature**. Нэмсэн бүрийнхээ дараа **тоглож шалга**.

| # | Feature | Prompt |
| - | ------- | ------ |
| 1 | High score | `Save the best score in localStorage and show it on the start and game over screens.` |
| 2 | Дуу | `Add simple sound effects with the Web Audio API: coin, jump, crash. Add a mute button.` |
| 3 | Power-up | `Add a rare shield power-up. When collected, the player can survive one hit. Show a glowing bubble around the player.` |
| 4 | Өдөр/шөнө | `Every 30 seconds smoothly switch between day and night (sky colour and light).` |
| 5 | Particle | `When a coin is collected, show a small burst of sparkle particles.` |
| 6 | Утас | `Add touch controls: swipe left/right to change lane, tap to jump.` |

> 6-р feature чухал — эцэг эх **утсаараа** тоглоно.

</details>

---

<details>
<summary><b>5. Vercel-д гаргах</b></summary>

<br>

1. AI Studio → баруун дээд **GitHub** → шинэ repo: `my-3d-runner` → **Push**.
2. [vercel.com](https://vercel.com) → **Add New → Project** → `my-3d-runner` → **Import** → **Deploy**.
3. Линкээ утсаараа нээж шалга.

</details>

---

<details>
<summary><b>Гацвал</b></summary>

<br>

| Асуудал | Шийдэл |
| ------- | ------ |
| Хар / цагаан дэлгэц | `F12` → Console-ийн улаан алдааг хуулж: `Энэ алдааг зас: [АЛДАА]` |
| Хэт удаан (lag) | `Make the game run faster: fewer objects, remove objects behind the camera, lower shadow quality.` |
| Feature нэмэхэд өөр юм эвдэрсэн | `Undo` (AI Studio-д өмнөх хувилбар руу буцах) → prompt-оо жижиглэ |
| Товч ажиллахгүй | Тоглоомын дэлгэц дээр **нэг дар** (focus) → дахин тогло |

</details>

<details>
<summary><b>Гэрийн даалгавар</b></summary>

<br>

1. 1 шинэ feature өөрөө зохиож нэм.
2. G2-т зориулж **баатраа** дэвтэр дээрээ зур — урдаас, бүтэн бие, энгийн хэлбэр.

</details>
