// Функцүүдийг чинь шалгана. ЭНЭ ФАЙЛЫГ ЗАСАХГҮЙ.
// F12 → Console-д хариу гарна.

const bugd = [
  ["findIndex", 1,
    ["findIndex([4, 8, 6], 6)", () => findIndex([4, 8, 6], 6), 2],
    ["findIndex([4, 8, 6], 7)", () => findIndex([4, 8, 6], 7), -1],
  ],
  ["isSorted", 1,
    ["isSorted([1, 2, 2, 9])", () => isSorted([1, 2, 2, 9]), true],
    ["isSorted([1, 3, 2])", () => isSorted([1, 3, 2]), false],
    ["isSorted([5])", () => isSorted([5]), true],
  ],
  ["swap", 1,
    ["swap([7, 8, 9], 0, 2)", () => swap([7, 8, 9], 0, 2), [9, 8, 7]],
  ],
  ["binarySearch", 1,
    ["binarySearch([2, 5, 8, 12, 16, 23, 38], 23)", () => binarySearch([2, 5, 8, 12, 16, 23, 38], 23), 5],
    ["binarySearch([2, 5, 8, 12, 16, 23, 38], 2)", () => binarySearch([2, 5, 8, 12, 16, 23, 38], 2), 0],
    ["binarySearch([2, 5, 8, 12, 16, 23, 38], 38)", () => binarySearch([2, 5, 8, 12, 16, 23, 38], 38), 6],
    ["binarySearch([2, 5, 8], 6)", () => binarySearch([2, 5, 8], 6), -1],
  ],
  ["sortArray", 1,
    ["sortArray([5, 1, 4, 2])", () => sortArray([5, 1, 4, 2]), [1, 2, 4, 5]],
    ["sortArray([10, 9, 100, 1])", () => sortArray([10, 9, 100, 1]), [1, 9, 10, 100]],
    ["sortArray([])", () => sortArray([]), []],
  ],
  ["removeDuplicates", 1,
    ["removeDuplicates([3, 1, 3, 2, 1])", () => removeDuplicates([3, 1, 3, 2, 1]), [3, 1, 2]],
  ],
  ["hasPair", 1,
    ["hasPair([2, 7, 11, 15], 9)", () => hasPair([2, 7, 11, 15], 9), true],
    ["hasPair([1, 2, 3], 6)", () => hasPair([1, 2, 3], 6), false],
    ["hasPair([3, 3], 6)", () => hasPair([3, 3], 6), true],
  ],
];

const bich = (x) => (typeof x === "string" ? '"' + x + '"' : JSON.stringify(x));
let zuv = 0;

for (const [ner, onoo, ...test] of bugd) {
  let aldaa = "";
  for (const [kod, ajilluul, baih] of test) {
    let garsan;
    try {
      garsan = ajilluul();
    } catch (e) {
      aldaa = e instanceof ReferenceError && e.message.includes(ner) ? "бичээгүй" : kod + " → алдаа: " + e.message;
      break;
    }
    if (bich(garsan) !== bich(baih)) {
      aldaa = kod + " → " + bich(garsan) + ", байх ёстой: " + bich(baih);
      if (garsan === undefined) aldaa += " (return бичсэн үү?)";
      break;
    }
  }
  if (aldaa === "") zuv = zuv + onoo;
  console.log(aldaa === "" ? "✅ " + ner : aldaa === "бичээгүй" ? "⬜ " + ner : "❌ " + ner + ": " + aldaa);
}

console.log("Дууссан: " + zuv + " / " + bugd.reduce((s, b) => s + b[1], 0));
