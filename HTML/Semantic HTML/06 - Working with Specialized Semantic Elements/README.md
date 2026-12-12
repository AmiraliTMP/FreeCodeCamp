# Working with Specialized Semantic Elements

**Course:** freeCodeCamp – Responsive Web Design v9  
**Section:** Semantic HTML  
**Activity:** 06 – Working with Specialized Semantic Elements  
**Type:** Theory

## Overview

This lesson introduces specialized HTML elements for representing mathematical notation, chemical formulas, computer code, text annotations, outdated information, and pronunciation guides.

These elements communicate the meaning and intended presentation of specific content to browsers and assistive technologies.

## 1. Superscript and Subscript

### Superscript: `<sup>`

The `<sup>` element displays text above the normal text baseline, usually in a smaller size.

**Common use cases:**
- Mathematical exponents.
- Ordinal numbers.
- Superior lettering and abbreviations.

Example:

```html
<p>2<sup>2</sup> equals 4.</p>
<p>Today is the 1<sup>st</sup> of January.</p>
<p><strong>M<sup>gr</sup></strong></p>
```

Use `<sup>` for semantic typographical purposes, not merely to move text upward for visual styling. Use CSS for purely decorative positioning.

### Subscript: `<sub>`

The `<sub>` element displays text below the normal text baseline, usually in a smaller size.

**Common use cases:**
- Chemical formulas.
- Mathematical variables.
- Footnotes.

Example:

```html
<p>Carbon dioxide: CO<sub>2</sub></p>
<p>Water: H<sub>2</sub>O</p>
```

### Difference

| Element | Purpose | Example |
|---|---|---|
| `<sup>` | Displays superscript text | x<sup>2</sup> |
| `<sub>` | Displays subscript text | H<sub>2</sub>O |

## 2. Representing Computer Code

### Inline Code: `<code>`

The `<code>` element represents a short snippet of computer code within regular text.

Browsers typically display its contents using a monospaced font.

Example:

```html
<p>
  Use <code>color: blue;</code> to change text color in CSS.
</p>
```

### Preformatted Text: `<pre>`

The `<pre>` element represents preformatted text. Browsers preserve whitespace and line breaks inside it.

It is useful for displaying multi-line code examples.

Example:

```html
<pre><code>body {
  color: red;
  background: black;
}</code></pre>
```

### Difference

- Use `<code>` for short, inline code snippets.
- Use `<pre>` together with `<code>` for multi-line code blocks.
- Remember that whitespace and indentation inside `<pre>` are preserved.

## 3. The U, S, and Ruby Elements

### Unarticulated Annotation: `<u>`

The `<u>` element represents inline text that has a non-textual annotation applied.

One possible use is marking spelling errors.

Example:

```html
<p>
  Check your <u>speling</u> before submitting the document.
</p>
```

Historically, `<u>` was used for visual underlining. In modern HTML, use CSS when you only want an underline for decorative purposes.

### Strikethrough: `<s>`

The `<s>` element represents content that is no longer accurate or relevant.

Example:

```html
<p><s>Tomorrow's event will begin at noon.</s></p>
<p>The event has been canceled.</p>
```

Do not use `<s>` to represent edits or revisions to a document. Use `<del>` for deleted content and `<ins>` for inserted content.

### Ruby Annotation: `<ruby>`

The `<ruby>` element represents small annotations displayed above or below the main text. It is commonly used to provide pronunciation information for East Asian characters.

Two related elements are:

- `<rt>`: Specifies the ruby annotation, such as a pronunciation.
- `<rp>`: Provides fallback parentheses for browsers that do not support ruby annotations.

Example:

```html
<ruby>
  明日
  <rp>(</rp>
  <rt>Ashita</rt>
  <rp>)</rp>
</ruby>
```

In this example, `明日` is the main text and `Ashita` provides its pronunciation.

## Quick Reference

| Element | Purpose |
|---|---|
| `<sup>` | Superscript text |
| `<sub>` | Subscript text |
| `<code>` | Inline computer code |
| `<pre>` | Preformatted text |
| `<u>` | Text with a non-textual annotation |
| `<s>` | Content that is no longer accurate or relevant |
| `<ruby>` | Ruby annotation container |
| `<rt>` | Ruby annotation text |
| `<rp>` | Fallback parentheses for ruby annotations |

## Knowledge Check

### 1. What is the primary use of the `<sup>` element?

**Answer:** To display text as a superscript above the normal line of text.

### 2. Which example correctly uses the superscript element?

**Answer:**
```html
<p>2<sup>2</sup> (2 squared) is 4.</p>
```

### 3. What should be used instead of `<sup>` when text is raised purely for visual or styling purposes?

**Answer:** CSS.

### 4. What is the `<code>` element used for?

**Answer:** To represent short snippets of code inside text.

### 5. What is the `<pre>` element used for?

**Answer:** To represent preformatted text, preserving whitespace and line breaks.

### 6. What is the default styling for the `<code>` element?

**Answer:** A monospaced font.

### 7. What is the `<u>` element used for?

**Answer:** To represent inline text that has a non-textual annotation applied.

### 8. What is the `<s>` element used for?

**Answer:** To represent content that is no longer accurate or relevant.

### 9. What is the `<ruby>` element typically used for?

**Answer:** To show the pronunciation of East Asian characters.

## Key Takeaways

- Use `<sup>` and `<sub>` for superscript and subscript notation.
- Use `<code>` for inline code and `<pre><code>` for multi-line code examples.
- Use `<u>` for non-textual annotations, not decorative underlining.
- Use `<s>` when information is no longer accurate or relevant.
- Use `<del>` and `<ins>` to represent document changes.
- Use `<ruby>`, `<rt>`, and `<rp>` for pronunciation annotations.

## Official Resource

[freeCodeCamp – Working with Specialized Semantic Elements](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-working-with-specialized-semantic-elements)