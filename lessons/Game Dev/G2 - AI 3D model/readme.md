# G2 — AI 3D model: Зурагнаас 3D баатар

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

### Gemini-ээр баатрын зураг гаргаж, **Tripo**-оор 3D model (`.glb`) болгоод, G1 тоглоомдоо оруулна.

Өмнөх: [G1](../G1%20-%203D%20браузер%20тоглоом) · Дараах: [G3 — Roblox](../G3%20-%20Roblox%20%2B%20Assistant) · Хэрэгсэл: [Gemini](https://gemini.google.com) · [Tripo](https://www.tripo3d.ai) · [Meshy](https://www.meshy.ai) (нөөц) · [glTF Viewer](https://gltf-viewer.donmccurdy.com)

| #   | Алхам | Хугацаа |
| --- | ----- | ------- |
| 1   | 3D model гэж юу вэ? | 10 мин |
| 2   | Баатрын зураг — Gemini | 20 мин |
| 3   | Зураг → 3D — Tripo | 25 мин |
| 4   | Шалгах, татах | 10 мин |
| 5   | Тоглоомдоо оруулах | 30 мин |
| 6   | Саад, coin-оо ч 3D болгох | 25 мин |

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>1. 3D model гэж юу вэ?</b></summary>

<br>

| Хэсэг | Юу вэ | Жишээ |
| ----- | ----- | ----- |
| **Mesh** | Олон жижиг гурвалжнаас бүтсэн хэлбэр | Бариманы шавар |
| **Texture** | Гадаргуун зураг, өнгө | Будаг |
| **`.glb`** | Mesh + texture нэг файлд | Тоглоомд оруулах файл |

**Low-poly** = цөөн гурвалжинтай → **хурдан** ажиллана. Тоглоомд үүнийг сонгоно.

</details>

---

<details>
<summary><b>2. Баатрын зураг — Gemini</b></summary>

<br>

AI 3D хамгийн сайн гаргадаг зураг: **ганц дүр, урдаас, цагаан дэвсгэр, T-pose**.

1. [Gemini](https://gemini.google.com) (G1-ийн гэрийн даалгаврын зургаа хавсаргаж болно):

```text
Character design for a 3D game: [БААТАР — жишээ: a cute camel wearing a blue Mongolian deel].
Cute chibi cartoon style, simple shapes, bright colours.
Full body from head to feet, facing the camera (front view), arms slightly out to the sides (A-pose).
Plain white background. One character only. No text, no shadow, no props.
```

2. Таалагдсаныг тат → `baatar.png`.

| Шалга (7 дүрэм шиг) | ✔ |
| ------------------- | - |
| Ганц дүр | |
| Бүтэн бие, урдаас | |
| Гар биеэс **салангид** | |
| Цагаан дэвсгэр, сүүдэргүй | |
| Нарийн юм бага (үс, гинж) | |

</details>

---

<details>
<summary><b>3. Зураг → 3D — Tripo</b></summary>

<br>

1. [tripo3d.ai](https://www.tripo3d.ai) → Google-ээр нэвтэр.
2. **Image to 3D** → `baatar.png` upload.
3. Тохиргоо: **Low poly** / бага polycount сонгох боломжтой бол сонго → **Generate**.
4. 1–2 минут хүлээ → 3D-г хулганаар эргүүлж үз.

> Free = сард **200 credit**. Анги нийтээр **1 хүн 1–2 model**. Дахин дахин generate хийхгүй — эхлээд зургаа сайн шалга.

<details>
<summary>Tripo ажиллахгүй / credit дууссан бол</summary>

| Нөөц | Тайлбар |
| ---- | ------- |
| [Meshy](https://www.meshy.ai) → Image to 3D | Сард 100 credit. Download хязгаартай |
| Багшийн нөөц account | Багшаас асуу |
| Хосоороо | 2 хүн 1 баатар — хамт сонго |

</details>

</details>

---

<details>
<summary><b>4. Шалгах, татах</b></summary>

<br>

1. **Download** → формат **GLB** → `baatar.glb`.
2. [glTF Viewer](https://gltf-viewer.donmccurdy.com)-д чирж оруулж шалга.

| Шалга | ✔ |
| ----- | - |
| Өнгө (texture) байна | |
| Хөл, гар тасраагүй | |
| Файл **20 MB-аас бага** | |

</details>

---

<details>
<summary><b>5. Тоглоомдоо оруулах</b></summary>

<br>

1. G1 тоглоомоо AI Studio-д нээ.
2. `baatar.glb`-ээ **хавсаргаад**:

```text
Replace the player with the attached 3D model.
- Save it as public/models/player.glb and load it with GLTFLoader.
- Scale it so it is about the same size as the old player, feet on the road.
- Rotate it so it faces forward (away from the camera).
- Make it bob up and down slightly while running.
- If the model fails to load, fall back to the old player.
Keep all gameplay the same.
```

3. Тогло → баатар чинь гүйж байна! 🎉

| Буруу гарвал | Бич |
| ------------ | --- |
| Хэт том / жижиг | `Make the player model 2 times smaller.` |
| Буруу тийш харсан | `Rotate the player model 180 degrees.` |
| Газрын доор / агаарт | `Put the player model's feet exactly on the road.` |
| Хар өнгөтэй | `The model looks black. Add more light to the scene.` |

</details>

---

<details>
<summary><b>6. Саад, coin-оо ч 3D болгох</b></summary>

<br>

Credit үлдсэн бол — **text to 3D** (зураггүй):

```text
[ЮМ — жишээ: a low-poly cartoon cactus], simple shapes, bright colours, game asset
```

Татсан `.glb`-ээ хавсаргаад:

```text
Use the attached model for the obstacles instead of boxes. Save it as public/models/obstacle.glb.
Scale it to fit one lane. Keep the collision the same size as before.
```

Дараа нь GitHub → **Push** → Vercel автоматаар шинэчлэгдэнэ.

</details>

---

<details>
<summary><b>Гацвал</b></summary>

<br>

| Асуудал | Шийдэл |
| ------- | ------ |
| 3D дээр 2 дүр эсвэл дэвсгэр гарсан | Зураг дээр ганц дүр, цагаан дэвсгэр байх ёстой — зургаа дахин гарга |
| Нүүр муухай | Хэвийн — AI 3D нүүрийг сайн гаргадаггүй. **Chibi**, том нүдтэй стиль сонго |
| Тоглоом удааширсан | `.glb` хэт том. Tripo-д **low poly** / бага polycount сонгоод дахин татах |
| Model ачаалахгүй | Console-ийн алдааг хуулж AI Studio-д: `GLB ачаалахгүй байна: [АЛДАА]` |

</details>

<details>
<summary><b>Гэрийн даалгавар</b></summary>

<br>

1. [Roblox](https://www.roblox.com) account-аа **эцэг эхтэйгээ** нээ (байхгүй бол).
2. Дуртай 1 **Obby** (саадтай зам) тоглоомоо 10 мин тоглоод: ямар саад гоё байсан бэ — 3-ыг бич.

</details>
