# Examples – Build a Sentence Maker

This folder contains three implementations of the freeCodeCamp Build a Sentence Maker lab.

## Files

| File                              | Description                                                 |
| --------------------------------- | ----------------------------------------------------------- |
| `sentence-maker.js`               | Original implementation using template literals             |
| `sentence-maker-concatenation.js` | Builds stories using the `+` concatenation operator         |
| `sentence-maker-concat-method.js` | Builds stories using the `String.prototype.concat()` method |

## Run the Examples

Run each implementation independently using Node.js:

```bash
node sentence-maker.js
node sentence-maker-concatenation.js
node sentence-maker-concat-method.js
```

## String Construction Techniques

### 1. Concatenation with `+`

The `+` operator joins strings and variable values together.

```js
let firstName = "Amirali";
let lastName = "TMP";

let fullName = firstName + " " + lastName;

console.log(fullName);
```

### 2. The `concat()` Method

The `concat()` method joins multiple strings and returns a new string.

```js
let firstName = "Amirali";
let lastName = "TMP";

let fullName = firstName.concat(" ", lastName);

console.log(fullName);
```

### 3. Template Literals

Template literals use backticks and `${}` to embed expressions inside strings.

```js
let firstName = "Amirali";
let lastName = "TMP";

let fullName = `${firstName} ${lastName}`;

console.log(fullName);
```

## Experimentation

- Change the story variables and observe the output.
- Compare the readability of the three approaches.
- Try combining more than two strings.
- Experiment with spaces and punctuation.
- Verify that all three implementations produce equivalent stories.
