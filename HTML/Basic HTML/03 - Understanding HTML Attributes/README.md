# Understanding HTML Attributes

**Source:** freeCodeCamp  
**Course:** Basic HTML  
**Activity:** 03  
**Type:** Theory  
**Status:** Completed

## 1. What Role Does HTML Play on the Web?

HTML stands for HyperText Markup Language.

It is used to define the content and structure of webpages.

### Main Responsibilities

- Structure webpage content.
- Organize headings and paragraphs.
- Display images and multimedia.
- Create hyperlinks.
- Provide semantic meaning to content.

### HTML Elements

Most HTML elements have:

- Opening tag
- Content
- Closing tag

Example:

\```html
<p>I am a paragraph element.</p>
\```

### Opening and Closing Tags

Opening tag:

\```html
<p>
\```

Closing tag:

\```html
</p>
\```

HTML tag names are case-insensitive, but lowercase is the recommended convention.

### Void Elements

Void elements do not have closing tags or content.

Example:

\```html
<img src="image.jpg" alt="Example image">
\```

The `/` in `<img />` is optional in HTML.

---

## 2. HTML Attributes

Attributes provide additional information about HTML elements or define their behavior.

### Basic Syntax

\```html
<element attribute="value">Content</element>
\```

### Common Attributes

| Attribute | Purpose |
|---|---|
| `src` | Specifies the source of an image or resource |
| `alt` | Provides alternative text for images |
| `href` | Specifies the destination of a hyperlink |
| `target` | Specifies where a linked document opens |
| `type` | Specifies the type of an input element |
| `checked` | Sets a checkbox or radio button as checked |
| `disabled` | Disables an element |
| `readonly` | Makes an input read-only |
| `required` | Makes a field mandatory |

### The href and target Attributes

\```html
<a href="https://www.freecodecamp.org" target="_blank">
  Visit freeCodeCamp
</a>
\```

- `href` defines the destination URL.
- `target="_blank"` opens the link in a new tab.

### The src and alt Attributes

\```html
<img
  src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/cats.jpg"
  alt="Two tabby kittens sleeping together on a couch."
/>
\```

- `src` specifies the image location.
- `alt` describes the image for accessibility.

### Boolean Attributes

Boolean attributes represent true or false states.

Their presence generally means true; their absence means false.

Example:

\```html
<input type="checkbox" checked>
<input type="text" disabled>
\```

Other examples:

- `checked`
- `disabled`
- `readonly`
- `required`

---

## 3. HTML, CSS, and JavaScript

| Technology | Responsibility |
|---|---|
| HTML | Content and structure |
| CSS | Styling and presentation |
| JavaScript | Interactivity and behavior |

A useful analogy is a building:

- HTML is the building's foundation and structure.
- CSS is its interior and exterior design.
- JavaScript is its electrical and water system.

---

## 4. Quiz Review

### Questions — HTML Fundamentals

1. What does HTML stand for?
   - Correct answer: HyperText Markup Language

2. Which is the correct syntax for a closing tag?
   - Correct answer: `</p>`

3. Which is a valid attribute inside the img element?
   - Correct answer: `src`

### Questions — HTML Attributes

4. Which is an example of a boolean attribute?
   - Correct answer: `disabled`

5. What is the role of an HTML attribute?
   - Correct answer: Attributes provide additional information and help define the behavior of HTML elements.

6. Which is the correct syntax for a boolean attribute?
   - Correct answer: `<input type="checkbox" checked>`

---

## Key Takeaways

- HTML defines webpage structure and content.
- Elements consist of tags and content.
- Void elements do not require closing tags.
- Attributes provide additional information and functionality.
- Boolean attributes represent true or false states.
- HTML, CSS, and JavaScript work together to create modern websites.