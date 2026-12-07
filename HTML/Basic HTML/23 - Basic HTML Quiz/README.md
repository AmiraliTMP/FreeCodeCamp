# Basic HTML Quiz

**Source:** [freeCodeCamp](https://www.freecodecamp.org/)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 23 of 23  
**Type:** Quiz  
**Total Questions:** 20  
**Passing Score:** 18/20 (90%)

---

## Quiz Questions and Explanations

### Question 1 — Target Attribute

**Which of the following target attributes opens a link in the parent of the current context?**

- A. `_unfencedTop`
- B. `_blank`
- C. `_parent`
- D. `_self`

**Correct Answer: C. `_parent`**

**Explanation:**

The `target` attribute determines where a linked document opens.

- `_self`: Opens the link in the current browsing context.
- `_blank`: Opens the link in a new browsing context, usually a new tab.
- `_parent`: Opens the link in the parent browsing context.
- `_top`: Opens the link in the top-most browsing context.

The `_parent` value is useful when working with nested browsing contexts such as iframes.

---

### Question 2 — Character Encoding

**Which attribute is used to set the UTF-8 character encoding for an HTML document?**

- A. `enctype`
- B. `accept`
- C. `capture`
- D. `charset`

**Correct Answer: D. `charset`**

**Explanation:**

The `charset` attribute specifies the character encoding used by an HTML document.

UTF-8 is a widely used character encoding that supports characters from many writing systems.

It is commonly declared inside the `<head>` element:

```html
<meta charset="UTF-8" />
```

This helps browsers interpret the document's text correctly.

---

### Question 3 — Role of HTML

**What is the role of HTML on the web?**

- A. HTML represents the content and structure of a web page.
- B. HTML is a registry for software packages.
- C. HTML is used to add interactivity to a page.
- D. HTML is used for style and layout.

**Correct Answer: A. HTML represents the content and structure of a web page.**

**Explanation:**

HTML stands for **HyperText Markup Language**. It defines the structure and content of web pages through elements such as headings, paragraphs, images, links, and lists.

The three main technologies have different responsibilities:

- **HTML:** Structure and content.
- **CSS:** Presentation and styling.
- **JavaScript:** Behavior and interactivity.

---

### Question 4 — Image Licensing

**Which image license works for the public domain?**

- A. BSD
- B. Creative Commons Zero (CC0)
- C. JPG
- D. Creative Commons

**Correct Answer: B. Creative Commons Zero (CC0)**

**Explanation:**

CC0 is a public-domain dedication tool that allows creators to waive their copyright and related rights to the extent legally possible.

This makes the work available for broad reuse without the usual copyright restrictions.

Remember:

- **CC0:** Public-domain dedication.
- **BSD:** A family of permissive software licenses.
- **JPG:** An image file format, not a license.
- **Creative Commons:** A family of licenses and legal tools with different conditions.

Always check the specific license and its terms before using an image.

---

### Question 5 — Boolean Attributes

**How do you set a boolean attribute to false?**

- A. By setting the attribute to an empty string (`""`).
- B. By setting the attribute value to `0`.
- C. By omitting the attribute from the element.
- D. By using the `not` operator before the attribute name.

**Correct Answer: C. By omitting the attribute from the element.**

**Explanation:**

Boolean attributes are true when they are present and false when they are absent.

For example:

```html
<input type="text" disabled />
```

The input is disabled because the `disabled` attribute is present.

```html
<input type="text" />
```

The input is enabled because the attribute is absent.

Writing `disabled="false"` does not make the attribute false. Its presence still enables the disabled state.

---

### Question 6 — Script Element

**What is the script element used for?**

- A. Embedding CSS or linking to an external CSS file.
- B. Embedding C# code into an HTML document.
- C. Embedding JavaScript into an HTML document or linking to an external JavaScript file.
- D. Embedding Pascal code into an HTML document.

**Correct Answer: C. Embedding JavaScript into an HTML document or linking to an external JavaScript file.**

**Explanation:**

The `<script>` element is used to include JavaScript in an HTML document.

JavaScript can be written directly inside the element:

```html
<script>
  console.log("Hello, HTML!");
</script>
```

Alternatively, an external JavaScript file can be connected using the `src` attribute:

```html
<script src="./script.js"></script>
```

Keeping JavaScript in a separate file helps maintain separation of concerns.

---

### Question 7 — Document Title

**Which element is used to set the title for an HTML document?**

- A. `<title>`
- B. `<section>`
- C. `<footer>`
- D. `<figcaption>`

**Correct Answer: A. `<title>`**

**Explanation:**

The `<title>` element defines the document's title and belongs inside the `<head>` element.

```html
<head>
  <title>My Website</title>
</head>
```

The title usually appears in the browser tab and can also be used by search engines when presenting search results.

It is different from an `<h1>` element, which represents a visible heading within the page content.

---

### Question 8 — Class Attribute

**What is the class attribute typically used for?**

- A. Defining inline styles directly within an HTML tag.
- B. Specifying unique identifiers for JavaScript functions.
- C. Applying a set of styles to multiple elements.
- D. Embedding metadata about an element.

**Correct Answer: C. Applying a set of styles to multiple elements.**

**Explanation:**

The `class` attribute groups elements so they can share CSS styles or be selected by JavaScript.

```html
<p class="highlight">First paragraph</p>
<p class="highlight">Second paragraph</p>
```

Both elements share the same class.

In CSS, a class selector starts with a period:

```css
.highlight {
  color: blue;
}
```

Unlike IDs, classes can be reused on multiple elements.

---

### Question 9 — HTML Entities

**Which of the following is NOT an example of a commonly used HTML entity?**

- A. `&copy;` — Copyright symbol.
- B. `&quot;` — Double quote.
- C. `&gt;` — Greater-than symbol.
- D. `&div;` — Div element.

**Correct Answer: D. `&div;`**

**Explanation:**

HTML entities represent reserved characters and special symbols.

Examples include:

| Entity   | Character |
| -------- | --------- |
| `&copy;` | ©         |
| `&quot;` | "         |
| `&gt;`   | >         |
| `&lt;`   | <         |
| `&amp;`  | &         |

`&div;` is not a standard HTML entity for the `<div>` element.

To display an HTML tag as text, use entities for its angle brackets:

```html
&lt;div&gt;
```

---

### Question 10 — Audio Element

**Which element is used to add audio to your HTML document?**

- A. `<audio>`
- B. `<video>`
- C. `<media>`
- D. `<hr>`

**Correct Answer: A. `<audio>`**

**Explanation:**

The `<audio>` element embeds sound content into an HTML document.

The `controls` attribute displays the browser's built-in audio controls.

```html
<audio controls>
  <source src="audio.mp3" type="audio/mpeg" />
  Your browser does not support the audio element.
</audio>
```

Common audio formats include MP3, WAV, and OGG.

---

### Question 11 — Body Element

**Where is the content represented on the page placed in an HTML document?**

- A. Within the `<body>` element.
- B. Between the `<head>` and `<body>` elements.
- C. Within the `<script>` element.
- D. Within the `<repr>` element.

**Correct Answer: A. Within the `<body>` element.**

**Explanation:**

The `<body>` element contains the document's visible page content, such as headings, paragraphs, images, links, lists, and media.

A basic HTML document has this structure:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Web Page</title>
  </head>
  <body>
    <h1>Welcome</h1>
    <p>This content appears on the page.</p>
  </body>
</html>
```

The `<head>` contains document metadata and resource references, while the `<body>` contains the page content.

---

### Question 12 — Audio Loop Attribute

**Which attribute is used to start the audio again once it is finished?**

- A. `enctype`
- B. `multiple`
- C. `inputmode`
- D. `loop`

**Correct Answer: D. `loop`**

**Explanation:**

The `loop` boolean attribute makes audio or video playback repeat automatically after it reaches the end.

```html
<audio src="audio.mp3" controls loop></audio>
```

When playback finishes, the audio starts again.

The attribute can also be used with the `<video>` element.

---

### Question 13 — Div Element Syntax

**Which of the following is the correct syntax for a div element?**

- A. `[div]block container[/div]`
- B. `>>div>>block container>>div>>`
- C. `<<div>>block container<</div>>`
- D. `<div>block container</div>`

**Correct Answer: D. `<div>block container</div>`**

**Explanation:**

The `<div>` element is a generic container used to group content.

It does not have a specific semantic meaning by itself, but it is useful for organizing content and applying CSS or JavaScript behavior.

```html
<div class="card">
  <h2>Book Title</h2>
  <p>Book description.</p>
</div>
```

A `<div>` has an opening tag and a closing tag.

---

### Question 14 — Target Self

**How does `target="_self"` work?**

- A. It automatically downloads the linked document.
- B. It specifies where the browser should scroll after clicking.
- C. It opens a link in the current browsing context.
- D. It redirects the user to a different website.

**Correct Answer: C. It opens a link in the current browsing context.**

**Explanation:**

The `_self` value opens the linked document in the same browsing context.

It is also the default behavior when the `target` attribute is not specified.

```html
<a href="https://www.freecodecamp.org" target="_self"> Visit freeCodeCamp </a>
```

The link opens in the current tab or frame.

---

### Question 15 — Relative Path

**What is a relative path?**

- A. A path containing the full URL from the domain to a file.
- B. A path specifying a file's location relative to the current working directory.
- C. A path that always begins with `/`.
- D. A path specifying the exact location from the filesystem root.

**Correct Answer: B. A path specifying a file's location relative to the current working directory.**

**Explanation:**

A relative path describes the location of a file in relation to the current document or directory.

Examples:

```text
./about.html
../images/photo.jpg
./scripts/main.js
```

Path symbols:

- `./` refers to the current directory.
- `../` refers to the parent directory.

A full URL such as `https://example.com/about.html` is an absolute URL, not a relative path.

---

### Question 16 — Link Element Syntax

**Which of the following is the correct syntax for a link element?**

- A. `<link rel="stylesheet" href="./styles.css" />`
- B. `<<link rel="stylesheet" href="./styles.css"></link>`
- C. `</link rel="stylesheet" href="./styles.css"></link>`
- D. `<link rel="stylesheet" href="./styles.css"></link>`

**Correct Answer: A. `<link rel="stylesheet" href="./styles.css" />`**

**Explanation:**

The `<link>` element connects an HTML document to an external resource, commonly a CSS stylesheet.

```html
<link rel="stylesheet" href="./styles.css" />
```

Important attributes:

- `rel`: Specifies the relationship between the HTML document and the linked resource.
- `href`: Specifies the resource's location.

The `<link>` element is a **void element**, which means it cannot contain content and does not have a closing tag.

The trailing slash is optional in HTML.

---

### Question 17 — Open Graph Properties

**Which of the following is NOT a valid value for working with Open Graph properties?**

- A. `og:socialMedia`
- B. `og:image`
- C. `og:title`
- D. `og:type`

**Correct Answer: A. `og:socialMedia`**

**Explanation:**

Open Graph properties provide information about a webpage when it is shared on social platforms and other services.

Common properties include:

- `og:title`: The title of the shared content.
- `og:type`: The type of content, such as a website or article.
- `og:image`: The image used in the sharing preview.
- `og:url`: The canonical URL of the content.
- `og:description`: A description of the shared content.

Example:

```html
<meta property="og:title" content="My Website" />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://example.com/image.jpg" />
<meta property="og:url" content="https://example.com" />
```

`og:socialMedia` is not one of the standard Open Graph properties covered by this quiz.

---

### Question 18 — Paragraph Element Syntax

**Which of the following is the correct syntax for a paragraph element?**

- A. `<p>paragraph element</p>`
- B. `>p>paragraph element>/p>`
- C. `<p>`
- D. `<<p>>paragraph element<</p>>`

**Correct Answer: A. `<p>paragraph element</p>`**

**Explanation:**

The `<p>` element represents a paragraph of text.

It normally contains an opening tag, text content, and a closing tag.

```html
<p>This is a paragraph.</p>
```

The closing tag is `</p>`.

---

### Question 19 — iframe Meaning

**What does the name of the iframe element stand for?**

- A. Inline video
- B. Inline Frame
- C. Inner Frame
- D. Inline Framing

**Correct Answer: B. Inline Frame**

**Explanation:**

`iframe` stands for **Inline Frame**.

The `<iframe>` element embeds another HTML document or external resource inside the current page.

For example, it can be used to embed a YouTube video:

```html
<iframe
  src="https://www.youtube.com/embed/VIDEO_ID"
  width="560"
  height="315"
  title="Embedded YouTube Video"
  allowfullscreen
></iframe>
```

The `src` attribute specifies the resource to embed, while `title` provides an accessible description.

---

### Question 20 — Active Link State

**What does the active state mean for anchor elements?**

- A. The mouse cursor is over the link.
- B. A user is actively clicking on it.
- C. The link is disabled and cannot be clicked.
- D. The link has been visited by the user.

**Correct Answer: B. A user is actively clicking on it.**

**Explanation:**

The `:active` CSS pseudo-class applies while an element is being activated, such as while a user presses a link.

The main link states are:

- `:link`: An unvisited link.
- `:visited`: A link the user has visited.
- `:hover`: The pointer is over the link.
- `:focus`: The link has keyboard or other focus.
- `:active`: The link is being activated.

A commonly taught ordering is **LVHFA**:

```css
a:link {
  color: blue;
}

a:visited {
  color: purple;
}

a:hover {
  color: red;
}

a:focus {
  outline: 2px solid orange;
}

a:active {
  color: green;
}
```

---

## Final Review

| Item                              | Result |
| --------------------------------- | -----: |
| Total questions                   |     20 |
| Correct answers required          |     18 |
| Passing percentage                |    90% |
| Correct answers in your attempt   |     19 |
| Incorrect answers in your attempt |      1 |
| Your score                        |    95% |

**Your quiz result: Passed!**

You answered Question 16 incorrectly in your attempt. Remember that `<link>` is a void element and does not need a closing tag.

---

## Key Concepts to Remember

Before moving on from Basic HTML, make sure you understand:

1. HTML document structure and the roles of `<head>` and `<body>`.
2. HTML elements, attributes, and boolean attributes.
3. The difference between IDs and classes.
4. HTML entities and void elements.
5. The `<link>` and `<script>` elements.
6. Metadata, SEO, and Open Graph properties.
7. Audio, video, iframe, and SVG elements.
8. Image optimization and licensing.
9. Absolute URLs and relative paths.
10. Link targets and CSS pseudo-classes.

## Learning Resources

- [freeCodeCamp — Responsive Web Design](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
- [MDN — HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [MDN — HTML Elements Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN — HTML Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes)
- [MDN — CSS Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)

---

**Basic HTML curriculum review completed.**
