// Creating strings
let singleQuotes = "This is a string";
let doubleQuotes = "This is also a string";

console.log("Single quotes:", singleQuotes);
console.log("Double quotes:", doubleQuotes);

// Strings are immutable
let developer = "Jessica";

console.log("\nOriginal string:", developer);

// This does not modify the string
developer[0] = "M";

console.log("After attempting to change the first character:", developer);

// Reassigning the variable creates a new string value
developer = "Quincy";

console.log("After reassignment:", developer);

// Strings are case-sensitive
let language = "JavaScript";

console.log("\nLanguage:", language);
console.log("Same spelling, different case:", language === "javascript");
