# Build a Greeting Bot

**Source:** [freeCodeCamp – Build a Greeting Bot](https://www.freecodecamp.org/learn/javascript-v9/#workshop-greeting-bot)

**Section:** Variables and Strings

**Activity:** 04 - Build a Greeting Bot

**Type:** Workshop

---

## Workshop Overview

In this workshop, we build a simple greeting bot using JavaScript variables, strings, string concatenation, and `console.log()`.

The bot introduces itself, shares where it lives, changes its nickname, and talks about its favorite subject.

## Original Workshop Code

```javascript
console.log("Hi there!");
console.log("I am excited to talk to you.");

let bot;
bot = "teacherBot";

let botLocation = "the universe";

console.log("Allow me to introduce myself.");

const botIntroduction = "My name is " + bot + ".";
console.log(botIntroduction);

const botLocationSentence = "I live in " + botLocation + ".";
console.log(botLocationSentence);

bot = "professorBot";

const nicknameIntroduction = "My nickname is " + bot + ".";
console.log(nicknameIntroduction);

bot = "awesomeTeacherBot";

const newNicknameGreeting =
  "I love my nickname but I wish people would call me " + bot + ".";
console.log(newNicknameGreeting);

const favoriteSubject = "Computer Science";

const favoriteSubjectSentence =
  "My favorite subject is " + favoriteSubject + ".";
console.log(favoriteSubjectSentence);

console.log("Well, it was nice to talk to you. Have a nice day!");
```

## Concepts Practiced

### 1. Declaring and Assigning Variables

```javascript
let bot;
bot = "teacherBot";
```

A variable can be declared first and assigned a value later when using `let`.

### 2. String Variables

```javascript
let botLocation = "the universe";
const favoriteSubject = "Computer Science";
```

Strings store text values.

### 3. String Concatenation

```javascript
const botIntroduction = "My name is " + bot + ".";
```

The `+` operator combines strings and variable values.

### 4. Reassigning Variables

```javascript
bot = "professorBot";
bot = "awesomeTeacherBot";
```

Because `bot` was declared with `let`, its value can be changed.

### 5. Using const

```javascript
const botIntroduction = "My name is " + bot + ".";
```

The `const` keyword declares a variable that cannot be reassigned.

## Expected Output

```text
Hi there!
I am excited to talk to you.
Allow me to introduce myself.
My name is teacherBot.
I live in the universe.
My nickname is professorBot.
I love my nickname but I wish people would call me awesomeTeacherBot.
My favorite subject is Computer Science.
Well, it was nice to talk to you. Have a nice day!
```

## Learning Objectives

- Declare variables using `let` and `const`.
- Assign and reassign variable values.
- Store text using strings.
- Concatenate strings using the `+` operator.
- Display messages using `console.log()`.
- Build a simple program using multiple variables.

## Activity Checklist

- [ ] Complete the Greeting Bot workshop.
- [ ] Understand the original code.
- [ ] Run the example file.
- [ ] Experiment with different bot names.
- [ ] Change the bot's location.
- [ ] Choose a different favorite subject.

**Status:** Not Started
