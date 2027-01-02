# Үс засалтын prompt

| Хувилбар | Хавсаргах | Хэзээ |
| -------- | --------- | ----- |
| **A. Зөвхөн өөрийн зураг** | Өөрийн нүүрний зураг | Үндсэн — AI өөрөө 9 үс засалт сонгоно |
| **B. Жишээ зурагтай** | Image 1 — таалагдсан 9 үс засалттай 3x3 зураг, Image 2 — өөрийн зураг | Яг тодорхой үс засалт туршмаар бол |

## A. Зөвхөн өөрийн зураг

```text
Goal:
Generate a realistic 3x3 collage showing how the person in the attached photo would look with 9 different hairstyles.

Hairstyles:
choose 9 popular hairstyles that suit this person's face shape and gender
mix short, medium and long; with and without bangs
label each tile with the hairstyle name in small text

STRICT RULES:
[Face Identity - PRIORITY]
the person must be exactly the one in the photo
preserve facial structure, proportions, and identity
do not generate a similar face, use the same person identity
no beautification or distortion

[Integration]
adapt each hairstyle to the head and face shape naturally
result should look like a real haircut, not a wig or face swap

[Layout]
3x3 grid, consistent composition across all tiles
clean white studio background, consistent lighting and camera angle

Final output:
A photorealistic 3x3 hairstyle simulation of the person in the photo,
as if they actually got these haircuts in real life.
```

## B. Жишээ зурагтай

```text
Goal:
Generate a realistic 3x3 collage showing how the person from Image 2 would look with each hairstyle from Image 1.
IMPORTANT:
The face identity from Image 2 is the highest priority.
Do NOT paste the face onto Image 1.
Instead, rebuild each image so that the person from Image 2 is naturally wearing each hairstyle.

STRICT RULES:
[Face Identity - PRIORITY]
the person must be exactly from Image 2
preserve facial structure, proportions, and identity
the final face shape must match Image 2, not Image 1
do not generate a similar face, use the same person identity
no beautification or distortion

[Hairstyle Application]
apply each hairstyle from Image 1 accurately
preserve hairstyle design, length, layers, bangs, and texture
adapt the hairstyle to fit the head and face shape of Image 2
adjust hairline and volume naturally according to the face

[Integration]
rebuild the head naturally, not a pasted result
ensure the hairstyle fits the face realistically
result should look like a real haircut, not a wig or face swap
natural blending between face and hair

[Layout]
keep the 3x3 grid structure
maintain consistent composition across all tiles

[Environment]
clean white studio background
consistent lighting and camera angle

CRITICAL:
face identity must follow Image 2
hairstyle must follow Image 1
final result must look like real hairstyle transformations

Final output:
A photorealistic 3x3 hairstyle simulation of the person from Image 2.
generate as if the person from Image 2 actually got these haircuts in real life
```
