// ============================================
// 1. Explicit Semicolons
// ============================================

let variableOne = 5;
let variableTwo = 10;

console.log("Variable One:", variableOne);
console.log("Variable Two:", variableTwo);

// ============================================
// 2. Automatic Semicolon Insertion (ASI)
// ============================================

// JavaScript can insert semicolons automatically
let firstNumber = 15;
let secondNumber = 25;

console.log("\nFirst Number:", firstNumber);
console.log("Second Number:", secondNumber);

// ============================================
// 3. ASI and the return Statement
// ============================================

// Incorrect: a line break after return
function getValueIncorrectly() {
  return;
  {
    value: 42;
  }
}

// Correct: keep the returned object on the same line
function getValueCorrectly() {
  return {
    value: 42,
  };
}

console.log("\nIncorrect return:", getValueIncorrectly());
console.log("Correct return:", getValueCorrectly());

// ============================================
// 4. Immediately Invoked Function Expression
// ============================================

const message = "Hello, Amirali!";

(function () {
  console.log("\nIIFE output:", message);
})();

// ============================================
// 5. Why Semicolons Matter Before IIFEs
// ============================================

// Avoid this pattern:
// const greeting = "Hello"
// (function () {
//   console.log(greeting);
// })();
//
// JavaScript may interpret the parentheses as part of
// the previous expression, causing a TypeError.

// Use an explicit semicolon to separate the statements.
const greeting = "Hello";

(function () {
  console.log("Greeting:", greeting);
})();

// ============================================
// 6. Multiple Statements on One Line
// ============================================

let a = 10;
let b = 20;
let sum = a + b;

console.log("\nSum:", sum);
