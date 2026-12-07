// 1. Number
console.log("NUMBER:");
console.log(42);
console.log(3.14);
console.log(-67);

// 2. String
console.log("\nSTRING:");
console.log("Hello, World!");
console.log("I love JavaScript!");

// 3. Boolean
console.log("\nBOOLEAN:");
console.log(true);
console.log(false);

// 4. Undefined
console.log("\nUNDEFINED:");
let username;
console.log(username);

// 5. Null
console.log("\nNULL:");
let selectedUser = null;
console.log(selectedUser);

// 6. Object
console.log("\nOBJECT:");
const user = {
  name: "Alice",
  age: 30,
};
console.log(user);

// 7. Symbol
console.log("\nSYMBOL:");
const uniqueId = Symbol("userId");
console.log(uniqueId);

// 8. BigInt
console.log("\nBIGINT:");
const hugeNumber = 123456789012345678901234567890n;
console.log(hugeNumber);

// Checking data types
console.log("\nTYPE CHECKING:");
console.log(typeof 42);
console.log(typeof "Hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null); // object (historical JavaScript behavior)
console.log(typeof user);
console.log(typeof uniqueId);
console.log(typeof hugeNumber);
