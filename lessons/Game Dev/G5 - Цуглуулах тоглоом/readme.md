# G5 — 3 prompt-оор цуглуулах тоглоом бүтээх

> **Агуулга:** _(хичээл орсны дараа бөглөнө)_

<img src="images/cover.jpg" width="900">

120 мин · Хүүхэд + Adult · Өмнөх: [G3](../G3%20-%20Roblox%20%2B%20Assistant) (Studio, Assistant) · Roblox-ын баг: [зохиомж](../../Шат%202/Хичээл%2010%20-%20Багийн%20төсөл,%203D/prompts/roblox.md)

> Хэсэг бүр дээр **дарж нээнэ**. Зургууд нь зорилгоо харуулсан дүрслэл, чинийх өөр харагдана.

---

<details>
<summary><b>1. Эхлэл: AI тоглоом хийж чадах уу?</b> · 10 мин</summary>

<br>

Код бичиж чадахгүй хүн 2 цагт Roblox тоглоом хийжээ. 2 хэсгийг үз:

| Үзэх | Юу |
| ---- | -- |
| [6:30–7:20](https://www.youtube.com/watch?v=fDZ8GX4aGzc&t=390s) | AI ертөнц барьж, тоглоом ажиллана |
| [7:40–8:40](https://www.youtube.com/watch?v=fDZ8GX4aGzc&t=460s) | Тоглоом эвдэрнэ, зохиогч засна |

</details>

<details>
<summary><b>2. Санаа: 4 үйлдлийн давталт</b> · 10 мин</summary>

<br>

<img src="images/2-davtalt.jpg" width="900">

Тарвага олон болох тусам жимс хурдан нэмэгдэнэ. Чиний дуртай тоглоомын давталт юу вэ?

</details>

<details>
<summary><b>3. Хамт бүтээх</b> · 40 мин</summary>

<br>

1. **Roblox Studio** → **New** → **Baseplate**.
2. Баруун дээд буланд **Assistant** товч:

<img src="images/assistant-tovch.png" width="720">

3. Нэг prompt дуусмагц **тогло**, дараа нь дараагийнхыг өг.

<details>
<summary><b>Prompt 1: Ертөнц</b> · 12 мин</summary>

<br>

<img src="images/1-ertunts.jpg" width="900">

```text
Build only the world for a small collecting game. No scripts yet.
- A round green island about 120 studs wide, sand around the edge, blue water around it. Low-poly style, bright daytime.
- Left: a white Mongolian ger named "SellGer". In front of it, a flat yellow circle on the ground named "SellPad" with a sign "ЗАРАХ".
- Right: a brown burrow named "Burrow". In front of it, a flat blue circle named "BuyPad" with a sign "ТАРВАГА АВАХ".
- Middle: an empty flat area named "Field", about 50 x 40 studs.
- Front: one white SpawnLocation.
- A few trees and rocks near the edge only.
Use simple Parts. Do not insert anything from the Creator Store. Anchor everything.
Remove the old Baseplate. Put the whole world in a folder named "GameWorld" in Workspace.
```

**Шалга:** тоглоход унахгүй байна уу? Дунд талбай хоосон уу?

</details>

<details>
<summary><b>Prompt 2: Давталт</b> · 16 мин</summary>

<br>

```text
The world is ready. Now add the main loop. Do not move anything in GameWorld.
1. Build one cute marmot from simple Parts (brown body, small ears, two front teeth, blue scarf). When a player joins, they get 1 marmot standing on Field.
2. Every 3 seconds each marmot drops 1 orange berry on the ground next to it. Maximum 20 berries on the ground per player.
3. When a player touches their own berry, it disappears and they get +1 berry.
4. When a player steps on SellPad, all their berries are sold. 1 berry = 5 coins.
5. When a player steps on BuyPad and has enough coins, they buy 1 marmot. The first costs 25 coins and each next one costs 10 more. One step on the pad = one purchase. Maximum 12 marmots.
6. Show three boxes at the top of the screen: "Жимс", "Зоос", "Дараагийн тарвага" (the next price). They must also fit on a phone screen.
Rules:
- Marmots are anchored and stand on top of Field, never inside the ground.
- Coins, berries and buying are handled on the server.
- Put all numbers in one ModuleScript named "GameConfig" in ReplicatedStorage, with clear names.
- Do not create two scripts that do the same job.
Then playtest it and fix any errors in Output.
```

**Шалга:** жимс цуглуул → зар → 2 дахь тарвагаа ав.

</details>

<details>
<summary><b>Алдаа засах</b> · 12 мин</summary>

<br>

Тоглуулах товч, эсвэл `F5`:

<img src="images/play-tovch.png" width="720">

Юу буруу байна вэ?

<img src="images/5-aldaa.jpg" width="900">

Ийм зүйл гарвал **3 хэсэгтэй** хэл: юу болсон → юу болох ёстой → зөвхөн үүнийг зас.

```text
[ЮУ БОЛСОН — жишээ: Marmots sink into the ground.]
[ЮУ БОЛОХ ЁСТОЙ — жишээ: They should stand on top of Field.]
Fix only this. Do not change anything else. Then playtest again.
```

Output-д улаан мөр байвал хуулж хамт өг:

<img src="images/output.png" width="720">

Алдаа алга уу? `GameConfig` дотор 1 тоог өөрчлөөд дахин тогло.

</details>

**Хадгал:** **File → Save to File** → `tarvaga-1.rbxl`

</details>

<details>
<summary><b>4. Өөрөө бүтээх</b> · 45 мин</summary>

<br>

<details>
<summary><b>Prompt 3: Гурвыг нэгтгэ</b> · 15 мин</summary>

<br>

<img src="images/3-negtgeh.jpg" width="900">

```text
The main loop works. Now add merging. Do not change the world or the main loop.
1. Marmots have 4 levels: level 1 brown, level 2 green, level 3 blue with a small hat, level 4 gold with a crown.
2. One berry from a marmot counts as: level 1 = 1 berry, level 2 = 4, level 3 = 15, level 4 = 60. Put these numbers in GameConfig.
3. When a player has 3 marmots of the same level, show a big button "НЭГТГЭХ". Pressing it removes those 3 and creates 1 marmot of the next level. One press = one merge.
4. Marmots from BuyPad are always level 1. No random rewards.
5. Play a short sparkle effect when marmots merge.
6. The first time a player gets a gold marmot, show "ЧИ ЯЛЛАА!" for 5 seconds. They can keep playing.
A player must always have at least 1 marmot.
Then playtest: merge once and check that exactly 3 marmots became 1. Fix any errors.
```

<img src="images/4-tuvshin.jpg" width="900">

**Бодлого:** 1 алтан тарвагад хэдэн бор тарвага хэрэгтэй вэ?

</details>

<details>
<summary><b>Өөрийнхөөрөө болго</b> · 20 мин</summary>

<br>

3 үгээ сонго. **Хэн? Юу унагах вэ? Хаана?**

<img src="images/sar-robot.jpg" width="720">

| Хэн | Юу | Хаана |
| --- | -- | ----- |
| Робот | Батарей | Сар |
| Тэмээ | Ноос | Говь |
| Луу | Болор | Галт уул |

```text
Change only how the game looks. Keep all rules, numbers and scripts working the same.
- Marmot becomes: [ХЭН — жишээ: robot]
- Berry becomes: [ЮУ — жишээ: glowing battery]
- The place becomes: [ХААНА — жишээ: the Moon at night]
Update the Mongolian words on the screen and signs to match: [ШИНЭ ҮГС — жишээ: Жимс = Батарей, Тарвага = Робот].
Use simple Parts. Do not insert anything from the Creator Store.
Then playtest and check that collecting, selling, buying and merging still work.
```

Roblox-ын баг: **өөрийн зохиомжийн** баатар, газрыг оруул.

</details>

<details>
<summary><b>Найзаараа туршуул</b> · 10 мин</summary>

<br>

1. Найз чинь **1 минут** тоглоно. Чи тайлбарлахгүй.
2. Хаана гацсаныг нь тэмдэглэ.
3. Зөвхөн тэр **1** зүйлийг зас.

</details>

<details>
<summary><b>Бонус: баатраа 3D болго</b></summary>

<br>

**Хялбар зам.** Assistant-д:

```text
/generate_mesh a cute chubby marmot with a blue scarf, low-poly cartoon style
```

**Өөрийн зургаар:**

| 1. Зураг | 2. 3D | 3. Studio |
| -------- | ----- | --------- |
| <img src="images/baatar.jpg" width="220"> | [Tripo](https://www.tripo3d.ai) → **Image to 3D** → `.glb` | <img src="images/import.png" width="320"> |
| Gemini / ChatGPT | [Тохиргоо](../../Шат%202/Хичээл%2010%20-%20Багийн%20төсөл,%203D/prompts/tripo.md) | **File → Import** |

```text
Character design for a 3D game: [БААТАР — жишээ: a cute chubby marmot wearing a blue scarf].
Chibi cartoon style, simple shapes, bright colours. Full body, front view, arms slightly away from the body.
Plain white background. One character only. No text, no shadow.
```

Загвараа Explorer-т **сонгоод** Assistant-д:

```text
Use the selected model as the new look of the level 1 character. Make it about 4 studs tall, facing the player spawn, standing on top of Field, anchored.
Do not paint over its texture. Keep all rules and scripts the same.
```

Өөрийн нүүрний зургийг бүү оруул.

</details>

</details>

<details>
<summary><b>5. Үзүүлэх, гэрийн даалгавар</b> · 15 мин</summary>

<br>

Хүн бүр **1 минут:** тоглуулж үзүүл → ямар алдаа олсон → яаж зассан.

**Тооцъё:** видеоны зохиогч 7 хоногт $1,000 олсон гэж хэлсэн.

<details>
<summary>Бодолт</summary>

<br>

| Алхам | Тоо |
| ----- | --- |
| Тоглогчид зарцуулсан | 401,300 Robux |
| Roblox 30% авна | 280,910 Robux |
| 1 Robux = $0.0038 | $1,067 |
| AI-ийн төлбөр $59 | **$1,008** |

Энэ бол зохиогчийн **өөрийнх нь** хэлсэн тоо. Нэг TikTok видео нь тархаагүй бол 0-тэй ойролцоо байх байсан гэж өөрөө хэлсэн.

</details>

**Гэрийн даалгавар:**

| # | Даалгавар |
| - | --------- |
| 1 | Гэр бүлийн 1 хүнд тоглуул |
| 2 | Гацсан 1 зүйлийг нь зас |
| 3 | 30 секундийн бичлэг хий (`Win+Alt+R`) |

Хаахаасаа өмнө: **File → Save to File**.

</details>

<details>
<summary><b>Гацвал</b></summary>

<br>

| Асуудал | Шийдэл |
| ------- | ------ |
| Assistant дундаа зогссон | **Continue** дар |
| Бүгдийг нь өөрчилчихсөн | `Ctrl+Z`, эсвэл хадгалсан `.rbxl` файлаа нээ |
| 1 дарахад 2 удаа ажиллана | `Find scripts that do the same job. Keep one and delete the copy.` |
| Товч утсан дээр халхлагдсан | `On a phone screen, [ТОВЧ] is covered by [ЮУ]. Move it.` |
| 3 удаа засаад болоогүй | Хадгалсан файлаасаа дахин эхэл |

</details>

<details>
<summary><b>Багшид</b></summary>

<br>

**Слайд:** https://claude.ai/artifact/Fych1tq4FZcPQ8hd8r5WGa (багшийн account-аар нээгдэнэ)

**Хичээлээс өмнө:** prompt-уудыг Roblox Studio дээр **хараахан туршаагүй**. 1, 2, 3-ыг дарааллаар нь нэг ажиллуулаад `.rbxl` файлаа нөөц болгож хадгал.

**Claude demo (Adult, багш):**

1. Studio → **Assistant** → **…** → **Manage MCP Servers** → **Enable Studio as MCP server**.
2. **Quick connect** → **Claude Desktop**.
3. Claude-д: `List the open Roblox Studio windows.` Дараа нь Prompt 1-ийг өг.

<img src="images/mcp.jpg" width="560">

| AI | Хэн |
| -- | --- |
| Roblox Assistant | Бүх сурагч |
| ChatGPT | 13-аас дээш, 18 хүртэл эцэг эхийн зөвшөөрөлтэй |
| Claude | 18-аас дээш: багш, Adult |

**Видеоноос өөрчилсөн:** Higgsfield, TikTok, Robux-ын дэлгүүр оруулаагүй. Азын өндгийн оронд үнэ нь тодорхой худалдан авалт + нэгтгэх.

**Нийтлэх:** ангид хийхгүй. Roblox нийтэд гаргахад насны шалгалт шаарддаг, эхлээд зөвхөн 16-аас дээш насны тоглогчдод харагдана ([дүрэм](https://create.roblox.com/docs/production/publishing/publish-games-and-places)).

**Эх сурвалж:** [видео](https://www.youtube.com/watch?v=fDZ8GX4aGzc) (Sanji Nai-Chien) · Studio-гийн зураг: [Roblox Creator Docs](https://github.com/Roblox/creator-docs), CC BY 4.0 · [Studio MCP](https://create.roblox.com/docs/studio/mcp)

</details>
