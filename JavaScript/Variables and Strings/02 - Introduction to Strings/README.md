# Introduction to Strings

**Source:** [freeCodeCamp – Introduction to Strings](https://www.freecodecamp.org/learn/javascript-v9/#lecture-introduction-to-strings)

**Section:** Variables and Strings

**Activity:** 02 - Introduction to Strings

---

## 1. What Is a String in JavaScript, and What Is String Immutability?

A **string** is a sequence of characters used to represent text data. Strings are one of JavaScript's primitive data types.

Strings can be created using either single quotes (`'`) or double quotes (`"`).

### Creating Strings

```javascript
let singleQuotes = "This is a string";
console.log(singleQuotes);

let doubleQuotes = "This is also a string";
console.log(doubleQuotes);
```

Both quotation styles are valid, but the opening and closing quotation marks must match.

```javascript
// Incorrect: SyntaxError
const improperStr = "Do not do this';
```

### String Immutability

Strings in JavaScript are **immutable**, meaning their characters cannot be changed directly after the string is created.

```javascript
let developer = "Jessica";

// This does not change the string
developer[0] = "M";

console.log(developer); // Jessica
```

To change the value, assign a completely new string to the variable:

```javascript
let developer = "Jessica";

console.log(developer); // Jessica

developer = "Quincy";

console.log(developer); // Quincy
```

The variable can be reassigned because it was declared with `let`. The original string itself was not modified.

### Knowledge Check

**1. Which syntax correctly creates a string in JavaScript?**

- `const str = <this is a string>`
- `const str = [this is a string]`
- **`const str = "this is a string"`**
- `const str = //this is a string//`

**2. What happens if a string starts with a single quote and ends with a double quote?**

- It creates a valid string.
- **It will throw a syntax error.**
- It creates a string with both quotes.
- It will be ignored by the JavaScript interpreter.

**3. Why are strings considered immutable in JavaScript?**

- You cannot create strings using variables.
- **Once a string is created, you cannot change its characters directly.**
- Strings can only be created using literals.
- You can change strings, but only through global variables.

---

## 2. What Is String Concatenation, and How Can You Concatenate Strings with Variables?

**String concatenation** is the process of joining multiple strings together.

JavaScript provides several ways to concatenate strings:

- `+` operator
- `+=` operator
- `concat()` method

### The + Operator

The `+` operator joins strings and variables containing string values.

```javascript
let firstName = "John";
let lastName = "Doe";

let fullName = firstName + " " + lastName;

console.log(fullName); // John Doe
```

Remember to include spaces where necessary.

```javascript
let firstName = "John";
let lastName = "Doe";

let fullName = firstName + lastName;

console.log(fullName); // JohnDoe
```

### The += Operator

The `+=` operator appends additional text to an existing string variable.

```javascript
let greeting = "Hello";

greeting += ", John!";

console.log(greeting); // Hello, John!
```

Because strings are immutable, this creates a new string and assigns it back to `greeting`.

### The concat() Method

The `concat()` method joins strings together.

```javascript
let str1 = "Hello";
let str2 = "World";

let result = str1.concat(" ", str2);

console.log(result); // Hello World
```

A **function** is a reusable block of code that performs a task. A **method** is a function associated with an object.

### Choosing a Concatenation Method

| Method     | Common use                             |
| ---------- | -------------------------------------- |
| `+`        | Simple string concatenation            |
| `+=`       | Appending text to an existing variable |
| `concat()` | Joining strings using a string method  |

### Knowledge Check

**1. What is the primary use of the + operator in string concatenation?**

- To compare two strings.
- **To join two or more strings together.**
- To check if two strings are equal.
- To remove characters from a string.

**2. Which is the correct way to concatenate strings using +=?**

- `greeting -= " there!"`
- `greeting =+ " there!"`
- **`greeting += " there!"`**
- `greeting == " there!"`

**3. Which is the correct method to concatenate multiple strings?**

- `concatenate()`
- **`concat()`**
- `concatenating()`
- `concats()`

---

## 3. What Is console.log() Used For, and How Does It Work?

`console.log()` is a JavaScript method used to display messages and values in the browser's developer console.

It is commonly used for:

- Debugging code.
- Inspecting variable values.
- Checking whether code is running correctly.
- Understanding how a program behaves.

### Logging a Message

```javascript
console.log("Hello, world!");
```

### Logging a Variable

```javascript
let num = 5;

console.log(num); // 5
```

### Combining Strings and Variables

```javascript
let name = "Alice";

console.log("Hello, " + name + "!"); // Hello, Alice!
```

### Logging Multiple Values

You can pass multiple values to `console.log()` separated by commas.

```javascript
let name = "Alice";
let age = 25;

console.log("Name:", name, "Age:", age);
// Name: Alice Age: 25
```

### Knowledge Check

**1. What does console.log() do in JavaScript?**

- It audits your code for errors and displays the results in the browser console.
- **It is used to log data and display the output in the browser console.**
- It stores values in a database as well as the browser console.
- It changes HTML content and shows the changes in the browser console.

**2. What will be logged to the console?**

```javascript
const age = 10;
console.log(age);
```

- **10**
- `"10"`
- `age`
- `"age"`

**3. Why is console.log() helpful when building web applications?**

- It checks application performance.
- **It helps developers debug and inspect values or expressions during development.**
- It checks for linting errors.
- It ensures JavaScript follows best practices.

---

## Key Takeaways

- Strings represent text and are primitive data types.
- Strings can use single or double quotation marks.
- Opening and closing quotation marks must match.
- Strings are immutable: their characters cannot be changed directly.
- Variables declared with `let` can be reassigned to new strings.
- String concatenation joins strings together.
- The `+`, `+=`, and `concat()` approaches can concatenate strings.
- `console.log()` displays values in the developer console and is useful for debugging.

---

## Activity Checklist

- [ ] Understand JavaScript strings.
- [ ] Understand string immutability.
- [ ] Create strings using single and double quotes.
- [ ] Concatenate strings using `+`.
- [ ] Append strings using `+=`.
- [ ] Use the `concat()` method.
- [ ] Use `console.log()` to inspect values.
- [ ] Complete all knowledge-check questions.
- [ ] Run and experiment with the example files.

**Status:** Not Started
