# Debug a Pet Adoption Page

**Source:** [freeCodeCamp](https://www.freecodecamp.org/)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 04 - Debug a Pet Adoption Page  
**Activity Type:** Lab  
**Progress:** Completed

---

## Overview

This lab focuses on identifying and correcting common HTML attribute and element errors.

The exercise involves debugging a pet adoption webpage that contains incorrectly configured image and anchor elements.

The objective was to correct the HTML so images display properly and navigation links work as intended.

---

## User Stories

The exercise provided the following requirements:

1. Replace the incorrect `href` attribute in the image element with `src`.
2. Replace the invalid `att` attribute with `alt`.
3. Remove the closing `</img>` tag because `img` is a void element.
4. Replace the `src` attribute in the cat anchor element with `href`.
5. Replace the `src` attribute in the dog anchor element with `href`.

---

## Problems Identified and Solutions

### 1. Incorrect Image Source Attribute

**Incorrect:**

```html
<img href="image-url" />
```

**Correct:**

```html
<img src="image-url" />
```

The `src` attribute specifies the location of an image resource.

The `href` attribute is used for links and other references, not for specifying an image's source.

### 2. Incorrect Alternative Text Attribute

**Incorrect:**

```html
<img att="Description of the image" />
```

**Correct:**

```html
<img alt="Description of the image" />
```

The `alt` attribute provides alternative text for an image.

It is particularly useful for:

- Screen readers and accessibility.
- Situations where an image cannot load.
- Providing textual context about image content.

### 3. Incorrect Image Closing Tag

**Incorrect:**

```html
<img src="image-url"></img>
```

**Correct:**

```html
<img src="image-url" />
```

The `img` element is a void element.

Void elements cannot contain child content and do not have closing tags.

Other examples include:

- `br`
- `hr`
- `input`
- `meta`
- `link`

### 4. Incorrect Anchor URL Attribute

**Incorrect:**

```html
<a src="/cats">Visit cats page</a>
```

**Correct:**

```html
<a href="/cats">Visit cats page</a>
```

The `href` attribute specifies the URL or destination of a hyperlink.

The same correction applies to the dogs page.

---

## Corrected Implementation

The complete corrected webpage is available in `solution.html`.

The original broken implementation is preserved in `broken.html` for comparison.

---

## Test Results

| Test | Requirement                           | Result |
| ---- | ------------------------------------- | ------ |
| 1    | Image uses `src` instead of `href`    | Passed |
| 2    | Image uses `alt` instead of `att`     | Passed |
| 3    | Image has no closing `</img>` tag     | Passed |
| 4    | Cat link uses `href` instead of `src` | Passed |
| 5    | Dog link uses `href` instead of `src` | Passed |

**Result:** 5 / 5 user-story requirements satisfied.

---

## Key Concepts Learned

- The `src` attribute specifies the source of an image.
- The `alt` attribute provides alternative text for images.
- The `href` attribute specifies the destination of a hyperlink.
- The `img` element is a void element.
- HTML attributes must be appropriate for the elements where they are used.
- Debugging involves identifying incorrect markup and replacing it with valid HTML.

---

## Resources

- [freeCodeCamp - Debug a Pet Adoption Page](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-debug-pet-adoption-page/lab-debug-pet-adoption-page)
- [MDN - img Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img)
- [MDN - a Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a)
- [MDN - HTML Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes)

---

_Personal learning notes and debugging solution based on the freeCodeCamp Basic HTML curriculum._
