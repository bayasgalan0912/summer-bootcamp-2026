# Roblox тоглоомын баг

| Хэзээ | Юу |
| ----- | -- |
| **Хичээл 10** | Жижиг талбай + 1 гол дүрэм |
| **Хичээл 11** | Ялах, ялагдах, оноо → өөр багаар тоглуулах |
| Дараа нь | Оноо хадгалах → 2-р түвшин → танилцуулга хуудас, бичлэг |

Нэг компьютер, нэг файл. Төгсгөлд нь **File → Save to File** (`.rbxl`), нөөцийг Google Drive-д.

## Хичээл 10

1. Roblox Studio → **New → Baseplate** → **Assistant** нээ.
2. Эхлээд төлөвлүүл. Assistant-ийн бичих хэсгийн цэснээс **Plan** сонго (эсвэл `/plan` гэж бич):

```text
We are making a small Roblox game.
Idea: [САНАА — жишээ: collect sheep before the wolf catches them]
Main rule: [ГОЛ ДҮРЭМ — жишээ: touch a sheep to carry it to the fence]
Plan only the first version: one small map and this one rule. 5 short steps. Do not build yet.
```

3. Төлөвлөгөөг унш. Таарвал **Build** бүү дар (бүгдийг нэг дор хийчихнэ) — Plan горимоос гараад:

```text
Build step 1 only. Keep the map small, all ground and walls anchored. Do not add anything else.
```

4. Гол дүрмээ нэмүүл:

```text
Now add the main rule from the plan. Put the numbers I may want to change (speed, count, time) at the top of the script with clear names.
Then playtest it and fix any errors in Output.
```

5. **Шалга:** `F5` → дүрэм ажиллаж байна уу? Output-д улаан мөр байна уу?
6. Script-ийн дээд талын 1 тоог **өөрсдөө** өөрчлөөд дахин тогло.

<details>
<summary>Дасгал 1-ийн 3D загвараа оруулах</summary>

1. **File → Import** → `main.glb` файлаа сонго → **Import**. Орохгүй бол Tripo-гийн Export дээр **FBX** сонгож дахин тат.
2. Дасгал 1-д Polycount **20000** сонгосон бол Roblox-ын хязгаарт багтана.
3. Хэт том бол: `Scale the selected model to 5 studs tall and anchor it.`

Creator Store-ийн үнэгүй загварт хортой script байж болно. Өөрийн хийсэн эсвэл Assistant-аар гаргуулсныг ашигла.

</details>

## Хичээл 11

```text
Add a complete round:
1. The player wins when [ЯЛАХ НӨХЦӨЛ] and loses when [ЯЛАГДАХ НӨХЦӨЛ].
2. Show score and time at the top of the screen.
3. After win or lose, show a message for 3 seconds, then restart the round.
Playtest: win once, lose once. Fix errors. Do not change the map.
```

**Шалга:** заавар өгөхгүйгээр өөр багийн хүн 1 минутад юу хийхээ ойлгов уу?

Хүүхдийн account-аар **private** хэвээр байлга. Бусдад бичлэгээр үзүүлнэ.
