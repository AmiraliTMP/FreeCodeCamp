# Semantic HTML Quiz

**Source:** [freeCodeCamp – Responsive Web Design](https://www.freecodecamp.org/learn/2022/responsive-web-design/)
**Subject:** Semantic HTML
**Curriculum:** Responsive Web Design v9
**Activity:** Semantic HTML Quiz
**Type:** Quiz
**Total Questions:** 20
**Passing Score:** 18/20 (90%)

---

## Quiz Questions and Explanations

### Question 1: Presentational HTML Elements

**Question:** Which of the following is NOT an example of a presentational HTML element?

**Correct Answer:** `<article>`

**Explanation:**

The `<article>` element is a semantic HTML element. It represents a self-contained piece of content that can be independently distributed or reused.

Presentational elements primarily affect how content looks rather than describing its meaning. Modern web development generally uses CSS for visual presentation and semantic HTML for document structure.

### Question 2: Inline Code

**Question:** Which HTML element is used to represent a single line or fragment of computer code?

**Correct Answer:** `<code>`

**Explanation:**

The `<code>` element represents a fragment of computer code. It is an inline element and is commonly used for displaying code within a paragraph or other text content.

```html
<p>Use the <code>console.log()</code> method to print a message.</p>
```

For multiple lines of code, `<code>` is often placed inside `<pre>`.

### Question 3: Difference Between `<strong>` and `<b>`

**Question:** What is the difference between the `<strong>` and `<b>` elements?

**Correct Answer:** `<b>` draws attention to text without indicating additional importance, while `<strong>` indicates that the text has strong importance, seriousness, or urgency.

**Explanation:**

Both elements typically render their text in bold by default, but they have different semantic meanings.

- `<strong>` communicates importance or urgency.
- `<b>` draws attention to text without implying that it is more important.

```html
<p><strong>Warning:</strong> Save your work before closing.</p>
<p>The keyword <b>HTML</b> appears frequently in this article.</p>
```

### Question 4: Emphasizing Text

**Question:** Which syntax correctly uses the `<em>` element to emphasize text?

**Correct Answer:** `<em>your</em>`

**Explanation:**

The `<em>` element indicates stress emphasis. It changes the meaning or tone of a sentence by emphasizing particular words.

```html
<p>You should <em>always</em> save your work.</p>
```

Browsers typically display emphasized text in italics by default.

### Question 5: The `<small>` Element

**Question:** Which HTML element should you use to bring attention to text that is not important to the main meaning of the content?

**Correct Answer:** `<small>`

**Explanation:**

The `<small>` element represents side comments, small print, copyright information, legal disclaimers, and other content that is less prominent than the surrounding text.

```html
<p>All rights reserved. <small>Terms and conditions apply.</small></p>
```

It commonly renders text in a smaller font size.

### Question 6: Using CSS Instead of `<i>` or `<em>`

**Question:** When should you use CSS instead of the `<i>` or `<em>` elements to display text in italics?

**Correct Answer:** When italics are used purely for visual or presentational purposes and do not communicate semantic emphasis or a special meaning.

**Explanation:**

HTML elements should communicate meaning, while CSS should control visual presentation.

- Use `<em>` when text needs semantic emphasis.
- Use `<i>` for text set apart from normal prose, such as a technical term, foreign phrase, or alternate voice.
- Use CSS `font-style: italic` when italics are purely decorative.

```html
<p class="decorative-text">This text is italic for visual purposes.</p>
```

```css
.decorative-text {
  font-style: italic;
}
```

### Question 7: The `<u>` Element

**Question:** Which element is used to represent inline text that has a non-textual annotation?

**Correct Answer:** `<u>`

**Explanation:**

The `<u>` element represents text with a non-textual annotation. It is commonly displayed with an underline.

It should not be used simply to underline text for decoration. CSS is more appropriate for purely visual underlining.

```html
<p>There is a <u>spelling error</u> in this sentence.</p>
```

### Question 8: Block Quotations

**Question:** Which element is used to represent a section of content quoted from another source?

**Correct Answer:** `<blockquote>`

**Explanation:**

The `<blockquote>` element represents an extended quotation from another source.

It is a block-level element and may include a `cite` attribute containing the URL of the source.

```html
<blockquote cite="https://example.com">
  <p>Learning never exhausts the mind.</p>
</blockquote>
```

For shorter quotations within a paragraph, use `<q>` instead.

### Question 9: Titles of Creative Works

**Question:** Which HTML element is used to identify the title of a referenced creative work?

**Correct Answer:** `<cite>`

**Explanation:**

The `<cite>` element represents the title of a creative work, such as a book, movie, song, painting, or research paper.

```html
<p>One of my favorite books is <cite>Clean Code</cite>.</p>
```

The `<cite>` element identifies the work's title, not the quotation itself.

### Question 10: The `<q>` Element

**Question:** What is the purpose of the `<q>` element?

**Correct Answer:** To represent a short inline quotation.

**Explanation:**

The `<q>` element is used for short quotations that appear within a paragraph or another inline context.

Browsers typically display quotation marks around its content automatically.

```html
<p>She said, <q>Practice makes progress.</q></p>
```

For longer, standalone quotations, use `<blockquote>`.

### Question 11: Abbreviations and Acronyms

**Question:** Which HTML element is used to represent an abbreviation or acronym?

**Correct Answer:** `<abbr>`

**Explanation:**

The `<abbr>` element identifies an abbreviation or acronym. Its `title` attribute can provide the expanded meaning.

```html
<p>
  <abbr title="HyperText Markup Language">HTML</abbr>
  is used to structure web pages.
</p>
```

This helps communicate the meaning of shortened terms to users.

### Question 12: The `title` Attribute on `<abbr>`

**Question:** What is the purpose of the `title` attribute when used with the `<abbr>` element?

**Correct Answer:** It helps users understand the meaning of an abbreviation or acronym.

**Explanation:**

The `title` attribute provides additional information about an abbreviation. When used with `<abbr>`, it commonly contains the full meaning of the abbreviated term.

```html
<abbr title="Cascading Style Sheets">CSS</abbr>
```

The attribute provides supplementary information and can be displayed as a tooltip by browsers.

### Question 13: Contact Information

**Question:** Which HTML element is used to represent contact information for a person, organization, or article?

**Correct Answer:** `<address>`

**Explanation:**

The `<address>` element represents contact information related to the nearest article or the document as a whole.

It can contain email addresses, physical addresses, phone numbers, and links to contact pages.

```html
<address>
  <p>Email: <a href="mailto:hello@example.com">hello@example.com</a></p>
  <p>Phone: <a href="tel:+1234567890">+1 234 567 890</a></p>
</address>
```

It should not be used for arbitrary postal addresses that are unrelated to contact information.

### Question 14: The `datetime` Attribute

**Question:** What is the purpose of the `datetime` attribute on the `<time>` element?

**Correct Answer:** It provides a machine-readable representation of a date or time.

**Explanation:**

The `<time>` element represents a specific period of time, date, or duration. Its `datetime` attribute provides a standardized value that machines can interpret.

```html
<p>
  The event takes place on
  <time datetime="2026-12-12">December 12, 2026</time>.
</p>
```

The visible text is intended for users, while the `datetime` value provides a machine-readable format.

### Question 15: Superscript Text

**Question:** Which HTML element is used to display superscript text?

**Correct Answer:** `<sup>`

**Explanation:**

The `<sup>` element displays text as superscript, positioning it slightly above the normal text line.

It is commonly used for mathematical exponents, ordinal indicators, and footnote references.

```html
<p>2<sup>3</sup> = 8</p>
```

### Question 16: Subscript Text

**Question:** Which of the following is NOT a common use of the `<sub>` element?

**Correct Answer:** Displaying dates.

**Explanation:**

The `<sub>` element displays text as subscript, positioning it slightly below the normal text line.

It is commonly used for:

- Chemical formulas, such as H<sub>2</sub>O.
- Mathematical notation.
- Certain scientific expressions.

Dates are not a typical use of subscript formatting.

```html
<p>Water is represented by H<sub>2</sub>O.</p>
```

### Question 17: The `<s>` Element

**Question:** What is the purpose of the `<s>` element?

**Correct Answer:** It represents text that is no longer accurate or relevant.

**Explanation:**

The `<s>` element represents content that is no longer accurate or relevant but should not be removed from the document.

Browsers typically display its content with a strikethrough.

```html
<p>Original price: <s>$100</s> $75</p>
```

For content that has been deleted as part of an edit, `<del>` is generally more appropriate.

### Question 18: Common Uses of `<sup>`

**Question:** Which of the following is NOT a common use of the `<sup>` element?

**Correct Answer:** Displaying chemical formulas.

**Explanation:**

The `<sup>` element is used for superscript content, such as mathematical exponents and footnote references.

Chemical formulas commonly use the `<sub>` element because numbers in chemical formulas are displayed below the normal text line.

```html
<p>Mathematical expression: x<sup>2</sup></p>
<p>Chemical formula: H<sub>2</sub>O</p>
```

### Question 19: Ruby Annotations

**Question:** What is the purpose of the `<ruby>` element?

**Correct Answer:** It represents small annotations displayed above or below the main text.

**Explanation:**

The `<ruby>` element is used to display ruby annotations, which are commonly used in East Asian typography to provide pronunciation or other annotations for characters.

It can contain `<rt>` for the annotation text.

```html
<ruby> 漢 <rt>かん</rt> </ruby>
```

The annotation helps readers understand how the main characters should be pronounced.

### Question 20: Ruby Fallback Support

**Question:** Which element provides fallback parentheses for browsers that do not support ruby annotations?

**Correct Answer:** `<rp>`

**Explanation:**

The `<rp>` element provides fallback parentheses around ruby annotation text for browsers that do not support ruby annotations.

It is commonly used alongside `<ruby>` and `<rt>`.

```html
<ruby>
  漢
  <rp>(</rp>
  <rt>かん</rt>
  <rp>)</rp>
</ruby>
```

Browsers that support ruby annotations display the annotation appropriately, while unsupported browsers can display the fallback parentheses.

---

## Final Review

| Metric                   |     Result |
| ------------------------ | ---------: |
| Total Questions          |         20 |
| Required Correct Answers |         18 |
| Passing Score            |        90% |
| Correct Answers          |         20 |
| Incorrect Answers        |          0 |
| Final Score              |   **100%** |
| Result                   | **Passed** |

### Final Result

<badge color="success">Passed — 100%</badge>

**Your Score: 20/20**

You answered all 20 questions correctly and achieved a perfect score of 100%, exceeding the required passing score of 90%.

---

## Key Concepts Reviewed

- Difference between semantic and presentational HTML.
- Proper use of `<strong>`, `<b>`, `<em>`, and `<i>`.
- The purpose of `<small>`, `<u>`, and `<s>`.
- Inline code using `<code>` and block quotations using `<blockquote>`.
- Referenced creative works using `<cite>`.
- Short quotations using `<q>`.
- Abbreviations using `<abbr>` and its `title` attribute.
- Contact information using `<address>`.
- Dates and times using `<time>` and `datetime`.
- Superscript and subscript using `<sup>` and `<sub>`.
- Ruby annotations using `<ruby>`, `<rt>`, and `<rp>`.

## Learning Resources

- [freeCodeCamp – Responsive Web Design](https://www.freecodecamp.org/learn/2022/responsive-web-design/)
- [MDN – HTML: HyperText Markup Language](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [MDN – HTML Elements Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [W3Schools – HTML Tutorial](https://www.w3schools.com/html/)

---

**Status:** Completed

**Achievement:** Semantic HTML Quiz — 20/20 (100%)
