# Working with Links

**Source:** [freeCodeCamp — Working with Links](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-working-with-links)

**Subject:** HTML  
**Activity:** 21 of 23  
**Type:** Theory

## 1. The target Attribute

The `target` attribute of an anchor (`<a>`) element specifies where the linked resource should open.

### The Four Main Target Values

| Value     | Description                                                                   |
| --------- | ----------------------------------------------------------------------------- |
| `_self`   | Opens the link in the current browsing context. This is the default behavior. |
| `_blank`  | Opens the link in a new browsing context, usually a new tab or window.        |
| `_parent` | Opens the link in the parent browsing context.                                |
| `_top`    | Opens the link in the top-level browsing context, replacing any frames.       |

There is also an experimental value, `_unfencedTop`, associated with the Fenced Frames API.

### Examples

```html
<!-- Opens in the current tab -->
<a href="https://freecodecamp.org" target="_self"> Visit freeCodeCamp </a>

<!-- Opens in a new tab or window -->
<a href="https://freecodecamp.org" target="_blank"> Visit freeCodeCamp </a>
```

**Important:** `_self` is the default value, so specifying it is usually unnecessary.

When using `target="_blank"`, modern browsers generally provide implicit `noopener` protection. You may also explicitly specify `rel="noopener"` when appropriate.

## 2. Absolute and Relative Paths

A path specifies the location of a file or directory within a file system or website.

There are two main types of paths:

- Absolute paths
- Relative paths

### Absolute Paths

An absolute path specifies the complete location of a resource starting from a root directory.

For example:

```text
/Users/user/Desktop/project/pages/about.html
```

A root-relative website path is another common form:

```html
<a href="/pages/about.html">About Page</a>
```

This starts from the website's root directory rather than the current document's directory.

### Absolute URLs

An absolute URL provides the complete address needed to access a resource.

It generally includes:

- Protocol (such as `https://`)
- Domain name (for web resources)
- Resource path
- Optional query parameters or fragments

Example:

```html
<a href="https://www.freecodecamp.org/"> Visit freeCodeCamp </a>
```

A local file URL can also be absolute:

```text
file:///Users/user/Desktop/project/pages/about.html
```

### Relative Paths

A relative path identifies a resource based on the location of the current file.

It does not include the full protocol and domain.

Consider this structure:

```text
website/
├── index.html
├── about.html
└── pages/
    └── contact.html
```

From `index.html`, linking to `about.html`:

```html
<a href="./about.html">About Page</a>
```

From `contact.html`, linking to `about.html`:

```html
<a href="../about.html">About Page</a>
```

### When to Use Each Type

| Type          | When to Use                                                           |
| ------------- | --------------------------------------------------------------------- |
| Absolute path | When referencing a resource from a fixed root or filesystem location. |
| Absolute URL  | When linking to an external website or resource.                      |
| Relative path | When linking to resources within the same project or website.         |

Relative paths are generally easier to maintain when organizing website files.

## 3. Slashes, Single Dots, and Double Dots

File paths use special characters to identify locations.

### Forward Slash `/`

The forward slash is a path separator. It separates directory and file names.

Example:

```text
public/images/logo.png
```

It separates the `public`, `images`, and `logo.png` components.

In URL paths, forward slashes are used regardless of the operating system.

### Single Dot `.`

A single dot represents the current directory.

Example:

```html
<img src="./images/logo.png" alt="Website logo" />
```

This means the `images` directory is inside the current directory.

### Double Dot `..`

Two dots represent the parent directory.

Example:

```html
<link rel="stylesheet" href="../styles/main.css" />
```

This means:

1. Move up one directory.
2. Enter the `styles` directory.
3. Access `main.css`.

### Example Directory Structure

```text
my-app/
├── public/
│   ├── favicon.ico
│   └── index.html
│
└── src/
    ├── index.css
    └── index.js
```

From `public/index.html`:

| Resource      | Relative Path      |
| ------------- | ------------------ |
| `favicon.ico` | `./favicon.ico`    |
| `index.css`   | `../src/index.css` |
| `index.js`    | `../src/index.js`  |

### Quick Comparison

| Syntax | Meaning                                                                      |
| ------ | ---------------------------------------------------------------------------- |
| `/`    | Root-relative path in a website URL, or path separator depending on context. |
| `./`   | Current directory.                                                           |
| `../`  | Parent directory.                                                            |

**Remember:** A leading `/` in a website URL is root-relative, while `./` and `../` are relative path references.

## 4. Link States in CSS

Links can have different visual states depending on user interaction and browsing history.

CSS provides pseudo-classes to style these states.

### The Five Link States

| Pseudo-class | Description                                                    |
| ------------ | -------------------------------------------------------------- |
| `:link`      | Represents an unvisited link.                                  |
| `:visited`   | Represents a link the user has visited.                        |
| `:hover`     | Applies when the pointer is over the link.                     |
| `:focus`     | Applies when the link receives keyboard or programmatic focus. |
| `:active`    | Applies while the link is being activated.                     |

### 1. The :link State

The default state for an unvisited link.

```css
a:link {
  color: blue;
}
```

### 2. The :visited State

Applies when the linked page has already been visited.

```css
a:visited {
  color: purple;
}
```

Browsers restrict which CSS properties can affect visited links to protect browsing-history privacy.

### 3. The :hover State

Applies when the pointer moves over the link.

```css
a:hover {
  color: red;
}
```

### 4. The :focus State

Applies when the link receives focus, such as when a user navigates using the Tab key.

```css
a:focus {
  color: green;
}
```

### 5. The :active State

Applies while the link is being activated, such as during a mouse click.

```css
a:active {
  color: black;
}
```

## 5. Correct CSS Styling Order

When styling links, remember this order:

1. `:link`
2. `:visited`
3. `:hover`
4. `:focus`
5. `:active`

A useful memory aid is **LVHFA**.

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
  color: green;
  outline: 2px solid currentColor;
}

a:active {
  color: black;
}
```

This order helps avoid unexpected styling conflicts when multiple pseudo-classes apply.

## Key Takeaways

- The `target` attribute controls where a linked resource opens.
- `_self` is the default target value.
- `_blank` usually opens a link in a new tab or window.
- `_parent` targets the parent browsing context.
- `_top` targets the top-level browsing context.
- Absolute paths specify a complete filesystem or root-based location.
- Absolute URLs include the information needed to access a resource.
- Relative paths are based on the current document's location.
- `./` represents the current directory.
- `../` represents the parent directory.
- The five link states are `:link`, `:visited`, `:hover`, `:focus`, and `:active`.
- The recommended styling order is LVHFA.

## Quiz Answers

### Target Attribute

1. How many current target values are there to choose from? **4**
2. Where does `_blank` open a link? **In a new window or tab.**
3. What is the default target behavior? **Opens in the same window or tab.**

### Absolute and Relative Paths

1. What are the two types of paths? **Absolute and relative paths.**
2. How do you link to an internet-only resource? **Absolute URL.**
3. Which protocol is used for a local absolute URL? **`file://`**

### Path Syntax

1. Which is an absolute path? **`/public/styles.css`**
2. Which is a relative path to the current directory? **`./script.js`**
3. Which is a relative path to the parent directory? **`../src/nav.html`**

### Link States

1. What is the default state of a link? **`:link`**
2. Which state applies while a user is clicking a link? **`:active`**
3. In what order should links be styled? **`:link`, `:visited`, `:hover`, `:focus`, `:active`.**

## Resources

- [MDN — HTML Anchor Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a)
- [MDN — HTML Links](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links)
- [MDN — CSS Link Styling](https://developer.mozilla.org/en-US/docs/Web/CSS/:link)
- [MDN — CSS Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)
- [freeCodeCamp — Responsive Web Design](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
