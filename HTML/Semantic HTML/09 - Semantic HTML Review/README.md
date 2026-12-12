# Semantic HTML Review

**Course:** freeCodeCamp – Responsive Web Design v9  
**Section:** Semantic HTML  
**Activity:** 09 – Semantic HTML Review  
**Type:** Review

## Overview

This review summarizes the semantic HTML concepts covered throughout the Semantic HTML section.

Semantic HTML uses meaningful elements to describe the structure and purpose of webpage content. It improves accessibility, search engine understanding, and code readability.

---

# 1. Importance of Semantic HTML

## Semantic HTML vs. Presentational HTML

**Semantic HTML** uses elements that communicate the meaning and structure of content.

Examples:

- `<header>`
- `<main>`
- `<nav>`
- `<section>`
- `<article>`
- `<figure>`

**Presentational HTML** focuses on the visual appearance of content rather than its meaning.

Historically, elements such as `<center>`, `<big>`, and `<font>` were used for presentation. These elements are obsolete in modern HTML. CSS should be used for visual styling.

## Heading Hierarchy

HTML provides six heading levels:

- `<h1>` – Highest-level heading.
- `<h2>` – Second-level heading.
- `<h3>` – Third-level heading.
- `<h4>` – Fourth-level heading.
- `<h5>` – Fifth-level heading.
- `<h6>` – Lowest-level heading.

Maintain a logical heading hierarchy. Avoid skipping levels because doing so can make the document structure harder to understand for screen reader users and other consumers of the page.

Example:

```html
<h1>My Website</h1>

<section>
  <h2>About Me</h2>
  <h3>My Background</h3>
</section>
```

Use heading elements according to document structure, not simply because of their default font sizes.

---

# 2. Structural Semantic Elements

## Header: `<header>`

Represents introductory content for a page or section. It commonly contains headings, logos, and navigation.

```html
<header>
  <h1>CatPhotoApp</h1>
  <p>Welcome to our cat gallery.</p>
</header>
```

## Main: `<main>`

Contains the dominant content of the document.

```html
<main>
  <section>
    <h2>Cat Photos</h2>
    <p>Browse adorable cat pictures.</p>
  </section>
</main>
```

## Section: `<section>`

Groups related content into a thematic section, usually with a heading.

```html
<section>
  <h2>About Me</h2>
  <p>Hi, I am Jane Doe and I am a web developer.</p>
</section>
```

## Navigation: `<nav>`

Represents a section containing navigation links.

```html
<nav>
  <ul>
    <li><a href="#photos">Photos</a></li>
    <li><a href="#videos">Videos</a></li>
  </ul>
</nav>
```

## Article: `<article>`

Represents independent, self-contained content that could stand on its own, such as a blog post, news article, or event.

```html
<article>
  <h2>My First Blog Post</h2>
  <p>This is the content of my first blog post.</p>
</article>
```

## Figure: `<figure>`

Groups self-contained content such as illustrations, diagrams, images, or code examples.

## Figcaption: `<figcaption>`

Provides a caption or description for the content inside a `<figure>`.

```html
<figure>
  <img
    src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/cats.jpg"
    alt="Two tabby kittens sleeping together on a couch."
  />
  <figcaption>Cats <strong>hate</strong> other cats.</figcaption>
</figure>
```

---

# 3. Text Meaning and Emphasis

## Emphasis: `<em>`

Indicates stress emphasis. The emphasis can affect the meaning of a sentence.

```html
<p>Never give up on <em>your</em> dreams.</p>
```

## Idiomatic Text: `<i>`

Represents text that is set apart from surrounding content because of an alternative voice or mood, technical term, idiomatic expression, foreign phrase, or thought.

```html
<p>There is a certain <i lang="fr">je ne sais quoi</i> in the air.</p>
```

The `lang` attribute identifies the language of the enclosed text. In this example, it specifies French.

### Choosing CSS Instead of `<i>` or `<em>`

Use CSS when text needs to appear italic purely for visual reasons.

Use `<i>` and `<em>` when their semantic meanings are appropriate.

## Strong Importance: `<strong>`

Indicates that content has strong importance, seriousness, or urgency.

```html
<p>
  <strong>Warning:</strong>
  This product may cause allergic reactions.
</p>
```

## Bring Attention To: `<b>`

Draws attention to text without indicating that it has additional importance.

It can be useful for product names or keywords in summaries.

```html
<p>
  We tested several products, including the
  <b>SuperSound 3000</b> for audio quality.
</p>
```

### Difference Between `<strong>` and `<b>`

| Element    | Purpose                                    |
| ---------- | ------------------------------------------ |
| `<strong>` | Indicates strong importance.               |
| `<b>`      | Draws attention without adding importance. |

Both elements are usually displayed in bold by default, but their meanings are different.

---

# 4. Description Lists

A description list represents groups of terms and their corresponding descriptions.

## Description List: `<dl>`

Contains the complete description list.

## Description Term: `<dt>`

Represents a term or label.

## Description Details: `<dd>`

Provides the description or details associated with a term.

```html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language</dd>

  <dt>CSS</dt>
  <dd>Cascading Style Sheets</dd>
</dl>
```

Common use cases include glossaries, product specifications, definitions, and key-value information.

---

# 5. Quotations and Citations

## Block Quotation: `<blockquote>`

Represents an extended quotation from another source.

The optional `cite` attribute can contain the URL of the source. It is not normally displayed to visitors.

```html
<blockquote cite="https://www.freecodecamp.org/news/learn-to-code-book/">
  Can you imagine what it would be like to be a successful developer?
</blockquote>
```

## Citation: `<cite>`

Identifies the title of a referenced creative work, such as a book, article, film, or song.

```html
<p>
  - Quincy Larson,
  <cite>How to Learn to Code and Get a Developer Job [Full Book]</cite>
</p>
```

The `<cite>` element identifies the referenced work, not its URL.

## Inline Quotation: `<q>`

Represents a short quotation within a sentence. Browsers typically add quotation marks automatically.

```html
<p>
  As Quincy Larson said,
  <q cite="https://www.freecodecamp.org/news/learn-to-code-book/">
    Momentum is everything.
  </q>
</p>
```

### Difference Between `<blockquote>` and `<q>`

- `<blockquote>` is for extended quotations.
- `<q>` is for short inline quotations.

---

# 6. Abbreviations and Contact Information

## Abbreviation: `<abbr>`

Represents an abbreviation or acronym.

The `title` attribute can provide its expanded form or a human-readable description.

```html
<p>
  <abbr title="HyperText Markup Language">HTML</abbr>
  is the foundation of the web.
</p>
```

## Contact Address: `<address>`

Represents contact information for the nearest relevant `<article>` or `<body>` ancestor.

It can contain postal addresses, telephone numbers, email addresses, and other contact details.

```html
<address>
  123 Main Street<br />
  Springfield, IL 62701
</address>
```

## Line Break: `<br>`

Creates a line break within text without starting a new paragraph.

It is useful for addresses, poems, and other content where line breaks are meaningful.

## Telephone and Email Links

The `tel:` and `mailto:` URL schemes make contact information clickable.

```html
<a href="tel:+11234567890">Call us</a>

<a href="mailto:example@email.com">Email us</a>
```

- `tel:` can initiate a phone call on supported devices.
- `mailto:` can open the user's preferred email application to compose a message.

A potential disadvantage of publicly displaying email addresses is that automated systems may collect them for spam.

---

# 7. Date and Time

## Time: `<time>`

Represents a specific date, time, or duration.

The `datetime` attribute provides a machine-readable value.

```html
<p>
  The reservations are for
  <time datetime="20:00">20:00</time>.
</p>
```

## ISO 8601 Date and Time Format

ISO 8601 provides standardized representations of dates and times.

A common date-time format is:

```text
YYYY-MM-DDTHH:MM:SS
```

Example:

```html
<time datetime="2026-12-12T20:00:00"> December 12, 2026 at 8:00 PM </time>
```

The capital `T` separates the date from the time.

---

# 8. Mathematical and Chemical Notation

## Superscript: `<sup>`

Displays text above the normal text baseline.

Common uses:

- Mathematical exponents.
- Ordinal numbers.
- Superior lettering.

```html
<p>2<sup>2</sup> (2 squared) is 4.</p>
```

## Subscript: `<sub>`

Displays text below the normal text baseline.

Common uses:

- Chemical formulas.
- Footnotes.
- Mathematical variable subscripts.

```html
<p>CO<sub>2</sub></p>
```

### Difference

| Element | Purpose     | Example        |
| ------- | ----------- | -------------- |
| `<sup>` | Superscript | x<sup>2</sup>  |
| `<sub>` | Subscript   | H<sub>2</sub>O |

Use these elements for meaningful typographical notation, not simply for visual positioning. Use CSS for purely decorative positioning.

---

# 9. Representing Computer Code

## Inline Code: `<code>`

Represents a fragment of computer code.

Browsers typically display it using a monospaced font.

```html
<p>Use <code>color: blue;</code> to change text color in CSS.</p>
```

## Preformatted Text: `<pre>`

Represents preformatted text. Browsers preserve whitespace and line breaks inside the element.

It is commonly combined with `<code>` to display multi-line code examples.

```html
<pre><code>body {
  color: red;
}</code></pre>
```

### Difference

- `<code>` represents computer code.
- `<pre>` preserves the formatting of its contents.
- `<pre><code>` is a common combination for multi-line code examples.

---

# 10. Annotations and Text Changes

## Unarticulated Annotation: `<u>`

Represents inline text that has a non-textual annotation applied.

One possible use is identifying spelling errors.

```html
<p>
  You can use the unarticulated annotation element to highlight
  <u>inccccort</u> <u>spling</u> <u>issses</u>.
</p>
```

In modern HTML, do not use `<u>` merely to create decorative underlining. Use CSS for that purpose.

## Strikethrough: `<s>`

Represents content that is no longer accurate or relevant.

```html
<p>
  <s>Tomorrow's hike will be meeting at noon.</s>
</p>

<p>Due to unforeseen weather conditions, the hike has been canceled.</p>
```

## Deleted and Inserted Text: `<del>` and `<ins>`

Use these elements when representing changes to a document.

- `<del>` represents deleted content.
- `<ins>` represents inserted content.

```html
<p>
  The meeting is scheduled for
  <del>Monday</del>
  <ins>Wednesday</ins>.
</p>
```

### Difference Between `<s>` and `<del>`

- `<s>` indicates information that is no longer accurate or relevant.
- `<del>` indicates content that has been deleted from a document.

---

# 11. Ruby Annotations

Ruby annotations are small text annotations displayed above or below the main text. They are commonly used to provide pronunciation information for East Asian characters.

## Ruby: `<ruby>`

Contains the main text and its annotation.

## Ruby Text: `<rt>`

Specifies the annotation, commonly a pronunciation or translation.

## Ruby Fallback Parentheses: `<rp>`

Provides fallback punctuation for browsers that do not support ruby annotations.

```html
<ruby>
  明日
  <rp>(</rp>
  <rt>Ashita</rt>
  <rp>)</rp>
</ruby>
```

In this example:

- `明日` is the main text.
- `Ashita` is its pronunciation.
- `<rp>` provides fallback parentheses.

---

# 12. Internal Links

Internal links navigate to specific sections of the same webpage.

They use an anchor element with an `href` value containing the destination ID.

```html
<a href="#about-section">Go to About Section</a>

<section id="about-section">
  <h2>About</h2>
  <p>This is the about section of the page.</p>
</section>
```

The `href="#about-section"` value must match the destination element's `id`.

Common use cases include:

- Table of contents.
- Navigation menus.
- Skip links.
- Long pages with multiple sections.

---

# 13. Complete Quick Reference

| Element / Attribute | Purpose                                      |
| ------------------- | -------------------------------------------- |
| `<header>`          | Introductory content for a page or section   |
| `<main>`            | Main content of the document                 |
| `<section>`         | Groups related thematic content              |
| `<nav>`             | Navigation links                             |
| `<article>`         | Independent, self-contained content          |
| `<figure>`          | Self-contained illustration or content       |
| `<figcaption>`      | Caption for a figure                         |
| `<h1>` – `<h6>`     | Heading hierarchy                            |
| `<em>`              | Stress emphasis                              |
| `<i>`               | Alternative voice, mood, or specialized text |
| `<strong>`          | Strong importance                            |
| `<b>`               | Draws attention without added importance     |
| `<dl>`              | Description list                             |
| `<dt>`              | Description term                             |
| `<dd>`              | Description details                          |
| `<blockquote>`      | Extended quotation                           |
| `<cite>`            | Title of a referenced creative work          |
| `<q>`               | Short inline quotation                       |
| `<abbr>`            | Abbreviation or acronym                      |
| `<address>`         | Contact information                          |
| `<br>`              | Line break                                   |
| `<time>`            | Date, time, or duration                      |
| `datetime`          | Machine-readable date/time value             |
| `<sup>`             | Superscript                                  |
| `<sub>`             | Subscript                                    |
| `<code>`            | Computer code                                |
| `<pre>`             | Preformatted text                            |
| `<u>`               | Non-textual annotation                       |
| `<s>`               | No longer accurate or relevant content       |
| `<del>`             | Deleted content                              |
| `<ins>`             | Inserted content                             |
| `<ruby>`            | Ruby annotation container                    |
| `<rt>`              | Ruby annotation text                         |
| `<rp>`              | Ruby fallback punctuation                    |
| `tel:`              | Telephone link scheme                        |
| `mailto:`           | Email link scheme                            |
| `href="#id"`        | Internal page navigation                     |
| `id`                | Identifies an element in the document        |

---

# 14. Important Distinctions to Remember

| Comparison                       | Key Difference                                |
| -------------------------------- | --------------------------------------------- |
| Semantic vs. Presentational HTML | Meaning and structure vs. appearance          |
| `<i>` vs. `<em>`                 | Alternative voice or mood vs. stress emphasis |
| `<b>` vs. `<strong>`             | Attention vs. importance                      |
| `<blockquote>` vs. `<q>`         | Extended vs. inline quotation                 |
| `<cite>` vs. `cite` attribute    | Referenced work title vs. source URL          |
| `<sup>` vs. `<sub>`              | Above vs. below the baseline                  |
| `<code>` vs. `<pre>`             | Code semantics vs. preserved formatting       |
| `<s>` vs. `<del>`                | Irrelevant information vs. deleted content    |
| `<dt>` vs. `<dd>`                | Term vs. description                          |
| `<rt>` vs. `<rp>`                | Ruby annotation vs. fallback punctuation      |

---

# 15. Final Takeaways

1. Choose HTML elements according to the meaning and purpose of the content.
2. Maintain a logical heading hierarchy.
3. Use semantic elements to improve accessibility and document structure.
4. Use CSS for purely visual styling.
5. Use `<article>` for independent content and `<section>` for thematic grouping.
6. Understand the differences between elements that may look visually similar.
7. Use `<time>` and its `datetime` attribute for machine-readable dates.
8. Use `<pre><code>` for formatted multi-line code examples.
9. Use descriptive alternative text for meaningful images.
10. Use IDs and anchor links for internal navigation.

## Official Resource

[freeCodeCamp – Semantic HTML Review](https://www.freecodecamp.org/learn/responsive-web-design-v9/#review-semantic-html)
