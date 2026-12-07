# Basic HTML Review

**Source:** [freeCodeCamp](https://www.freecodecamp.org/)  
**Subject:** HTML  
**Activity:** 22 of 23  
**Type:** Review

## Overview

This review brings together the fundamental HTML concepts covered throughout the Basic HTML curriculum. It revisits HTML document structure, common elements, attributes, semantic grouping, metadata, media, multimedia, links, and file paths.

The purpose of this activity is to consolidate the concepts and understand how they work together when building web pages.

---

## 1. HTML Basics

### Role of HTML

HTML stands for **HyperText Markup Language**. It represents the content and structure of a web page.

HTML elements are the building blocks of an HTML document. They define content such as headings, paragraphs, links, images, and more.

### HTML Elements

Most HTML elements consist of:

- An opening tag.
- Content.
- A closing tag.

```html
<p>This is a paragraph.</p>
```

### Void Elements

Void elements cannot contain content and do not require closing tags.

Examples include:

```html
<img src="image.jpg" alt="Description" /> <meta charset="UTF-8" />
```

Some codebases include a forward slash before the closing angle bracket, such as `<img />`. This is also commonly seen in HTML.

### Attributes

Attributes provide additional information about an element or specify how it should behave.

```html
<a href="https://www.freecodecamp.org"> Visit freeCodeCamp </a>
```

The `href` attribute specifies the destination of the link.

### Boolean Attributes

Boolean attributes can be present or absent.

- Present: the attribute is enabled or true.
- Absent: the attribute is disabled or false.

Examples include `disabled`, `readonly`, and `required`.

```html
<input type="text" disabled /> <input type="text" required />
```

### HTML Comments

Comments allow developers to leave notes in their code.

```html
<!-- This is an HTML comment. -->
```

---

## 2. Common HTML Elements

| Element         | Purpose                                           |
| --------------- | ------------------------------------------------- |
| `<h1>` – `<h6>` | Define headings from highest to lowest importance |
| `<p>`           | Represents a paragraph                            |
| `<img>`         | Displays an image                                 |
| `<body>`        | Contains the visible document content             |
| `<section>`     | Groups related content into a section             |
| `<div>`         | Generic container without semantic meaning        |
| `<a>`           | Creates a hyperlink                               |
| `<ul>`          | Creates an unordered list                         |
| `<ol>`          | Creates an ordered list                           |
| `<li>`          | Represents a list item                            |
| `<em>`          | Adds emphasis to text                             |
| `<strong>`      | Indicates strong importance                       |
| `<figure>`      | Groups self-contained content, such as an image   |
| `<figcaption>`  | Provides a caption for a figure                   |
| `<main>`        | Represents the main content of a page             |
| `<footer>`      | Represents footer content                         |
| `<button>`      | Creates a clickable button                        |

### Headings

HTML provides six heading levels. The lower the number, the higher the heading's importance.

```html
<h1>Main Heading</h1>
<h2>Section Heading</h2>
<h3>Subsection Heading</h3>
```

### Images

The `src` attribute specifies the image location, while `alt` provides alternative text.

```html
<img src="image.jpg" alt="A descriptive explanation of the image." />
```

### Links

The anchor element creates links. Its `href` attribute specifies the destination.

```html
<a href="https://www.freecodecamp.org"> Visit freeCodeCamp </a>
```

### Lists

An unordered list uses bullet points:

```html
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>
```

An ordered list uses numbered items:

```html
<ol>
  <li>Learn HTML</li>
  <li>Learn CSS</li>
  <li>Learn JavaScript</li>
</ol>
```

### Text Emphasis

`<em>` emphasizes text, while `<strong>` indicates strong importance.

```html
<p>Cats <em>love</em> lasagna.</p>

<p>
  <strong>Important:</strong>
  Read the instructions carefully.
</p>
```

### Figures and Captions

The `<figure>` element groups content such as images or diagrams. The `<figcaption>` element provides its caption.

```html
<figure>
  <img src="cats.jpg" alt="Two cats resting together." />
  <figcaption>Two cats resting together.</figcaption>
</figure>
```

---

## 3. Identifiers and Grouping

### IDs

An `id` uniquely identifies an HTML element within a document.

```html
<h1 id="page-title">Movie Review Page</h1>
```

ID values should not be duplicated within the same HTML document and cannot contain spaces. Multiple words can be separated using dashes or underscores.

```html
<div id="red-box"></div>
<div id="main_content"></div>
```

### Classes

Classes group elements for styling and behavior.

Unlike IDs, class names can be reused throughout a document. An element can also have multiple classes.

```html
<div class="box"></div>

<div class="box red-box"></div>
<div class="box blue-box"></div>
```

---

## 4. Special Characters and Linking

### HTML Entities

HTML entities, also called character references, represent reserved characters in HTML.

| Entity   | Character |
| -------- | --------- |
| `&amp;`  | `&`       |
| `&lt;`   | `<`       |
| `&gt;`   | `>`       |
| `&quot;` | `"`       |

Example:

```html
<p>This is an &lt;img&gt; element.</p>
```

### The `<link>` Element

The `<link>` element connects an HTML document to external resources, such as stylesheets and site icons.

```html
<link rel="stylesheet" href="./styles.css" />
```

- `rel` specifies the relationship between the HTML document and the linked resource.
- `href` specifies the resource's location.

### The `<script>` Element

The `<script>` element embeds executable code or loads an external JavaScript file.

Inline JavaScript:

```html
<script>
  alert("Welcome to freeCodeCamp");
</script>
```

External JavaScript:

```html
<script src="./script.js"></script>
```

Separating JavaScript into an external file helps keep HTML and JavaScript organized.

---

## 5. HTML Boilerplate and Character Encoding

An HTML boilerplate provides the basic structure and essential elements required by an HTML document.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My Web Page</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>

  <body>
    <!-- Page content goes here. -->
  </body>
</html>
```

### Important Boilerplate Elements

| Element or declaration | Purpose                                    |
| ---------------------- | ------------------------------------------ |
| `<!DOCTYPE html>`      | Tells the browser to use the HTML standard |
| `<html>`               | Represents the root of the HTML document   |
| `lang`                 | Specifies the document's language          |
| `<head>`               | Contains document metadata                 |
| `<meta>`               | Provides metadata about the document       |
| `<title>`              | Sets the browser tab title                 |
| `<body>`               | Contains the page's visible content        |

### UTF-8 Character Encoding

UTF-8 stands for **UCS Transformation Format 8**. It is a standardized character encoding widely used on the web.

Character encoding is the method computers use to store characters as data.

The `charset` attribute specifies the character encoding:

```html
<meta charset="UTF-8" />
```

---

## 6. SEO and Social Sharing

### SEO

SEO stands for **Search Engine Optimization**. It involves optimizing web pages to improve their visibility in search engines.

### Meta Description

The meta description provides a short description of a web page.

```html
<meta
  name="description"
  content="Discover gardening tips, useful techniques, and advice for maintaining a beautiful garden."
/>
```

### Open Graph

The Open Graph protocol controls how website content appears when shared on social media platforms.

Open Graph properties are defined using `<meta>` elements inside the document's `<head>`.

| Property   | Purpose                                              |
| ---------- | ---------------------------------------------------- |
| `og:title` | Sets the title displayed in a social media preview   |
| `og:type`  | Specifies the type of content                        |
| `og:image` | Specifies the preview image                          |
| `og:url`   | Specifies the URL associated with the shared content |

Example:

```html
<meta property="og:title" content="My Website" />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://example.com/preview.jpg" />
<meta property="og:url" content="https://example.com" />
```

---

## 7. Media Elements and Optimization

### Replaced Elements

A replaced element is an element whose content is determined by an external resource rather than directly by CSS.

Examples include:

- `<img>`
- `<iframe>`
- `<video>`
- `<embed>`
- `<input type="image">` in the relevant circumstances

CSS can control the layout and positioning of replaced elements, but it does not directly control their externally supplied content.

### The `<iframe>` Element

`iframe` stands for **Inline Frame**. It embeds another HTML document or external content within the current page.

```html
<iframe
  src="https://www.example.com"
  title="Example Website"
  width="560"
  height="315"
></iframe>
```

The `allowfullscreen` boolean attribute allows the embedded content to be displayed in fullscreen mode.

```html
<iframe
  src="video-url"
  title="Embedded Video"
  width="560"
  height="315"
  allowfullscreen
></iframe>
```

### Image Optimization

Three important considerations when optimizing media are:

1. **Size:** Choose image dimensions appropriate for how the image will be displayed.
2. **Format:** Consider modern formats such as WebP and AVIF.
3. **Compression:** Reduce file size while considering the effect on image quality.

PNG and JPG are common formats, while WebP and AVIF can offer more optimized image delivery.

### Image Licenses

Images are protected by copyright unless their licensing or legal status allows other uses.

Important licensing concepts include:

- **Public domain:** Works that are not restricted by copyright and can generally be used without copyright permission.
- **Creative Commons:** A family of licenses that specify permitted uses and conditions.
- **CC0:** A dedication intended to place a work in the public domain.
- **Permissive licenses:** Licenses that allow broad use under specified conditions.

Always check the specific license and its requirements before using an image.

### SVG

SVG stands for **Scalable Vector Graphics**.

SVGs represent graphics using paths, equations, points, lines, and curves rather than storing the image as a fixed grid of pixels.

Because SVG graphics are vector-based, they can be scaled without losing visual quality.

---

## 8. Multimedia Integration

### Audio and Video Elements

HTML provides `<audio>` and `<video>` elements for embedding multimedia.

Commonly supported formats include:

| Element   | Formats        |
| --------- | -------------- |
| `<audio>` | MP3, WAV, OGG  |
| `<video>` | MP4, OGG, WebM |

Actual playback support can depend on the browser and the media codecs used.

### Audio Controls

The `controls` attribute displays built-in playback controls.

```html
<audio src="audio.mp3" controls></audio>
```

### Multimedia Attributes

| Attribute  | Purpose                                        |
| ---------- | ---------------------------------------------- |
| `controls` | Displays playback controls                     |
| `autoplay` | Requests automatic playback                    |
| `loop`     | Repeats playback continuously                  |
| `muted`    | Starts playback in a muted state               |
| `poster`   | Displays an image while a video is downloading |

These are boolean attributes except `poster`, which takes an image URL as its value.

### The `<source>` Element

The `<source>` element provides alternative media sources. The browser selects the first source it can play.

```html
<audio controls>
  <source src="audio.ogg" type="audio/ogg" />
  <source src="audio.wav" type="audio/wav" />
  <source src="audio.mp3" type="audio/mpeg" />
</audio>
```

### Video Example

```html
<video
  src="video.mp4"
  controls
  loop
  muted
  poster="preview.jpg"
  width="620"
></video>
```

The `poster` attribute is specific to the video element and is not available on the audio element.

---

## 9. Target Attribute Types

The `target` attribute specifies where an anchor link should open.

| Value          | Behavior                                                |
| -------------- | ------------------------------------------------------- |
| `_self`        | Opens in the current browsing context; default          |
| `_blank`       | Opens in a new browsing context, typically a new tab    |
| `_parent`      | Opens in the parent browsing context                    |
| `_top`         | Opens in the top-most browsing context                  |
| `_unfencedTop` | Experimental value associated with the Fenced Frame API |

Examples:

```html
<a href="https://freecodecamp.org" target="_self"> Open in the current tab </a>

<a href="https://freecodecamp.org" target="_blank"> Open in a new tab </a>

<a href="https://freecodecamp.org" target="_parent">
  Open in the parent context
</a>

<a href="https://freecodecamp.org" target="_top"> Open in the top context </a>
```

---

## 10. Absolute and Relative Paths

A path specifies the location of a file or directory.

Paths are used to reference resources such as images, stylesheets, scripts, and other HTML pages.

### Path Syntax

| Syntax | Meaning                                                              |
| ------ | -------------------------------------------------------------------- |
| `/`    | Path separator; also commonly used to start a root-relative web path |
| `.`    | Current directory                                                    |
| `..`   | Parent directory                                                     |

Examples:

```text
public/index.html
./favicon.ico
../src/index.css
```

### Absolute Path

An absolute path describes a complete route to a resource from the root of a file system.

### Absolute URL

An absolute URL includes the protocol and domain name, as well as the resource path.

```html
<a href="https://www.freecodecamp.org"> Visit freeCodeCamp </a>
```

### Relative Path

A relative path describes a resource location in relation to the current file.

```html
<a href="about.html">About Page</a>
```

Relative paths are useful for linking resources within the same website.

---

## 11. Link States

CSS provides pseudo-classes for styling links according to their interaction state.

| Pseudo-class | Meaning                                           |
| ------------ | ------------------------------------------------- |
| `:link`      | A link that has not been visited                  |
| `:visited`   | A link the user has already visited               |
| `:hover`     | A link currently under the pointer                |
| `:focus`     | A link that currently has keyboard or other focus |
| `:active`    | A link being activated by the user                |

Example:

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

The commonly taught ordering is:

**LVHFA**

- Link
- Visited
- Hover
- Focus
- Active

---

## 12. Key Takeaways

After reviewing this activity, you should be able to:

- Explain the purpose of HTML and the structure of an HTML element.
- Distinguish regular elements from void elements.
- Understand attributes and boolean attributes.
- Use common HTML elements to structure content.
- Explain the difference between IDs and classes.
- Use HTML entities for reserved characters.
- Connect external stylesheets and JavaScript files.
- Build a valid HTML boilerplate.
- Explain UTF-8 character encoding.
- Add metadata and Open Graph properties.
- Understand replaced elements and embed external content with iframes.
- Describe image formats, optimization, and licensing.
- Create SVG graphics and embed audio and video.
- Use the `target` attribute appropriately.
- Distinguish absolute paths, absolute URLs, and relative paths.
- Style links using CSS pseudo-classes.

---

## Resources

- [freeCodeCamp](https://www.freecodecamp.org/)
- [MDN Web Docs - HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [MDN Web Docs - HTML Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN Web Docs - HTML Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes)
- [MDN Web Docs - SVG](https://developer.mozilla.org/en-US/docs/Web/SVG)
- [MDN Web Docs - CSS Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)

---

**Next Activity:** Basic HTML Quiz
