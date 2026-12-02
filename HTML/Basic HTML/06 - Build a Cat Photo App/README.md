# Build a Cat Photo App

**Source:** [freeCodeCamp](https://www.freecodecamp.org/)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 06 - Build a Cat Photo App  
**Activity Type:** Workshop  
**Progress:** Completed

---

## Overview

This workshop introduces fundamental HTML elements through the creation of a simple Cat Photo App.

The project demonstrates how to structure webpage content, create hyperlinks, display images, organize information into lists, and use semantic HTML elements.

The application contains two main sections:

- Cat Photos
- Cat Lists

---

## Project Structure

```text
06 - Build a Cat Photo App/
│
├── README.md
└── index.html
```

---

## Concepts Learned

### 1. HTML Document Structure

The project uses the standard HTML document structure:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>CatPhotoApp</title>
  </head>

  <body>
    <!-- Page content -->
  </body>
</html>
```

Important elements:

| Element           | Purpose                                       |
| ----------------- | --------------------------------------------- |
| `<!DOCTYPE html>` | Declares an HTML5 document.                   |
| `<html>`          | Root element of the webpage.                  |
| `<head>`          | Contains document metadata.                   |
| `<meta>`          | Provides metadata such as character encoding. |
| `<title>`         | Defines the browser tab title.                |
| `<body>`          | Contains visible webpage content.             |

### 2. Semantic HTML Elements

The project uses semantic elements to organize content.

| Element        | Purpose                                                         |
| -------------- | --------------------------------------------------------------- |
| `<main>`       | Contains the primary content of the webpage.                    |
| `<section>`    | Groups related content into sections.                           |
| `<footer>`     | Represents footer information.                                  |
| `<figure>`     | Groups self-contained content such as an image and its caption. |
| `<figcaption>` | Provides a caption for a figure.                                |

### 3. Headings and Paragraphs

Headings establish a content hierarchy.

```html
<h1>CatPhotoApp</h1>
<h2>Cat Photos</h2>
<h3>Things cats love:</h3>
```

Paragraphs are created using:

```html
<p>Everyone loves cute cats online!</p>
```

### 4. Hyperlinks

The `<a>` element creates hyperlinks.

Example:

```html
<a href="https://freecatphotoapp.com"> cat photos </a>
```

Important attributes:

| Attribute         | Purpose                                                                   |
| ----------------- | ------------------------------------------------------------------------- |
| `href`            | Specifies the destination URL.                                            |
| `target="_blank"` | Opens the linked resource in a new browsing context, typically a new tab. |

### 5. Images

The `<img>` element displays images.

```html
<img
  src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg"
  alt="A cute orange cat lying on its back."
/>
```

| Attribute | Purpose                                         |
| --------- | ----------------------------------------------- |
| `src`     | Specifies the image location.                   |
| `alt`     | Provides alternative text describing the image. |

Images are void elements and do not require closing tags.

### 6. Unordered Lists

The `<ul>` element creates an unordered list.

Each item is represented by an `<li>` element.

```html
<ul>
  <li>catnip</li>
  <li>laser pointers</li>
  <li>lasagna</li>
</ul>
```

### 7. Ordered Lists

The `<ol>` element creates a numbered list.

```html
<ol>
  <li>flea treatment</li>
  <li>thunder</li>
  <li>other cats</li>
</ol>
```

### 8. Text Emphasis

HTML provides elements for emphasizing text.

**Emphasis:**

```html
<em>love</em>
```

The `<em>` element gives text stress emphasis.

**Strong importance:**

```html
<strong>hate</strong>
```

The `<strong>` element indicates that its content has strong importance, seriousness, or urgency.

### 9. HTML Comments

Comments allow developers to add notes inside HTML source code.

```html
<!-- This is a comment dividing the sections -->
```

Comments are not displayed as webpage content.

---

## Project Features

- Main page heading.
- Cat Photos section.
- External hyperlinks.
- Images with descriptive alternative text.
- Clickable image linking to an external gallery.
- Unordered list of things cats love.
- Ordered list of things cats hate.
- Image captions using figure and figcaption.
- Text emphasis using em and strong.
- Semantic page structure.
- Footer containing a freeCodeCamp link.

---

## Key Takeaways

- HTML provides the structure and meaning of webpage content.
- Semantic elements make documents easier to understand and maintain.
- Anchor elements create navigation between resources.
- Images should include descriptive alternative text.
- Ordered and unordered lists organize related information.
- Figures and captions associate images with descriptions.
- Strong and emphasis elements provide semantic meaning to text.
- HTML comments help document source code.

---

## Resources

- [freeCodeCamp - Build a Cat Photo App](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-cat-photo-app)
- [MDN - HTML Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN - Anchor Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a)
- [MDN - Image Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img)
- [MDN - Figure Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figure)
- [MDN - HTML Lists](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul)

---

_Personal implementation and learning notes based on the freeCodeCamp Basic HTML curriculum._
