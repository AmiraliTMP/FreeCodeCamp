# HTML Fundamentals

**Source:** [freeCodeCamp — HTML Fundamentals](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-html-fundamentals)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 08  
**Type:** Theory  
**Status:** Completed

## Overview

This lesson introduces several fundamental HTML concepts that help developers organize webpage content, identify elements, display special characters, and integrate JavaScript into HTML documents.

The topics covered include:

1. The `div` element and semantic HTML.
2. The `id` and `class` attributes.
3. HTML entities and character references.
4. The `script` element and external JavaScript files.

## 1. The `div` Element and Semantic HTML

### What is a `div` element?

The `<div>` element is a generic container used to group other HTML elements.

It has no inherent semantic meaning. It is commonly used when multiple elements need to be grouped together, especially when applying shared CSS styles or manipulating related elements with JavaScript.

Example:

```html
<div class="profile-card">
  <h2>Amirali</h2>
  <p>Frontend Developer</p>
</div>
```

### When should you use `div`?

Use `<div>` when you need a general-purpose container and no more meaningful semantic HTML element is appropriate.

Avoid unnecessary use of `<div>` elements when a semantic element better describes the content.

### What is the `section` element?

The `<section>` element represents a thematic grouping of content, usually with a heading.

Example:

```html
<section>
  <h2>Mammals</h2>
  <p>Mammals are warm-blooded animals.</p>

  <ul>
    <li>Lion</li>
    <li>Elephant</li>
    <li>Dolphin</li>
  </ul>
</section>
```

### `div` vs. `section`

| Element     | Purpose                         | Semantic meaning |
| ----------- | ------------------------------- | ---------------- |
| `<div>`     | Generic grouping of content     | None             |
| `<section>` | Groups related thematic content | Yes              |

Other semantic elements include:

- `<main>` — the dominant content of a document.
- `<header>` — introductory content or navigational aids.
- `<footer>` — footer information.
- `<nav>` — a section containing navigation links.
- `<article>` — self-contained, independently distributable content.
- `<aside>` — content indirectly related to the surrounding content.

## 2. IDs and Classes

HTML elements can have attributes that identify them and make them easier to target with CSS and JavaScript.

### The `id` Attribute

The `id` attribute assigns an identifier to an HTML element.

Example:

```html
<h1 id="title">Movie Review Page</h1>
```

Important rules:

- An ID should be unique within an HTML document.
- An ID must not contain ASCII whitespace.
- IDs can be referenced by CSS and JavaScript.
- IDs can also be used as fragment identifiers in URLs.

In CSS, an ID selector begins with `#`.

```css
#title {
  color: red;
}
```

### The `class` Attribute

The `class` attribute assigns one or more class names to an element.

Unlike IDs, class names can be reused across multiple elements.

Example:

```html
<div class="box red-box"></div>
<div class="box blue-box"></div>
<div class="box red-box"></div>
```

In CSS, a class selector begins with a period (`.`).

```css
.box {
  width: 100px;
  height: 100px;
}

.red-box {
  background-color: red;
}

.blue-box {
  background-color: blue;
}
```

### `id` vs. `class`

| Feature         | `id`                           | `class`                      |
| --------------- | ------------------------------ | ---------------------------- |
| Uniqueness      | Should be unique per document  | Can be reused                |
| Multiple values | One ID value per element       | Multiple class names allowed |
| CSS selector    | `#name`                        | `.name`                      |
| Common use      | Identifying a specific element | Grouping related elements    |

### Important Considerations

Using the same ID more than once can cause unexpected results when styling elements or targeting them with JavaScript.

For reusable styling, classes are generally the better choice.

## 3. HTML Entities

### What are HTML entities?

HTML entities, also known as character references, are sequences of characters used to represent reserved characters or other special characters in HTML.

For example, the browser interprets `<` as the beginning of an HTML tag in normal markup.

If you want to display the actual less-than symbol, use a character reference.

```html
<p>This is an &lt;img /&gt; element.</p>
```

The browser displays:

```text
This is an <img /> element.
```

### Three Types of Character References

**1. Named character references**

These begin with `&` and end with `;`.

Examples:

| Entity   | Character |
| -------- | --------- |
| `&lt;`   | `<`       |
| `&gt;`   | `>`       |
| `&amp;`  | `&`       |
| `&quot;` | `"`       |
| `&apos;` | `'`       |
| `&copy;` | ©         |

**2. Decimal numeric references**

These begin with `&#`, followed by decimal digits, and end with `;`.

Examples:

| Reference | Character |
| --------- | --------- |
| `&#60;`   | `<`       |
| `&#62;`   | `>`       |
| `&#169;`  | ©         |
| `&#174;`  | ®         |

**3. Hexadecimal numeric references**

These begin with `&#x`, followed by hexadecimal digits, and end with `;`.

Examples:

| Reference  | Character |
| ---------- | --------- |
| `&#x3C;`   | `<`       |
| `&#x3E;`   | `>`       |
| `&#x20AC;` | €         |
| `&#x03A9;` | Ω         |

### When should you use HTML entities?

Use character references when:

- Displaying HTML syntax as ordinary text.
- Representing reserved characters.
- Displaying special symbols.
- Including characters that are difficult to type directly.

## 4. The `script` Element

### What is the `script` element?

The `<script>` element is used to embed executable code or reference an external script.

JavaScript is commonly used to add interactivity and dynamic behavior to webpages.

Examples include:

- Interactive forms.
- Image sliders.
- Navigation menus.
- Browser-based games.
- Dynamic content updates.

### Internal JavaScript

JavaScript can be written directly inside a `<script>` element.

```html
<script>
  alert("Welcome to freeCodeCamp!");
</script>
```

### External JavaScript

A better practice for most non-trivial projects is to keep JavaScript in a separate file.

```html
<script src="./script.js" defer></script>
```

The `src` attribute specifies the location of the external JavaScript file.

Example `script.js`:

```javascript
alert("Welcome to freeCodeCamp!");
```

### What is separation of concerns?

Separation of concerns is a software design principle that encourages dividing a program into distinct parts, with each part responsible for a specific concern.

In web development:

- HTML handles content and structure.
- CSS handles presentation and styling.
- JavaScript handles behavior and interactivity.

Keeping these responsibilities separate generally makes projects easier to understand, maintain, and expand.

### Understanding `defer`

The `defer` attribute tells the browser to download an external classic script while parsing HTML, then execute it after HTML parsing has finished.

It helps avoid blocking HTML parsing while the script downloads.

## Quiz Answers

### Topic 1 — Div Elements

**1. What semantic meaning does a `div` element have?**

Answer: The `div` element has no semantic meaning.

**2. When is it most appropriate to use a `div` element in your HTML?**

Answer: When grouping related content for styling purposes.

**3. Which HTML element is commonly used to group content into distinct sections?**

Answer: `section`.

### Topic 2 — IDs and Classes

**1. When should you use an ID versus a class?**

Answer: Use an ID when you need a unique identifier for a specific element, and use a class when you want to apply styles or behavior to multiple elements.

**2. What happens if you use the same ID more than once in your HTML?**

Answer: It can lead to unwanted results and issues when styling or targeting an element with JavaScript.

**3. Which is NOT a correct value for the ID attribute?**

Answer: `id="main heading"` because IDs cannot contain whitespace.

### Topic 3 — HTML Entities

**1. What is an HTML entity (character reference)?**

Answer: A set of characters used to represent a reserved character in HTML.

**2. What are the three types of character references?**

Answer: Named, decimal numeric, and hexadecimal numeric character references.

**3. Which is the correct syntax for a named character reference?**

Answer: `&amp;`

### Topic 4 — Script Element

**1. Which attribute is used to link to an external JavaScript file?**

Answer: `src`.

**2. What is separation of concerns?**

Answer: A design principle where you separate your programs into distinct sections and have each section address a separate concern.

**3. Which is the correct syntax for linking to an external JavaScript file?**

Answer:

```html
<script src="path-to-javascript-file.js"></script>
```

## Key Takeaways

After completing this lesson, you should understand:

- The difference between generic containers and semantic HTML elements.
- When to use `<div>` and `<section>`.
- How IDs and classes identify and group HTML elements.
- Why IDs should be unique.
- How to display reserved characters using HTML entities.
- The difference between named, decimal, and hexadecimal character references.
- How to embed JavaScript and reference external JavaScript files.
- Why separation of concerns is important in web development.

## Project Structure

```text
08 - HTML Fundamentals/
├── README.md
├── examples.html
└── script.js
```

## Resources

- [freeCodeCamp — HTML Fundamentals](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-html-fundamentals)
- [MDN — The div Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div)
- [MDN — The section Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/section)
- [MDN — Global Attributes: id](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id)
- [MDN — Global Attributes: class](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/class)
- [MDN — Character References](https://developer.mozilla.org/en-US/docs/Glossary/Character_reference)
- [MDN — The script Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script)
