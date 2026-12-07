# Build a Sentence Maker

**Source:** [freeCodeCamp – Build a Sentence Maker](https://www.freecodecamp.org/learn/javascript-v9/#lab-sentence-maker)

**Section:** Variables and Strings  
**Activity:** 06  
**Difficulty:** Beginner  
**Status:** Completed  
**Tests Passed:** 27 / 27

---

## Overview

In this lab, I built a sentence maker that generates two different stories using a reusable sentence template.

The program stores different parts of each story in variables, combines them into complete sentences, and prints both stories to the console.

## Learning Objectives

- Declare variables using `let`.
- Assign and reassign string values.
- Combine strings with template literals.
- Embed variables inside template literals using `${}`.
- Build sentences using a predefined template.
- Log formatted output using `console.log()`.

## Variables

The program uses six variables to store the parts of each story:

| Variable     | Purpose                                  |
| ------------ | ---------------------------------------- |
| `adjective`  | Describes the character                  |
| `noun`       | Identifies the character                 |
| `verb`       | Describes an action                      |
| `place`      | Specifies where the character lives      |
| `adjective2` | Describes the character's nostrils       |
| `noun2`      | Identifies the character's favorite food |

## Story Template

Both stories follow the same template:

```text
Once upon a time, there was a(n) [adjective] [noun] who loved to eat [noun2]. The [noun] lived in a [place] and had [adjective2] nostrils that blew fire when it was [verb].
```

## Implementation

1. Declare six variables using `let`.
2. Assign string values to all six variables.
3. Build the first story and store it in `firstStory`.
4. Print the first story with the required `First story:` prefix.
5. Reassign all six variables with new string values.
6. Build the second story and store it in `secondStory`.
7. Print the second story with the required `Second story:` prefix.
8. Ensure the two stories are different.

## Example Output

```text
First story: Once upon a time, there was a(n) magical dragon who loved to eat chocolate. The dragon lived in a enchanted forest and had enormous nostrils that blew fire when it was dancing.

Second story: Once upon a time, there was a(n) tiny unicorn who loved to eat cupcakes. The unicorn lived in a rainbow valley and had sparkly nostrils that blew fire when it was singing.
```

## Key Concepts

### 1. Variable Reassignment

Variables declared with `let` can be assigned new values:

```js
let character = "dragon";

character = "unicorn";

console.log(character); // unicorn
```

### 2. Template Literals

Template literals use backticks instead of quotation marks. They allow variables and expressions to be embedded directly inside strings:

```js
let name = "Amirali";

let message = `Hello, ${name}!`;

console.log(message);
```

### 3. String Interpolation

The `${}` syntax inserts the value of a variable into a template literal:

```js
let adjective = "magical";
let noun = "dragon";

let description = `A ${adjective} ${noun}`;

console.log(description); // A magical dragon
```

### 4. Reusing a Template

The same sentence structure can generate different results by changing the values stored in variables.

---

## Completion Checklist

- [x] Declared all six variables using `let`.
- [x] Assigned string values to all variables.
- [x] Declared `firstStory`.
- [x] Created the first story using the required template.
- [x] Logged the first story with the correct prefix.
- [x] Reassigned all six variables.
- [x] Declared `secondStory`.
- [x] Created the second story using the same template.
- [x] Logged the second story with the correct prefix.
- [x] Verified that both stories are different.
- [x] Passed all 27 freeCodeCamp tests.

**Result:** Successfully completed the Build a Sentence Maker lab.
