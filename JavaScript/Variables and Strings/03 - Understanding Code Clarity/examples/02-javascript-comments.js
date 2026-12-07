// ============================================
// 1. Single-Line Comments
// ============================================

// This is a single-line comment.
const name = "Amirali";

console.log("Name:", name);

// ============================================
// 2. Multi-Line Comments
// ============================================

/*
  This is a multi-line comment.

  It can contain:
  - Multiple lines
  - Explanations
  - Notes for developers
*/

const language = "JavaScript";

console.log("Language:", language);

// ============================================
// 3. Comments Providing Context
// ============================================

const userAge = 25;

// The user must be at least 18 years old.
const isAdult = userAge >= 18;

console.log("Is adult:", isAdult);

// ============================================
// 4. Unnecessary Comments
// ============================================

// Unnecessary:
// Create a variable called price.
// Assign 100 to the variable.
const price = 100;

// Better: the code is already self-explanatory.
console.log("Price:", price);

// ============================================
// 5. Temporarily Disabling Code
// ============================================

// console.log("This message is temporarily disabled.");

console.log("This message is active.");

// ============================================
// 6. Comments Can Explain Why
// ============================================

// Convert the price from dollars to cents.
const priceInCents = price * 100;

console.log("Price in cents:", priceInCents);
