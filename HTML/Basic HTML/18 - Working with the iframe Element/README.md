# Working with the iframe Element

**Source:** [freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-working-with-media)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 18 of 23  
**Type:** Theory

---

## Overview

The `<iframe>` element stands for **Inline Frame**. It allows developers to embed external HTML content directly inside a webpage.

Common examples include:

- YouTube videos
- Interactive maps
- External webpages
- Other HTML documents

An iframe creates a separate browsing context within the current page.

## 1. Replaced Elements

A **replaced element** is an HTML element whose content is determined by an external resource rather than directly by CSS.

Common examples include:

- `<img>` — displays an external image.
- `<iframe>` — displays an external document or webpage.
- `<video>` — displays video content.
- `<embed>` — embeds external content.
- `<input type="image">` — displays an image used as an input control.

### What can CSS control?

CSS can control the layout and appearance of a replaced element, including:

- Width and height
- Positioning
- Margins and padding
- Borders
- Filters

However, CSS cannot directly modify the internal content of the external resource.

For example, CSS applied to an iframe can change the dimensions of its frame, but it cannot directly change the font size or color of an `<h1>` inside the embedded webpage.

## 2. The iframe Element

The basic syntax is:

```html
<iframe src="https://example.com"></iframe>
```

The iframe displays the resource specified by its `src` attribute.

### Important iframe Attributes

| Attribute         | Purpose                                                                       |
| ----------------- | ----------------------------------------------------------------------------- |
| `src`             | Specifies the URL of the resource to embed.                                   |
| `width`           | Sets the width of the iframe.                                                 |
| `height`          | Sets the height of the iframe.                                                |
| `title`           | Provides an accessible description of the embedded content.                   |
| `allowfullscreen` | Allows the embedded content to enter fullscreen mode.                         |
| `allow`           | Specifies which features the embedded content may use.                        |
| `srcdoc`          | Provides HTML content directly inside the iframe.                             |
| `referrerpolicy`  | Controls the referrer information sent when requesting the embedded resource. |

### Example: Embedding a YouTube Video

```html
<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/PkZNo7MFNFg"
  title="Learn JavaScript - Full Course for Beginners"
  allowfullscreen
></iframe>
```

The video is loaded from YouTube and displayed inside the iframe.

### Example: Embedding a Map

```html
<iframe
  width="425"
  height="350"
  src="https://www.openstreetmap.org/export/embed.html"
  title="Embedded map"
></iframe>
```

An iframe can also display interactive maps from services that provide embedding support.

## 3. Understanding the Allow Attribute

The `allow` attribute defines which browser features an embedded document is permitted to use.

For example:

```html
<iframe
  src="https://www.youtube.com/embed/example"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
></iframe>
```

The listed features are permissions requested for the embedded content. Browser policies and the embedding service can impose additional restrictions.

## 4. The srcdoc Attribute

The `srcdoc` attribute allows you to embed HTML directly without loading a separate document through a URL.

Example:

```html
<iframe
  title="Embedded HTML example"
  width="400"
  height="200"
  srcdoc="<h1>Hello from an iframe!</h1><p>This HTML is embedded directly.</p>"
></iframe>
```

Unlike `src`, which points to an external resource, `srcdoc` contains the HTML document itself.

## 5. Accessibility Considerations

Always provide a meaningful `title` attribute for an iframe.

Screen readers can use this title to help users understand the purpose of the embedded content.

For example:

```html
<iframe
  src="https://www.youtube.com/embed/example"
  title="Introduction to JavaScript video"
></iframe>
```

Avoid vague titles such as `iframe` or `video` when a more descriptive title is possible.

## 6. Important Security and Compatibility Notes

- Not every website allows itself to be embedded in an iframe. Some websites use security policies that prevent embedding.
- Cross-origin restrictions generally prevent the parent page from accessing or modifying the embedded document's contents through JavaScript.
- The `allow` attribute does not override browser security policies.
- Only embed content from sources you trust.
- Use an appropriate `title` for accessibility.

---

## Quiz Answers

| Question                                                         | Correct Answer             |
| ---------------------------------------------------------------- | -------------------------- |
| What can you style in a replaced element?                        | The layout or positioning. |
| What is a replaced element replaced with?                        | An external object.        |
| Which of these is a replaced element?                            | `iframe`                   |
| What does iframe mean?                                           | Inline frame.              |
| Which attribute specifies the location of the embedded resource? | `src`                      |
| Which attribute embeds direct HTML instead of using `src`?       | `srcdoc`                   |

---

## Key Takeaways

1. Replaced elements display content supplied by external resources.
2. CSS can control the layout of replaced elements but cannot directly modify their external content.
3. The `<iframe>` element stands for Inline Frame.
4. The `src` attribute specifies the embedded resource.
5. The `width` and `height` attributes control iframe dimensions.
6. The `title` attribute improves accessibility.
7. The `allowfullscreen` attribute permits fullscreen presentation.
8. The `allow` attribute controls permitted embedded features.
9. The `srcdoc` attribute embeds HTML directly inside an iframe.

---

## Resources

- [freeCodeCamp — Working with the iframe Element](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-working-with-media)
- [MDN — iframe Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)
- [MDN — Replaced Elements](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_images/Replaced_element)
- [YouTube — Embed Videos](https://support.google.com/youtube/answer/171780)
- [OpenStreetMap — Export](https://www.openstreetmap.org/export)
