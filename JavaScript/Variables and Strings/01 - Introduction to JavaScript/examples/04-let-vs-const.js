// 1. Using let
let score = 10;

console.log("Initial score:", score);

score = 20;

console.log("Updated score:", score);

// 2. Using const
const maxScore = 100;

console.log("Maximum score:", maxScore);

// 3. const with objects
const player = {
  name: "Amirali",
  score: 50,
};

// Reassigning object properties is allowed
player.score = 75;

console.log("Updated player:", player);

// 4. const with arrays
const fruits = ["Apple", "Banana"];

fruits.push("Orange");

console.log("Updated fruits:", fruits);

// 5. Block scope
{
  let blockVariable = "Inside block";
  const anotherBlockVariable = "Also inside block";

  console.log(blockVariable);
  console.log(anotherBlockVariable);
}

// The variables above cannot be accessed outside the block.

// 6. Redeclaration examples
let age = 25;

// let age = 30; // SyntaxError

const country = "Iran";

// const country = "Germany"; // SyntaxError

console.log(age);
console.log(country);

// 7. var example (older declaration)
var oldVariable = "Using var";

console.log(oldVariable);
