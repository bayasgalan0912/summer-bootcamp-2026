# G4 — Roblox MCP + Publish: AI агентаар тоглоомоо сайжруулах

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

### Багш **MCP**-ээр AI агент Roblox Studio-г хэрхэн удирддагийг үзүүлнэ. Сурагчид Assistant-аар Obby-гоо сайжруулж, publish хийгээд бичлэг хийнэ.

Өмнөх: [G3](../G3%20-%20Roblox%20%2B%20Assistant) · Хэрэгсэл: Roblox Studio · Assistant · [Studio MCP docs](https://create.roblox.com/docs/en-us/studio/mcp)

| #   | Алхам | Хугацаа |
| --- | ----- | ------- |
| 0   | Kahoot | 10 мин |
| 1   | MCP гэж юу вэ? | 10 мин |
| 2   | Багшийн demo — Claude + Roblox | 15 мин |
| 3   | Төлөвлөх — Assistant Plan | 15 мин |
| 4   | Сайжруулах — 3 сонголт | 40 мин |
| 5   | Playtest + засах | 10 мин |
| 6   | Publish + бичлэг | 20 мин |

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Kahoot</b></summary>

<br>

Багш Kahoot нээнэ → [kahoot.it](https://kahoot.it)-д PIN оруулна.

</details>

---

<details>
<summary><b>1. MCP гэж юу вэ?</b></summary>

<br>

**MCP** (Model Context Protocol) = AI-д **гар** өгдөг "залгуур". AI зөвхөн ярихгүй — **програмыг өөрөө ажиллуулна**.

| | Chat AI | AI + MCP (агент) |
| - | ------- | ---------------- |
| Чи | "Coin яаж хийх вэ?" | "Coin нэм" |
| AI | Код бичээд өгнө → чи хуулна | Studio-д **өөрөө** нэмж, туршиж, засна |

```text
Claude / Gemini  ⇄  MCP  ⇄  Roblox Studio
     (тархи)      (залгуур)     (гар)
```

Roblox Studio-д MCP **суурилагдсан** — Claude, Gemini CLI, Cursor, VS Code холбогдоно.

</details>

---

<details>
<summary><b>2. Багшийн demo — Claude + Roblox</b></summary>

<br>

> Багш дэлгэцэн дээр. Сурагчид **ажиглаж**, юу хийж байгааг таана.

<details>
<summary>Багш: тохиргоо (хичээлээс өмнө)</summary>

1. Claude Desktop эсвэл Claude Code суулгасан байх.
2. Studio → **Assistant** → **…** → **Manage MCP Servers** → **Enable Studio as MCP server** ✔.
3. **Quick connect** → Claude-ийн toggle ✔ → ногоон тэмдэг гарна.
4. Claude-ийг дахин нээгээд туршиж: `List the Roblox Studio instances you can see.`

</details>

**Demo prompt-ууд** (нэг сурагчийн Obby дээр):

```text
Look at the current Roblox Studio place. Describe what this obby has in 5 short bullet points.
```

```text
Add a "speed pad" (bright blue neon part) before the hardest jump. When touched, the player runs 2x faster for 3 seconds.
Then playtest the game and check that it works. Fix any errors you find.
```

```text
Add a timer GUI at the top of the screen that starts at spawn and stops at the Finish part. Show the final time on the win message.
```

**Ангиараа ярилцах:**

| Асуулт | |
| ------ | - |
| AI юу **өөрөө** хийсэн бэ? (харсан, бичсэн, туршсан, зассан) | |
| Хүн юу хийсэн бэ? (санаа, шалгалт) | |
| AI алдаа гаргасан уу? Хэн олсон бэ? | |

</details>

---

<details>
<summary><b>3. Төлөвлөх — Assistant Plan</b></summary>

<br>

1. G3-ын `my-obby.rbxl`-ээ нээ.
2. Assistant-д (G3-ын гэрийн даалгаврын 3 санаагаа бич):

```text
Read my obby first. I want to improve it with these 3 ideas:
1. [САНАА 1]
2. [САНАА 2]
3. [САНАА 3]
Make a short step-by-step plan. Ask me questions if something is unclear. Do not build yet.
```

3. Төлөвлөгөөг уншаад → таарвал `Go ahead with step 1.`

</details>

---

<details>
<summary><b>4. Сайжруулах — 3 сонголт</b></summary>

<br>

**Нэгийг сонго**, дуусвал дараагийнх. 1 prompt → `F5` → шалга.

<details>
<summary><b>А. Гоё харагдуулах</b></summary>

```text
Make the obby look amazing: [THEME — жишээ: Gobi desert at sunset].
Change the sky, lighting and fog to match. Add a bloom effect. Give the platforms matching colours and materials.
Do not move any platforms.
```

```text
/generate a small desert rock
```
→ `Scatter 15 copies of the selected rock around the obby as decoration, not on the path.`

</details>

<details>
<summary><b>Б. Дуу, хөгжим</b></summary>

```text
Add calm background music that loops, from the Roblox audio library (free, Roblox-uploaded).
Add a coin sound when a coin is collected and a cheer sound at the Finish.
Add a small mute button on the screen.
```

</details>

<details>
<summary><b>В. Шинэ түвшин (level)</b></summary>

```text
After the Finish part, build "Level 2": 8 harder platforms with 2 moving platforms and 1 spinning kill bar.
Add a checkpoint at the start of Level 2. Use the same style as Level 1.
```

</details>

</details>

---

<details>
<summary><b>5. Playtest + засах</b></summary>

<br>

```text
Playtest my obby from spawn to finish. Tell me which jumps are impossible or too easy, and any script errors. Do not change anything yet.
```

Тайланг уншаад → **чи шийд**: `Fix only problem 2.`

| Эцсийн шалгалт | ✔ |
| -------------- | - |
| Эхнээс барианд хүрч болно | |
| Output-д улаан алдаа алга | |
| Coin, checkpoint, лаав ажиллана | |

</details>

---

<details>
<summary><b>6. Publish + бичлэг</b></summary>

<br>

1. **File → Publish to Roblox** → нэр: `[НЭР]'s [THEME] Obby` → **Create**.
2. Хүүхдийн account-аар **private (personal use)** publish хийгдэнэ — зөвхөн чи тоглоно.

> **Public** болгох = ID / насны баталгаажуулалт хэрэгтэй (Roblox-ийн дүрэм). Хичээл дээр **хийхгүй**.

3. **Бичлэг** (Demo Day-д): `F5` → `Win+Alt+R` → эхнээс барианд хүртэл **30–60 сек** тогло.
4. Бичлэгээ portfolio-ийн "Тоглоомууд"-д карт болгож нэм (Хичээл 17 шиг).

</details>

---

<details>
<summary><b>Гацвал</b></summary>

<br>

| Асуудал | Шийдэл |
| ------- | ------ |
| Багш: Claude Studio-г харахгүй | Studio нээлттэй, MCP ✔ ногоон эсэх · Claude-ийг дахин нээх · [docs → Troubleshooting](https://create.roblox.com/docs/en-us/studio/mcp) |
| Assistant бүгдийг нэг дор өөрчилчихсөн | `Ctrl+Z` · prompt-доо `Do not change anything else.` нэм |
| Хөгжим дуугарахгүй | Зөвхөн Roblox-ийн **free / Roblox-uploaded** аудио ажиллана — `Use a different Roblox-uploaded track.` |
| Publish товч саарал | Нэвтэрсэн эсэхээ шалга · **File → Save to File** хийгээд дахин |

</details>

<details>
<summary><b>Гэрийн даалгавар</b></summary>

<br>

1. Гэрийнхэндээ бичлэгээ үзүүлж, тэднээр **Studio-д** (`F5`) тоглуул.
2. Эргэцүүл: AI юуг хурдан хийсэн, юуг **чи** заавал шалгах шаардлагатай байсан бэ? — 2 өгүүлбэр.

</details>
