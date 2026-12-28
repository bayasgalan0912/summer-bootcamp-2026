// Функцүүдийг чинь шалгана. ЭНЭ ФАЙЛЫГ ЗАСАХГҮЙ.
// F12 → Console-д хариу гарна.

const bugd = [
  ["digitSum", 1,
    ["digitSum(6703)", () => digitSum(6703), 16],
    ["digitSum(0)", () => digitSum(0), 0],
    ["digitSum(999)", () => digitSum(999), 27],
  ],
  ["countSteps", 1,
    ["countSteps(\"DDUD\")", () => countSteps("DDUD"), 2],
    ["countSteps(\"UU\")", () => countSteps("UU"), -2],
  ],
  ["fibonacci", 1,
    ["fibonacci(1)", () => fibonacci(1), 1],
    ["fibonacci(6)", () => fibonacci(6), 8],
    ["fibonacci(30)", () => fibonacci(30), 832040],
  ],
  ["gcd", 2,
    ["gcd(48, 18)", () => gcd(48, 18), 6],
    ["gcd(7, 5)", () => gcd(7, 5), 1],
    ["gcd(100, 10)", () => gcd(100, 10), 10],
  ],
  ["toBinary", 2,
    ["toBinary(10)", () => toBinary(10), "1010"],
    ["toBinary(1)", () => toBinary(1), "1"],
    ["toBinary(255)", () => toBinary(255), "11111111"],
  ],
  ["missingNumber", 2,
    ["missingNumber([3, 1, 4])", () => missingNumber([3, 1, 4]), 2],
    ["missingNumber([1, 2, 3])", () => missingNumber([1, 2, 3]), 4],
    ["missingNumber([2, 3])", () => missingNumber([2, 3]), 1],
  ],
  ["isAnagram", 2,
    ["isAnagram(\"listen\", \"silent\")", () => isAnagram("listen", "silent"), true],
    ["isAnagram(\"aab\", \"abb\")", () => isAnagram("aab", "abb"), false],
  ],
  ["longestStreak", 2,
    ["longestStreak([1, 1, 0, 1, 1, 1])", () => longestStreak([1, 1, 0, 1, 1, 1]), 3],
    ["longestStreak([0, 0])", () => longestStreak([0, 0]), 0],
    ["longestStreak([1, 1, 1, 0, 1])", () => longestStreak([1, 1, 1, 0, 1]), 3],
  ],
  ["isBalanced", 3,
    ["isBalanced(\"(()())\")", () => isBalanced("(()())"), true],
    ["isBalanced(\"(()\")", () => isBalanced("(()"), false],
    ["isBalanced(\")(\")", () => isBalanced(")("), false],
  ],
  ["maxSum", 3,
    ["maxSum([-2, 1, -3, 4, -1, 2, 1, -5, 4])", () => maxSum([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6],
    ["maxSum([-3, -1, -2])", () => maxSum([-3, -1, -2]), -1],
    ["maxSum([5])", () => maxSum([5]), 5],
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

console.log("Оноо: " + zuv + " / " + bugd.reduce((s, b) => s + b[1], 0));
