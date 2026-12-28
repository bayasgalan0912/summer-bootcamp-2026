// Функцүүдийг чинь шалгана. ЭНЭ ФАЙЛЫГ ЗАСАХГҮЙ.
// F12 → Console-д хариу гарна.

const bugd = [
  ["findLargestElement", 1,
    ["findLargestElement([3, 5, 1, 12, 7, 8])", () => findLargestElement([3, 5, 1, 12, 7, 8]), 12],
    ["findLargestElement([-7, -2, -9])", () => findLargestElement([-7, -2, -9]), -2],
  ],
  ["reverseArray", 1,
    ["reverseArray([1, 2, 3])", () => reverseArray([1, 2, 3]), [3, 2, 1]],
    ["reverseArray([])", () => reverseArray([]), []],
  ],
  ["sum", 1,
    ["sum([1, 2, 3, 4])", () => sum([1, 2, 3, 4]), 10],
    ["sum([])", () => sum([]), 0],
  ],
  ["divisibleBy3", 1,
    ["divisibleBy3([3, 4, 9, 10])", () => divisibleBy3([3, 4, 9, 10]), [3, 9]],
    ["divisibleBy3([1, 2])", () => divisibleBy3([1, 2]), []],
  ],
  ["countLetter", 1,
    ["countLetter(\"banana\", \"a\")", () => countLetter("banana", "a"), 3],
    ["countLetter(\"codely\", \"z\")", () => countLetter("codely", "z"), 0],
  ],
  ["reverseText", 1,
    ["reverseText(\"codely\")", () => reverseText("codely"), "yledoc"],
    ["reverseText(\"\")", () => reverseText(""), ""],
  ],
  ["isPalindrome", 1,
    ["isPalindrome(\"level\")", () => isPalindrome("level"), true],
    ["isPalindrome(12321)", () => isPalindrome(12321), true],
    ["isPalindrome(\"codely\")", () => isPalindrome("codely"), false],
  ],
  ["allPalindrome", 1,
    ["allPalindrome(30)", () => allPalindrome(30), [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22]],
  ],
  ["secondLargest", 1,
    ["secondLargest([3, 9, 7])", () => secondLargest([3, 9, 7]), 7],
    ["secondLargest([10, 10, 4])", () => secondLargest([10, 10, 4]), 4],
    ["secondLargest([-5, -1, -3])", () => secondLargest([-5, -1, -3]), -3],
  ],
  ["mostFrequent", 1,
    ["mostFrequent([1, 3, 3, 2, 3])", () => mostFrequent([1, 3, 3, 2, 3]), 3],
    ["mostFrequent([\"а\", \"б\", \"б\"])", () => mostFrequent(["а", "б", "б"]), "б"],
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
