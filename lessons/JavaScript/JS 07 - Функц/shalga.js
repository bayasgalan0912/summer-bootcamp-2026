// Функцүүдийг чинь шалгана. ЭНЭ ФАЙЛЫГ ЗАСАХГҮЙ.
// F12 → Console-д хариу гарна.

const bugd = [
  ["mendleh", 1,
    ["mendleh(\"Бат\")", () => mendleh("Бат"), "Сайн уу, Бат!"],
    ["mendleh(\"Сараа\")", () => mendleh("Сараа"), "Сайн уу, Сараа!"],
  ],
  ["calculate", 1,
    ["calculate(10, 20, 30)", () => calculate(10, 20, 30), 170],
    ["calculate(2, 3, 10)", () => calculate(2, 3, 10), -4],
  ],
  ["totalTime", 1,
    ["totalTime(3, 10)", () => totalTime(3, 10), 82],
    ["totalTime(0, 5)", () => totalTime(0, 5), 5],
  ],
  ["max", 1,
    ["max(3, 9)", () => max(3, 9), 9],
    ["max(9, 3)", () => max(9, 3), 9],
    ["max(-5, -2)", () => max(-5, -2), -2],
  ],
  ["checkPoint", 1,
    ["checkPoint(95)", () => checkPoint(95), "A"],
    ["checkPoint(90)", () => checkPoint(90), "A"],
    ["checkPoint(80)", () => checkPoint(80), "B"],
    ["checkPoint(75)", () => checkPoint(75), "C"],
    ["checkPoint(60)", () => checkPoint(60), "D"],
    ["checkPoint(59)", () => checkPoint(59), "F"],
  ],
  ["calculateArea", 1,
    ["calculateArea(5, 3)", () => calculateArea(5, 3), 15],
    ["calculateArea(5)", () => calculateArea(5), 25],
  ],
  ["isPrime", 1,
    ["isPrime(17)", () => isPrime(17), true],
    ["isPrime(2)", () => isPrime(2), true],
    ["isPrime(91)", () => isPrime(91), false],
    ["isPrime(1)", () => isPrime(1), false],
  ],
  ["primeCount", 1,
    ["primeCount(20)", () => primeCount(20), 8],
    ["primeCount(100)", () => primeCount(100), 25],
  ],
  ["calculator", 1,
    ["calculator(3, 4, \"+\")", () => calculator(3, 4, "+"), 7],
    ["calculator(3, 4, \"-\")", () => calculator(3, 4, "-"), -1],
    ["calculator(3, 4, \"*\")", () => calculator(3, 4, "*"), 12],
    ["calculator(100, 8, \"/\")", () => calculator(100, 8, "/"), 12.5],
    ["calculator(2, 10, \"^\")", () => calculator(2, 10, "^"), 1024],
    ["calculator(1, 2, \"?\")", () => calculator(1, 2, "?"), "Буруу тэмдэг"],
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
