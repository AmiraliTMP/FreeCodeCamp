# Understanding How HTML Affects SEO

**Source:** [freeCodeCamp — Understanding How HTML Affects SEO](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-understanding-how-html-affects-seo)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 10  
**Type:** Theory  
**Status:** Completed

## Overview

Search Engine Optimization (SEO) is the practice of improving webpages so they can be discovered more easily through search engines.

HTML provides several metadata elements that help search engines and social media platforms understand and present webpage content.

This lesson focuses on two important types of metadata:

1. Meta descriptions.
2. Open Graph properties.

## 1. Meta Descriptions

### What is SEO?

SEO stands for **Search Engine Optimization**.

It involves improving a website's content, structure, and technical characteristics to help search engines discover, understand, and present its pages.

### What is a meta description?

A meta description is a short summary of a webpage's content.

It is defined using the `<meta>` element inside the document's `<head>` section.

Example:

```html
<meta
  name="description"
  content="Discover expert gardening tips, learn how to choose the right plants, and explore techniques for maintaining a beautiful garden."
/>
```

### Understanding the Attributes

- `name="description"` identifies the metadata as the page description.
- `content` contains the actual description.

### Where does the meta description appear?

The meta description is not normally displayed as visible content on the webpage.

Search engines may use it when generating a search result snippet, usually displayed beneath the page title and URL.

However, search engines can choose to generate a different snippet based on the user's search query and the page's content.

### Why are meta descriptions important?

A useful meta description can:

- Give users a quick understanding of the page.
- Make search results more informative.
- Encourage users to visit the webpage.
- Potentially improve organic click-through rates.

**Important SEO consideration:** Meta descriptions are not a direct Google search ranking factor. Their primary value is helping users understand a search result and potentially encouraging clicks.

### Best Practices

- Write a clear and relevant description.
- Accurately summarize the webpage.
- Avoid misleading information.
- Make each important page's description unique.
- Keep descriptions concise and useful.

## 2. Open Graph Tags

### What is the Open Graph Protocol?

The Open Graph Protocol provides metadata that helps control how webpage content appears when shared on social media platforms and other services.

It allows developers to define information such as the page title, description, image, and URL.

These properties are defined using `<meta>` elements inside the HTML `<head>`.

### Important Open Graph Properties

**1. `og:title`**

Defines the title displayed when a webpage is shared.

```html
<meta property="og:title" content="Welcome to My Website" />
```

**2. `og:type`**

Specifies the type of content being shared.

```html
<meta property="og:type" content="website" />
```

Common values include:

- `website`
- `article`
- `video.movie`
- `music.song`

**3. `og:image`**

Specifies the image that should represent the webpage when shared.

```html
<meta
  property="og:image"
  content="https://example.com/images/website-preview.jpg"
/>
```

The image should be high quality and have dimensions suitable for the platforms where the content will be shared.

A commonly recommended landscape size is 1200 × 630 pixels.

**4. `og:url`**

Specifies the canonical URL of the webpage.

```html
<meta property="og:url" content="https://example.com/" />
```

### Additional Open Graph Properties

Other useful properties include:

- `og:description` — describes the shared webpage.
- `og:locale` — specifies the content's locale.
- `og:audio` — provides an audio resource.
- `og:video` — provides a video resource.

### How Do Open Graph Tags Affect SEO?

Open Graph tags primarily influence how content is presented when shared, rather than directly controlling search engine rankings.

Well-designed social previews can:

- Make shared links more attractive.
- Help users understand the content before clicking.
- Improve engagement with shared links.
- Potentially increase referral traffic.

Open Graph metadata should therefore be considered part of a broader website presentation and sharing strategy, rather than a direct SEO ranking technique.

## 3. Meta Description vs. Open Graph

| Feature              | Meta Description                | Open Graph                            |
| -------------------- | ------------------------------- | ------------------------------------- |
| Main purpose         | Summarizes webpage content      | Controls social sharing previews      |
| HTML attribute       | `name`                          | `property`                            |
| Description property | `name="description"`            | `property="og:description"`           |
| Title property       | HTML `<title>` element          | `property="og:title"`                 |
| Image property       | Not its primary purpose         | `property="og:image"`                 |
| Main audience        | Search engines and search users | Social platforms and sharing services |

## 4. Quiz Answers

### Topic 1 — Meta Descriptions

**1. Which element is used to set the description for a webpage?**

Answer: `meta`.

**2. What does SEO stand for?**

Answer: Search Engine Optimization.

**3. Where does the page's description typically show up?**

Answer: In the search engine results page.

### Topic 2 — Open Graph Tags

**1. What are Open Graph properties used for?**

Answer: To set how your website's content will be seen on different social media platforms.

**2. What does `property="og:title"` do in the meta element?**

Answer: It specifies the title of your webpage content when it is shared on social media platforms.

**3. What does `property="og:type"` do in the meta element?**

Answer: It specifies the type of content used for your webpage when it is shared on social media platforms.

## 5. Key Takeaways

After completing this lesson, you should understand:

- What SEO means and why it matters.
- How to define a webpage description using a meta element.
- The purpose of the `name` and `content` attributes.
- Where meta descriptions may appear in search results.
- Why clear and relevant descriptions are useful.
- What the Open Graph Protocol is.
- How to configure `og:title`, `og:type`, `og:image`, and `og:url`.
- The difference between search metadata and social sharing metadata.
- Why Open Graph tags do not directly determine search engine rankings.

## Project Structure

```text
10 - Understanding How HTML Affects SEO/
├── README.md
└── examples.html
```

## Resources

- [freeCodeCamp — Understanding How HTML Affects SEO](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-understanding-how-html-affects-seo)
- [MDN — Meta Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta)
- [Google Search Central — Control Your Snippets](https://developers.google.com/search/docs/appearance/snippet)
- [Google Search Central — SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Open Graph Protocol](https://ogp.me/)
