# Introduction to JavaScript

**Source:** [freeCodeCamp – Introduction to JavaScript](https://www.freecodecamp.org/learn/javascript-v9/#lecture-introduction-to-javascript)

**Curriculum:** JavaScript  
**Section:** Variables and Strings  
**Activity:** 01  
**Type:** Theory

---

## 1. What Is JavaScript, and How Does It Work with HTML and CSS?

JavaScript is a powerful programming language that brings interactivity and dynamic behavior to websites.

HTML and CSS have different responsibilities:

- **HTML:** Defines the structure and content of a webpage.
- **CSS:** Controls the appearance and styling of webpage elements.
- **JavaScript:** Adds interactive functionality and dynamic behavior.

JavaScript enables functionality such as handling user input, animating elements, responding to button clicks, submitting forms, and building complete web applications.

### Example: HTML, CSS, and JavaScript Working Together

```html
<!DOCTYPE html>
<html>
  <head>
    <style>
      h1 {
        color: green;
      }
    </style>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <button onclick="alert('Button clicked!')">Click me</button>
  </body>
</html>
```

**Explanation:**

- HTML defines the heading (`h1`) and button elements.
- CSS makes the heading text green.
- JavaScript displays an alert message when the button is clicked.

### Key Takeaway

HTML provides structure, CSS adds styling, and JavaScript enables behavior, creating a complete and interactive web experience.

### Knowledge Check

**1. What role does JavaScript play in web development compared to HTML and CSS?**

- [ ] JavaScript provides structure to the webpage and ensures that your code is free of errors.
- [ ] JavaScript provides the styles for the webpage and automatically formats your code.
- [x] JavaScript provides interactive functionality and dynamic behavior for the webpage.
- [ ] JavaScript is only used to create advanced animations for web applications.

**2. How does JavaScript typically interact with HTML and CSS on a webpage?**

- [ ] JavaScript adds more styles to the CSS file and more elements to the HTML file.
- [ ] JavaScript creates a new version of HTML for the page so your HTML code will run faster.
- [x] JavaScript interacts with the page to change content and styles dynamically.
- [ ] JavaScript only works in the back-end and is rarely used in the front-end.

**3. Which of the following is true about the relationship between JavaScript, HTML, and CSS?**

- [ ] HTML is a programming language and CSS is a stylesheet language, while JavaScript is a markup language.
- [x] HTML is a markup language and CSS is a stylesheet language, while JavaScript is a programming language.
- [ ] JavaScript can replace HTML and CSS.
- [ ] JavaScript does not work with HTML and CSS.

---

## 2. What Is a Data Type, and What Are the Different Data Types in JavaScript?

A **data type** describes the kind of value stored or used in a program, such as a number, text, or Boolean value.

A **variable** is a named container that stores a value, allowing you to reference and manipulate that value throughout your code.

For example, consider these mathematical variables:

```text
x = 2
y = 4

x + y
```

Programming uses a similar concept. You can create variables, assign values to them, and perform operations using those values.

Data types help JavaScript understand what kind of data it is working with.

### 2.1. Numbers

The `Number` data type represents both integers and floating-point numbers.

**Integers** are whole numbers, including positive and negative values.

```javascript
// Examples of integers
console.log(3);
console.log(5);
console.log(-67);
```

**Floating-point numbers** contain decimal points.

```javascript
// Examples of floating-point numbers
console.log(3.14);
console.log(7.2);
console.log(-14.5);
```

**Note:** `console.log()` outputs information to the browser's developer console, which is useful for debugging and inspecting code.

The `//` symbols introduce single-line comments. Comments are ignored when JavaScript executes the code.

### 2.2. Strings

A **String** is a sequence of characters (text) enclosed in quotation marks.

Strings can use double quotes:

```javascript
console.log("I love to code!");
```

Or single quotes:

```javascript
console.log("I love to code!");
```

Strings are commonly used for names, labels, messages, and other textual information.

### 2.3. Booleans

A **Boolean** represents one of two possible values:

- `true`
- `false`

For example, a website might check whether a user is logged in.

- If the user is logged in (`true`), display the dashboard.
- Otherwise (`false`), display the login page.

### 2.4. Undefined and Null

JavaScript also has two special primitive values: `undefined` and `null`.

**undefined**

Indicates that a variable has been declared but has not yet been assigned a value.

**null**

Represents an intentional absence of a value.

These values are different and serve different purposes.

### 2.5. Objects

An **Object** is a collection of key-value pairs.

```javascript
{
  name: "Alice",
  age: 30
};
```

Objects are useful for grouping related information together.

### 2.6. Symbols

A **Symbol** is a special primitive data type used to create unique identifiers.

```javascript
Symbol("mySymbol");
```

Each call to `Symbol()` creates a unique value, even when the descriptions are identical.

### 2.7. BigInt

**BigInt** is used to represent integers larger than the maximum safe integer supported by the regular `Number` type.

```javascript
1234567890123456789012345678901234567890n;
```

The `n` suffix indicates that the value is a BigInt.

### JavaScript Primitive Data Types

JavaScript has seven primitive data types:

| Data Type | Description                  | Example         |
| --------- | ---------------------------- | --------------- |
| String    | Textual data                 | `"Hello!"`      |
| Number    | Numeric values               | `42`, `3.14`    |
| Boolean   | Logical values               | `true`, `false` |
| Undefined | Unassigned value             | `undefined`     |
| Null      | Intentional absence of value | `null`          |
| Symbol    | Unique identifier            | `Symbol("id")`  |
| BigInt    | Arbitrarily large integers   | `123456789n`    |

Objects are non-primitive data types.

### Knowledge Check

**1. Which of the following is a string data type?**

- [x] `"Hello!"`
- [ ] `42`
- [ ] `false`
- [ ] `null`

**2. What data type represents a value that is either true or false?**

- [ ] Number
- [ ] String
- [x] Boolean
- [ ] undefined

**3. If a variable has been declared but not assigned a value, what is its data type?**

- [ ] String
- [ ] Number
- [x] undefined
- [ ] null

---

## 3. What Are Variables, and What Are Guidelines for Naming JavaScript Variables?

### 3.1. What Are Variables?

Variables act as containers for storing data that can be accessed and modified throughout a program.

You can think of variables as boxes holding values. They allow you to store information such as numbers and text and reference those values whenever needed.

### 3.2. Declaring a Variable with `let`

One way to declare a variable in JavaScript is by using the `let` keyword.

```javascript
let age;
```

Here, the variable `age` has been declared but has not been assigned a value.

Its value is therefore `undefined`.

```javascript
let age;

console.log(age); // undefined
```

### 3.3. Assigning a Value to a Variable

To assign a value to a variable, use the assignment operator (`=`).

```javascript
let age = 25;

console.log(age); // 25
```

The assignment operator assigns a value to a variable. It is not the same as an equality comparison.

### 3.4. Reassigning Variable Values

**Initialization** is the process of assigning an initial value to a variable.

**Reassignment** means giving a new value to a variable that already exists.

```javascript
let age = 25;

console.log(age); // 25

age = 30;

console.log(age); // 30
```

The variable `age` now holds the value `30`.

You do not need to use `let` again when reassigning an already-declared variable.

Reassignment is useful when values change during program execution, such as updating a player's score in a game.

### 3.5. Naming Variables

Variable names should describe the information they represent.

Descriptive names improve code readability and make programs easier to understand and maintain.

**Bad variable names:**

```javascript
let x = 10;
let y = "John";
```

**Better variable names:**

```javascript
let age = 10;
let playerName = "John";
```

### 3.6. Rules for Variable Names

JavaScript variable names must follow specific rules.

**Rule 1: Valid starting characters**

A variable name must begin with:

- A letter (`a-z`, `A-Z`)
- An underscore (`_`)
- A dollar sign (`$`)

It cannot start with a number.

```javascript
// Valid variable names
let age;
let _score;
let $total;

// Invalid variable name
// let 1stPlace;
```

**Rule 2: Case sensitivity**

JavaScript variable names are case-sensitive.

Therefore, `age` and `Age` represent two different variables.

```javascript
let age = 25;
let Age = 30;

console.log(age); // 25
console.log(Age); // 30
```

**Rule 3: Use camelCase**

`camelCase` is a common JavaScript naming convention.

The first word starts with a lowercase letter, and each subsequent word begins with an uppercase letter.

```javascript
let thisIsCamelCase;
let anotherExampleVariable;
let freeCodeCampStudents;
```

**Rule 4: Avoid reserved keywords**

Certain words are reserved by JavaScript and cannot be used as variable names.

Examples include:

- `let`
- `const`
- `function`
- `return`

**Rule 5: Avoid unsupported special characters**

Avoid characters such as `!` and `@` in variable names.

Use letters, numbers, underscores, and dollar signs.

### Knowledge Check

**1. Which keyword would you use to declare a variable in JavaScript when you plan to update its value later?**

- [ ] set
- [x] let
- [ ] declare
- [ ] variable

**2. Which of the following is a valid variable name in JavaScript?**

- [ ] `1stPlace`
- [ ] `total-score!`
- [x] `player1Score`
- [ ] `const`

**3. Why is it important to use descriptive names for your variables?**

- [ ] It's required by JavaScript.
- [x] Descriptive names make your code easier to understand and maintain.
- [ ] Descriptive names make the code run faster.
- [ ] Descriptive names allow you to avoid using `let`.

---

## 4. How Do `let` and `const` Work Differently When It Comes to Variable Declaration, Assignment, and Reassignment?

In modern JavaScript, `let` and `const` are the preferred keywords for declaring variables.

They differ in how they handle declaration, initialization, and reassignment.

### 4.1. The `let` Keyword

The `let` keyword declares variables whose values can be reassigned later.

```javascript
let score = 10;

console.log(score); // 10

score = 20;

console.log(score); // 20
```

The variable `score` initially holds `10` and is later updated to `20`.

Use `let` when you expect a variable's value to change during program execution.

### 4.2. The `const` Keyword

The `const` keyword declares variables that cannot be reassigned after initialization.

```javascript
const maxScore = 100;

console.log(maxScore); // 100
```

Attempting to reassign the variable causes an error:

```javascript
const maxScore = 100;

maxScore = 200; // TypeError
```

Use `const` for values that should not be reassigned, such as configuration settings or fixed values.

**Important:** `const` prevents reassignment of the variable binding. It does not make objects or arrays completely immutable.

### 4.3. Declaration and Initialization

A `let` variable can be declared without immediately assigning a value.

```javascript
let age;

console.log(age); // undefined

age = 25;

console.log(age); // 25
```

However, a `const` variable must be initialized when it is declared.

```javascript
// Invalid
const age; // SyntaxError
```

### 4.4. Redeclaration

Variables declared with `let` or `const` cannot be redeclared within the same scope.

For example:

```javascript
let age = 25;

let age = 90; // SyntaxError
```

The same restriction applies to `const`.

```javascript
const age = 25;

const age = 90; // SyntaxError
```

However, reassignment of a `let` variable is allowed:

```javascript
let age = 25;

age = 90; // Valid
```

### 4.5. The `var` Keyword

JavaScript also provides the `var` keyword for declaring variables.

However, `var` is generally not recommended in modern JavaScript because it has function scope rather than block scope.

This wider scope can lead to unexpected behavior.

For modern JavaScript development:

- Use `const` by default.
- Use `let` when reassignment is necessary.
- Avoid `var` in new code unless there is a specific reason to use it.

### Comparison: `let` vs. `const` vs. `var`

| Feature                             | `let` | `const` | `var`        |
| ----------------------------------- | ----- | ------- | ------------ |
| Can be reassigned                   | Yes   | No      | Yes          |
| Can be redeclared in the same scope | No    | No      | Yes          |
| Must be initialized at declaration  | No    | Yes     | No           |
| Scope                               | Block | Block   | Function     |
| Recommended for modern code         | Yes   | Yes     | Generally no |

### Knowledge Check

**1. What happens if you try to reassign a value to a variable declared with `const`?**

- [ ] The value will change without issue.
- [ ] The original value will be updated, but a warning will be issued.
- [x] An error will be thrown because `const` variables cannot be reassigned.
- [ ] The new value will be ignored, and the original value will stay the same.

**2. Which of the following is the correct way to assign the number 100 to a constant named `maxScore`?**

- [ ] `const maxScore === 100;`
- [x] `const maxScore = 100;`
- [ ] `const maxScore <= 100;`
- [ ] `const maxScore == 100;`

**3. Can you declare a `const` variable without assigning it a value?**

- [ ] Yes, but you must assign a value later.
- [x] No, `const` variables must be initialized at the time of declaration.
- [ ] Yes, but you can only assign a number as the initial value.
- [ ] No, `const` variables must be declared and reassigned in the same line.

---

## 5. Summary

In this activity, we covered four foundational JavaScript concepts.

1. **JavaScript and Web Development:** JavaScript adds interactivity and dynamic behavior to webpages alongside HTML and CSS.
2. **Data Types:** JavaScript supports seven primitive data types: String, Number, Boolean, Undefined, Null, Symbol, and BigInt. Objects are non-primitive.
3. **Variables:** Variables store values and can be declared, initialized, and reassigned. Descriptive names and camelCase improve readability.
4. **Variable Declaration:** `let` allows reassignment, while `const` prevents reassignment. Both are block-scoped and cannot be redeclared in the same scope.

### Important Concepts to Remember

| Concept         | Key Point                           |
| --------------- | ----------------------------------- |
| HTML            | Defines webpage structure           |
| CSS             | Styles webpage elements             |
| JavaScript      | Adds functionality and behavior     |
| Data Type       | Describes the kind of value         |
| Variable        | Named storage for a value           |
| `let`           | Reassignable variable               |
| `const`         | Non-reassignable variable           |
| `var`           | Older variable declaration keyword  |
| `undefined`     | Value not assigned                  |
| `null`          | Intentional absence of value        |
| camelCase       | Common JavaScript naming convention |
| `console.log()` | Outputs information to the console  |

---

## Activity Completion

- [ ] Read all four theory lessons.
- [ ] Understand the code examples.
- [ ] Complete all 12 knowledge-check questions.
- [ ] Review the key concepts.

**Next Activity:** 02 - Introduction to Strings
