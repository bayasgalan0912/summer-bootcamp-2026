# G3 — Roblox Studio + Assistant: Obby бүтээх

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

### Roblox Studio-д **Assistant**-аар ярьж Obby (саадтай зам) хийнэ: лаав, checkpoint, coin, `/generate`-ээр 3D объект.

Өмнөх: [G2](../G2%20-%20AI%203D%20model) · Дараах: [G4 — MCP + Publish](../G4%20-%20Roblox%20MCP%20%2B%20Publish) · Хэрэгсэл: [Roblox Studio](https://create.roblox.com) · [AI on Roblox](https://create.roblox.com/docs/en-us/ai/accelerated-workflows)

| #   | Алхам | Хугацаа |
| --- | ----- | ------- |
| 1   | Studio-той танилцах | 15 мин |
| 2   | Assistant асаах | 10 мин |
| 3   | Зам барих — гараараа | 15 мин |
| 4   | Assistant-аар script | 35 мин |
| 5   | `/generate` — AI 3D объект | 20 мин |
| 6   | G2 баатраа оруулах | 15 мин |
| 7   | Найзаараа тоглуулах | 10 мин |

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>1. Studio-той танилцах</b></summary>

<br>

1. **Roblox Studio** нээ → нэвтэр → **New** → **Baseplate**.

| Үйлдэл | Товч |
| ------ | ---- |
| Камер хөдөлгөх | `W A S D` + **баруун товч** дарж эргүүлэх |
| Объект руу очих | Сонгоод `F` |
| Шилжүүлэх / хэмжээ / эргүүлэх | `Ctrl+2` / `Ctrl+3` / `Ctrl+4` |
| Хуулах | `Ctrl+D` |
| Тоглож үзэх | `F5` · Зогсоох `Shift+F5` |

| Цонх | Юу вэ |
| ---- | ----- |
| **Explorer** | Тоглоомд байгаа бүх юм (мод шиг) |
| **Properties** | Сонгосон юмны өнгө, хэмжээ, тохиргоо |
| **Output** | Алдаа, мэдээлэл |

> **Part**-ийг заавал **Anchored** ✔ — эс бөгөөс доош унана.

</details>

---

<details>
<summary><b>2. Assistant асаах</b></summary>

<br>

1. Дээд цэс → **Assistant** товч (эсвэл **Window → Assistant**).
2. **File → Beta Features** → **Assistant Mesh Generation** ✔ (байвал) → Studio-г дахин нээ.
3. Assistant-д туршиж бич:

```text
Hello! Explain in one short sentence what you can do in Roblox Studio.
```

| Assistant чадна | |
| --------------- | - |
| Script (Luau код) бичих, ажиллуулах | ✔ |
| Объект үүсгэх, засах | ✔ |
| `/generate` — 3D mesh | ✔ |
| Playtest хийж алдаа олох | ✔ |

</details>

---

<details>
<summary><b>3. Зам барих — гараараа</b></summary>

<br>

AI бүгдийг хийхгүй — **дизайнер нь чи**.

1. **Part** нэмж 5–6 тавцан (platform) хийж, хооронд нь зай тавь.
2. Өнгө: Properties → **Color**. **Anchored** ✔.
3. `F5` → үсэрч явж үз. Хэт хэцүү/амархан бол зай тааруул.

| Дүрэм | |
| ----- | - |
| Эхэнд **амархан**, сүүлд **хэцүү** | |
| Тавцан хоорондын зай ≤ 10 stud | |

</details>

---

<details>
<summary><b>4. Assistant-аар script</b></summary>

<br>

**Дүрэм:** 1 prompt = 1 зүйл → `F5` → шалга → дараагийнх.

**А. Лаав (kill brick)**

```text
Create a bright red neon part called "Lava" between platform 2 and 3, anchored.
Add a script: when a player touches it, their character dies.
```

**Б. Checkpoint**

```text
Add 3 checkpoints along the obby using SpawnLocation parts (green, anchored).
When a player touches one, they respawn there next time they die.
```

**В. Coin + оноо**

```text
Create 10 spinning gold coins above the platforms.
When a player touches a coin, it disappears and they get +1 Coins.
Show Coins on the leaderboard (leaderstats).
```

**Г. Хөдөлдөг тавцан**

```text
Make platform 4 move slowly left and right forever using TweenService. Keep it anchored.
```

**Д. Барианы шугам**

```text
Add a gold "Finish" part at the end. When a player touches it, show a big "YOU WIN! 🎉" message on their screen for 3 seconds and play confetti particles.
```

| Шалга (`F5`) | ✔ |
| ------------ | - |
| Лаав хүрэхэд үхнэ | |
| Checkpoint-оос дахин гарна | |
| Coin оноо нэмнэ | |
| Тавцан хөдөлнө | |
| Барианд YOU WIN | |

<details>
<summary>Assistant юу хийснийг харах</summary>

Explorer → **ServerScriptService** эсвэл тухайн Part дотор **Script** гарсан. Давхар товшоод кодыг уншаад: `Энэ кодыг 10 настай хүүхдэд мөр мөрөөр нь тайлбарла` гэж Assistant-аас асуу.

</details>

</details>

---

<details>
<summary><b>5. `/generate` — AI 3D объект</b></summary>

<br>

Assistant chat-д `/generate` + англиар **a/an**-тай бич:

```text
/generate a giant cartoon cactus
```

| Санаа | Prompt |
| ----- | ------ |
| Чимэглэл | `/generate a wooden Mongolian ger` |
| Саад | `/generate a spinning spiked log` |
| Шагнал | `/generate a golden trophy` |
| Тээвэр | `/generate an orange racing car` |

1. Гарсан объектыг байрлуул → **Anchored** ✔.
2. Саад болгох бол: `Make the selected model a kill brick.`

> `/generate pig` ажиллахгүй, `/generate a pig` ажиллана. Limit-тэй — **3–5 удаа**.

</details>

---

<details>
<summary><b>6. G2 баатраа оруулах</b></summary>

<br>

1. **File → Import 3D** (эсвэл Home → **Import 3D**) → G2-ийн `baatar.glb`.
2. **Import** → Workspace-д байрлуул → **Anchored** ✔.
3. Барианы хажууд **хөшөө** болгож тавь:

```text
Make the selected model slowly rotate in place forever, and add a sign above it that says "[НЭР]'s Obby".
```

</details>

---

<details>
<summary><b>7. Найзаараа тоглуулах</b></summary>

<br>

Хажуу компьютерийн найзтайгаа **сольж** тоглоод, 1 зүйл санал болго:

| Найзын Obby | |
| ----------- | - |
| Хамгийн гоё хэсэг | |
| Хэт хэцүү хэсэг | |
| Нэмбэл гоё юм | |

**Хадгалах:** **File → Save to File** (`my-obby.rbxl`) — G4-т хэрэгтэй.

</details>

---

<details>
<summary><b>Гацвал</b></summary>

<br>

| Асуудал | Шийдэл |
| ------- | ------ |
| Тавцан унаад байна | **Anchored** ✔ |
| Script ажиллахгүй | **Output** цонхны улаан алдааг Assistant-д: `Энэ алдааг зас: [АЛДАА]` |
| Assistant товч алга | Studio-г шинэчил (update) → дахин нээ |
| `/generate` ажиллахгүй | Beta Features-д **Assistant Mesh Generation** ✔ · `a`/`an` нэм · limit дууссан бол маргааш |
| Import 3D-д баатар хар өнгөтэй | Import цонхонд texture-ийг ✔ эсэхийг шалга |

</details>

<details>
<summary><b>Гэрийн даалгавар</b></summary>

<br>

1. Obby-доо **3 шинэ саад** нэм (өөрөө зохио).
2. G4-т: "Миний Obby-д юу дутуу байна вэ?" — 3 санаа бич.

</details>
