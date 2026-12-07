# Understanding Code Clarity

**Source:** [freeCodeCamp – Understanding Code Clarity](https://www.freecodecamp.org/learn/javascript-v9/#lecture-understanding-code-clarity)

**Section:** Variables and Strings

**Activity:** 03 - Understanding Code Clarity

---

## 1. What Is the Role of Semicolons in JavaScript, and Programming in General?

A **semicolon (`;`)** is used to mark the end of a statement in JavaScript.

A statement is not necessarily the same as a line of code:

- A statement can span multiple lines.
- Multiple statements can appear on one line.

### Explicit Semicolons

```javascript
let variableOne = 5;
let variableTwo = 10;
```

The semicolons explicitly mark the end of each statement.

### Automatic Semicolon Insertion (ASI)

JavaScript has a feature called **Automatic Semicolon Insertion (ASI)**. It allows certain statements to work without explicitly written semicolons.

```javascript
let variableOne = 5;
let variableTwo = 10;
```

JavaScript can interpret these as two separate declarations.

However, ASI does not simply insert a semicolon after every line break.

### A Common ASI Problem: return

Consider this example:

```javascript
function getValue() {
  return;
  {
    value: 42;
  }
}

console.log(getValue()); // undefined
```

Because of the line break immediately after `return`, JavaScript inserts a semicolon there.

The function effectively behaves like this:

```javascript
function getValue() {
  return;
  {
    value: 42;
  }
}
```

The object is never returned.

**Correct version:**

```javascript
function getValue() {
  return {
    value: 42,
  };
}

console.log(getValue()); // { value: 42 }
```

### Another ASI Problem: Immediately Invoked Function Expressions (IIFEs)

An **Immediately Invoked Function Expression (IIFE)** is a function expression that executes immediately after it is defined.

```javascript
const message = "Hello";

(function () {
  console.log(message);
})();
```

Without a semicolon after the declaration, JavaScript can interpret the following parentheses as part of the preceding expression, causing an error.

Using an explicit semicolon separates the statements.

### Semicolons in Other Programming Languages

Semicolons are also commonly used in languages such as:

- C
- C++
- Java

Their exact rules vary by language.

A **compiler** translates source code into another form, such as machine code, bytecode, or an intermediate representation. Compilation does not necessarily produce a standalone executable file.

### Why Use Semicolons?

Using semicolons consistently can:

- Make statement boundaries easier to recognize.
- Improve code readability.
- Prevent subtle errors involving ASI.
- Make code easier to maintain.

### Knowledge Check

**1. What is the primary role of a semicolon in JavaScript?**

- To separate variables.
- **To mark the end of a statement.**
- To create comments.
- To denote the start of a function.

**2. What can happen if semicolons are omitted in JavaScript code?**

- The code will not run at all.
- The JavaScript engine will always add semicolons correctly.
- **It can lead to unexpected behavior due to Automatic Semicolon Insertion.**
- It will automatically correct syntax errors.

**3. Why is it beneficial to use semicolons explicitly?**

- To increase execution speed.
- **To improve code readability and prevent subtle errors.**
- To add comments.
- To change the way variables are declared.

---

## 2. What Are Comments in JavaScript, and When Should You Use Them?

**Comments** are notes written inside source code to provide context or explanations for developers.

The JavaScript engine ignores comments when executing code.

JavaScript supports two main types of comments:

- Single-line comments
- Multi-line comments

### Single-Line Comments

Single-line comments begin with two forward slashes (`//`).

```javascript
// This is a single-line comment

const name = "Amirali";
console.log(name);
```

They are useful for short explanations or clarifications.

### Real-World Example

```javascript
// This is to allow English to build without having to download the i18n files.
// It fails when trying to resolve the i18n-curriculum path if they don't exist.
const curriculumLocale = process.env.CURRICULUM_LOCALE ?? "english";
```

The comments explain why the code exists and provide useful context for other developers.

### Multi-Line Comments

Multi-line comments begin with `/*` and end with `*/`.

```javascript
/*
  This is a multi-line comment.
  It can contain several lines of text.
  It is useful for longer explanations.
*/

const language = "JavaScript";
```

### Real-World Example

```javascript
/*
  Since there can be more than one way to complete a certification,
  we need a certification field to track which certification this belongs to.
*/

const certification = "responsive-web-design";
```

Multi-line comments are useful for explaining larger sections of code or providing detailed context.

### Avoid Over-Commenting

Comments should make code easier to understand, not clutter it.

**Unnecessary comments:**

```javascript
// Create a variable called price.
// Assign the number 10 to price.
const price = 10;
```

The code is already clear, so these comments add no meaningful information.

**Better approach:**

```javascript
const price = 10;
```

### Good Commenting Practices

- Explain why code exists when the reason is not obvious.
- Provide useful context for other developers.
- Use comments to document important decisions.
- Avoid commenting on every line.
- Do not use comments as a substitute for clear code.
- Refactor confusing code instead of simply adding comments to explain it.

### Knowledge Check

**1. Which syntax correctly creates a single-line comment?**

- `<!-- This is a comment -->`
- `/* This is a comment */`
- **`// This is a comment`**
- `# This is a comment`

**2. When would you use a multi-line comment?**

- When disabling a line of code temporarily.
- When writing a brief explanation about a variable.
- **When explaining a large section of code or providing detailed information.**
- When writing HTML comments.

**3. Which is a good commenting practice?**

- Comment every single line of code.
- **Use comments to provide context and leave notes for yourself and other developers.**
- Explain even the simplest code.
- Avoid comments altogether.

---

## Key Takeaways

- Semicolons mark the end of JavaScript statements.
- JavaScript supports Automatic Semicolon Insertion (ASI).
- ASI does not handle every situation as a developer might expect.
- A line break after `return` can cause an unexpected `undefined` result.
- Semicolons help separate statements, especially before IIFEs.
- Comments are ignored during JavaScript execution.
- `//` creates a single-line comment.
- `/* ... */` creates a multi-line comment.
- Good comments explain why code exists rather than repeating what the code already says.
- Refactoring confusing code is better than relying on excessive comments.

---

## Activity Checklist

- [ ] Understand the role of semicolons.
- [ ] Understand Automatic Semicolon Insertion.
- [ ] Recognize common ASI problems.
- [ ] Understand the purpose of IIFEs.
- [ ] Create single-line comments.
- [ ] Create multi-line comments.
- [ ] Identify unnecessary comments.
- [ ] Practice writing clear and maintainable code.
- [ ] Complete all knowledge-check questions.
- [ ] Run and experiment with the example files.

**Status:** Not Started
