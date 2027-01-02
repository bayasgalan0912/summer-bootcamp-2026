# Хичээл 11 — Leaderboard, Anime тоглоомоо интернэтэд гаргах

> **Агуулга:** Anime Guess тоглоомын оноог Firestore-д хадгалж Leaderboard хийгээд, тоглоомтой сайтаа GitHub, Vercel-ээр интернэтэд байршуулна.

Өмнөх: [Хичээл 10 — Anime Guess](../Хичээл%2010%20-%20Anime%20Guess/readme.md) · Дараах: [Хичээл 12 — 3D тоглоом](../Хичээл%2012%20-%203D%20тоглоом/readme.md)

> Алхам бүр дээр **дарж нээнэ**.

---

<details>
<summary><b>0. Энэ 7 хоногийн AI</b> · 5 мин</summary>

<br>

**Энэ 7 хоногийн AI (4 мин):** [Weekly Dose of AI](../../weekly-ai/2027-01-01-v2/README.md) (самбарт: [index.html](../../weekly-ai/2027-01-01-v2/index.html)) — эхлээд таана, дараа нь нээнэ. Ангид **2 түүх**: 5 жилийн тоглоомыг AI 30 минутад дуурайв (#4), чиний гар бичмэлээр бичдэг робот (#5).

</details>

---

<details>
<summary><b>1. Оноо яагаад алга болдог вэ?</b> · 5 мин</summary>

<br>

[Хичээл 10](../Хичээл%2010%20-%20Anime%20Guess/readme.md)-ын тоглоомоо тоглоод **Refresh** дар. Оноо чинь хаана байна?

![Оноо яагаад алга болдог вэ](images/01-sait-mardag.svg)

**Firestore** = интернэт дэх дэвтэр. Тоглоом оноогоо тэнд бичнэ:

![Тоглоом ба Firestore](images/02-togloom-db.svg)

</details>

---

<details>
<summary><b>2. Оноогоо хадгалах</b> · 25 мин</summary>

<br>

1. AI Studio → **Build** → portfolio сайтаа нээ.
2. Chat-д:

```text
Тоглоом дуусахад оноог Firestore-д хадгал.

- Төгсгөлийн дэлгэцэд "Хочоо бич" талбар, "Хадгалах" товч нэм.
- "scores" collection-д хадгал: name (хоч), score (оноо), game (тоглоомын нэр), mode (горим), createdAt (огноо).
- "Тоглоомууд" жагсаалтын бүх тоглоомд ажиллана.
- Хоч 1–12 тэмдэгт. Нэг тоглолтын оноог нэг л удаа хадгална.
- Хадгалсны дараа "Хадгаллаа", болохгүй бол "Хадгалж чадсангүй" гэж харуул.

FIRESTORE RULES (өөрөө deploy хий):
- "scores"-ыг хүн бүр уншиж, шинэ оноо нэмж болно.
- Нэмэхэд name 1–12 тэмдэгт, score 0–10000 хоорондох тоо байхыг шалга.
- Засах, устгахыг хориглоно.

Нэвтрэлт (login) бүү нэм. Gemini API бүү нэм. Сайтын бусад хэсгийг бүү өөрчил.
```

3. **Firebase** асаахыг асуувал зөвшөөр.
4. Тоглоод **хочоо** бичиж хадгал. Бүтэн нэрээ бүү бич.

**Шалга:** "Хадгаллаа" гэж гарсан уу?

<details>
<summary>Хадгалж чадахгүй бол</summary>

<br>

```text
Оноо Firestore-д хадгалагдахгүй байна. Firebase тохиргоо, Firestore Rules-ийг шалгаад зас. Юу буруу байсныг 1 өгүүлбэрээр хэл.
```

Улаан алдаа гарсан бол хуулж хамт өг.

</details>

</details>

---

<details>
<summary><b>3. Leaderboard</b> · 20 мин</summary>

<br>

```text
Тоглоом бүрийн цонх дотор "Leaderboard" хэсэг нэм.

- Горим сонгох дэлгэцэд "Leaderboard" товч.
- Оноо хадгалсны дараа Leaderboard өөрөө гарч, миний мөрийг өнгөөр тодруулна.
- Зөвхөн тухайн тоглоомын оноо. Горим бүр тусдаа таб.
- Онооны ихээс бага руу, ТОП 10. 1, 2, 3-р байр онцгой харагдана.
- "Буцах" товч.

Firestore-оос зөвхөн game-ээр шүүж тат. Горимоор шүүх, эрэмбэлэхийг апп дотор хий — нийлмэл индекс хэрэггүй болно.
Сайтын бусад хэсгийг бүү өөрчил.
```

**Шалга:** **Refresh** хийсэн ч миний хоч Leaderboard-д байна уу?

<details>
<summary>Эрт дуусвал</summary>

<br>

Нэг удаад **нэгийг** нэм:

```text
1-р байранд ороход баярын хөдөлгөөн гарга.
```

```text
Leaderboard-ын дээр "Өнөөдөр" ба "Бүх цаг үе" гэсэн сонголт нэм.
```

</details>

</details>

---

<details>
<summary><b>4. GitHub — кодоо хадгалах</b> · 25 мин</summary>

<br>

Код чинь ийм замаар интернэтэд гарна:

<img src="images/07-deploy-zam.svg" width="820">

**Бүртгэл** (эцэг эхийнхээ Gmail-ээр, хамт үүсгэ):

1. [github.com/signup](https://github.com/signup) → **Continue with Google** → **Username** бич.

**Кодоо илгээх:**

2. AI Studio → portfolio сайтаа нээ → **Share** → **GitHub** → GitHub-аараа нэвтэр.
3. Нэр: `my-portfolio` · **Public** → **Create GitHub repository**.

<img src="images/04-github-repo.png" width="320">

**Шалга:** github.com дээр `my-portfolio` гарсан уу?

> Public = хүн бүр харна. Нууц үг, хаяг, утсаа бүү оруул.

Зурагтай дэлгэрэнгүй: [GitHub, Vercel deploy](../../reference/w2/Хичээл%203%20-%20GitHub%2C%20Vercel%20deploy/readme.md)

</details>

---

<details>
<summary><b>5. Vercel — Anime тоглоомоо байршуулах</b> · 15 мин</summary>

<br>

1. [vercel.com/new](https://vercel.com/new) → **Continue with GitHub**. Тусдаа бүртгэл хэрэггүй.
2. `my-portfolio`-ийн ард **Import** → **Deploy**.

<img src="images/05-vercel-deploy.png" width="520">

3. 1–2 минут хүлээ → **Continue to Dashboard** → **Domains** доорх линкээ хуул.

<img src="images/06-vercel-domains.png" width="720">

4. Линкээ **утсаараа** нээ → "Тоглоомууд" → **Anime Guess**-ээ 1 удаа тогло.

| Шалга (утсан дээр)              | ✔️  |
| ------------------------------- | --- |
| Anime Guess нээгдэж, 3 горим ажиллана | ⬜  |
| Зургууд гарч байна              | ⬜  |
| Оноо хадгалагдаж, Leaderboard-д гарна | ⬜  |

5. Бүгд ✔️ бол линкээ Discord-д тавь.

<details>
<summary>Deploy улаан болбол</summary>

<br>

Улаан алдааг хуулж AI Studio-д өг:

```text
Vercel дээр энэ алдаа гарлаа. Зас: [АЛДАА]
```

Зассаны дараа **Share → GitHub**-аас өөрчлөлтөө дахин илгээ. Vercel өөрөө дахин оролдоно.

</details>

</details>

---

<details>
<summary><b>6. Сайтаа шинэчлэх</b> · 10 мин</summary>

<br>

1. AI Studio-д **нэг** зүйл өөрчил — жишээ нь нүүрний өнгө.
2. **Share → GitHub** → өөрчлөлтөө илгээ.
3. 1–2 минутын дараа Vercel линкээ **Refresh** хий. Сайт өөрөө шинэчлэгдсэн байна.

</details>

---

<details>
<summary><b>7. Бие биенийхээ тоглоомыг тоглох</b> · 15 мин</summary>

<br>

Discord-оос найзуудынхаа линкээр орж тоглоод, хочоо Leaderboard-д нь үлдээгээрэй.

**Эрт дуусвал:** [Quick, Draw!](https://quickdraw.withgoogle.com) — AI 6 зургаас чинь хэдийг таних вэ?

</details>

---

<details>
<summary><b>Гэрийн даалгавар</b></summary>

<br>

| #   | Юу хийх                                                                     | ✔️  |
| --- | --------------------------------------------------------------------------- | --- |
| 1   | Vercel линкээ гэр бүл, найзууддаа илгээж, Leaderboard-д **5** хүн оруул     | ⬜  |
| 2   | AI Studio-д **1** зүйл сайжруул → GitHub → Vercel шинэчлэгдсэнийг шалга     | ⬜  |
| 3   | Дараагийн 3D тоглоомынхоо сэдвийг бод: тоглогч, саад, цуглуулах зүйл        | ⬜  |

</details>
