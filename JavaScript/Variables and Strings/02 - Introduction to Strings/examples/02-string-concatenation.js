// 1. Concatenation with the + operator
let firstName = "John";
let lastName = "Doe";

let fullName = firstName + " " + lastName;

console.log("Full name:", fullName);

// Missing space example
let incorrectFullName = firstName + lastName;

console.log("Without a space:", incorrectFullName);

// 2. Appending with the += operator
let greeting = "Hello";

greeting += ", John!";

console.log("\nGreeting:", greeting);

// Building a string step by step
let message = "Welcome";

message += " to";
message += " JavaScript";
message += "!";

console.log("Complete message:", message);

// 3. Concatenation with concat()
let str1 = "Hello";
let str2 = "World";

let result = str1.concat(" ", str2);

console.log("\nConcat result:", result);

// concat() does not modify the original strings
console.log("Original str1:", str1);
console.log("Original str2:", str2);
