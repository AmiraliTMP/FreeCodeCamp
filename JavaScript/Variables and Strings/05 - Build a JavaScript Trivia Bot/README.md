# Build a JavaScript Trivia Bot

**Source:** [freeCodeCamp – Build a JavaScript Trivia Bot](https://www.freecodecamp.org/learn/javascript-v9/#lab-javascript-trivia-bot)

**Section:** Variables and Strings

**Activity:** 05 - Build a JavaScript Trivia Bot

**Type:** Lab

---

## Lab Objective

Build a JavaScript trivia bot that introduces itself, shares its favorite programming language, tells three fun facts, and says goodbye.

## Complete Solution

```javascript
console.log("Hello! I'm your coding fun fact guide!");

let botName = "MrRobot";
let botLocation = "CodeWorld";
let favoriteLanguage = "JavaScript";

console.log("My name is " + botName + " and I live on " + botLocation + ".");

console.log("My favorite programming language is " + favoriteLanguage + ".");

let codingFact = favoriteLanguage + " was created in 1995.";
console.log(codingFact);

codingFact =
  favoriteLanguage + " is widely used to build interactive websites.";
console.log(codingFact);

codingFact =
  favoriteLanguage + " can run in browsers and on servers using Node.js.";
console.log(codingFact);

console.log(
  "It was fun sharing these facts with you. Goodbye! - " +
    botName +
    " from " +
    botLocation +
    ".",
);
```

## Concepts Practiced

### 1. Declaring Variables

```javascript
let botName = "MrRobot";
let botLocation = "CodeWorld";
let favoriteLanguage = "JavaScript";
```

Variables store information that the bot uses in its messages.

### 2. String Concatenation

```javascript
console.log("My name is " + botName + " and I live on " + botLocation + ".");
```

The `+` operator combines strings with variable values.

### 3. Declaring and Reassigning a Variable

```javascript
let codingFact = favoriteLanguage + " was created in 1995.";

codingFact =
  favoriteLanguage + " is widely used to build interactive websites.";

codingFact =
  favoriteLanguage + " can run in browsers and on servers using Node.js.";
```

The `let` keyword allows `codingFact` to receive new values throughout the program.

### 4. Using Variables Multiple Times

The `favoriteLanguage` variable is reused in all three facts. This makes the code easier to update if the bot's favorite language changes.

### 5. Displaying Output

```javascript
console.log(codingFact);
```

Each call displays the current value of `codingFact`.

## Expected Output

```text
Hello! I'm your coding fun fact guide!
My name is MrRobot and I live on CodeWorld.
My favorite programming language is JavaScript.
JavaScript was created in 1995.
JavaScript is widely used to build interactive websites.
JavaScript can run in browsers and on servers using Node.js.
It was fun sharing these facts with you. Goodbye! - MrRobot from CodeWorld.
```

## User Story Checklist

- [x] Display the greeting message.
- [x] Declare `botName` as a string.
- [x] Declare `botLocation` as a string.
- [x] Declare `favoriteLanguage` as a string.
- [x] Display the bot's name and location.
- [x] Display the favorite programming language.
- [x] Declare `codingFact` using `let`.
- [x] Include `favoriteLanguage` in the first fact.
- [x] Log the first fact.
- [x] Reassign `codingFact` with a second fact.
- [x] Log the second fact.
- [x] Reassign `codingFact` with a third fact.
- [x] Log the third fact.
- [x] Display the farewell message.

## Learning Objectives

- Practice declaring string variables.
- Practice string concatenation.
- Understand variable reassignment with `let`.
- Reuse variables in multiple expressions.
- Build a complete console-based JavaScript program.

**Status:** Completed
