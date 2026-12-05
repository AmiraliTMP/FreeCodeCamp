# Working with Audio and Video Elements

**Source:** [freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-working-with-audio-and-video-elements)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 12 of 23  
**Type:** Theory  
**Topic:** HTML Audio and Video Elements

---

## Overview

HTML provides the `<audio>` and `<video>` elements to embed multimedia content directly into webpages.

These elements allow visitors to listen to audio and watch videos without requiring external browser plugins.

The `<audio>` element is commonly used for music, podcasts, and other sound recordings, while `<video>` is used for displaying video content.

## 1. The Audio Element

The `<audio>` element embeds sound content into an HTML document.

It supports common audio formats such as:

- MP3
- WAV
- OGG

### Using the `src` Attribute

The `src` attribute specifies the location of the audio file.

```html
<audio src="audio.mp3"></audio>
```

By default, the audio element does not display playback controls.

### Using the `controls` Attribute

The `controls` attribute displays the browser's built-in audio player interface.

```html
<audio src="audio.mp3" controls></audio>
```

Users can interact with the player to start, pause, and manage playback.

The appearance of the controls can vary between browsers.

### Using the `loop` Attribute

The `loop` attribute makes the audio restart automatically when playback reaches the end.

```html
<audio src="audio.mp3" controls loop></audio>
```

### Using the `muted` Attribute

The `muted` attribute makes the audio start in a muted state.

```html
<audio src="audio.mp3" controls muted></audio>
```

### Supporting Multiple Audio Formats

Different browsers may support different audio formats.

The `<source>` element allows you to provide multiple versions of the same audio file. The browser selects the first source it can play.

```html
<audio controls>
  <source src="audio.ogg" type="audio/ogg" />
  <source src="audio.wav" type="audio/wav" />
  <source src="audio.mp3" type="audio/mpeg" />

  Your browser does not support the audio element.
</audio>
```

The `type` attribute identifies the media format and helps the browser determine whether it can play the file.

## 2. The Video Element

The `<video>` element embeds video content into an HTML document.

Common video formats include:

- MP4
- WebM
- OGG

The video element supports several attributes also available on the audio element.

### Using the `src` Attribute

The `src` attribute specifies the location of the video file.

```html
<video src="video.mp4" controls></video>
```

### Using Playback Attributes

The following example combines several attributes:

```html
<video src="video.mp4" controls loop muted width="400"></video>
```

- `controls`: Displays playback controls.
- `loop`: Restarts the video when it finishes.
- `muted`: Starts the video without sound.
- `width`: Sets the displayed width of the video in pixels.

### Using the `autoplay` Attribute

The `autoplay` attribute requests that the browser start playing the video automatically.

```html
<video src="video.mp4" autoplay muted controls></video>
```

Browsers commonly restrict autoplay with sound. Muted autoplay is generally more likely to be allowed.

## 3. The Poster Attribute

The `poster` attribute is specific to the `<video>` element.

It specifies an image that appears as a preview while the video is downloading or before playback begins.

```html
<video src="video.mp4" controls poster="video-preview.jpg" width="400"></video>
```

The poster image provides a visual preview of the video.

Unlike `src`, which points to the video file, `poster` points to an image.

The `poster` attribute is not supported by the `<audio>` element.

## 4. Supporting Multiple Video Formats

Just like the audio element, the video element can contain multiple `<source>` elements.

```html
<video controls width="400">
  <source src="video.mp4" type="video/mp4" />
  <source src="video.webm" type="video/webm" />

  Your browser does not support the video element.
</video>
```

The browser checks the available sources and selects a format it can play.

Providing multiple formats can improve browser compatibility.

## 5. Understanding the Source Element

The `<source>` element defines alternative media resources for `<audio>` and `<video>` elements.

Its commonly used attributes include:

| Attribute | Purpose                           |
| --------- | --------------------------------- |
| `src`     | Specifies the media file location |
| `type`    | Specifies the media format        |

The `<source>` element is a void element, meaning it does not require a closing tag.

## 6. Important Attributes Reference

| Attribute  | Audio | Video | Purpose                        |
| ---------- | ----- | ----- | ------------------------------ |
| `src`      | Yes   | Yes   | Specifies the media file       |
| `controls` | Yes   | Yes   | Displays playback controls     |
| `loop`     | Yes   | Yes   | Repeats playback               |
| `muted`    | Yes   | Yes   | Starts playback without sound  |
| `autoplay` | Yes   | Yes   | Requests automatic playback    |
| `width`    | No    | Yes   | Sets the displayed video width |
| `poster`   | No    | Yes   | Displays a video preview image |

## Quiz Answers

**1. What attribute allows the audio to start in a muted state?**

Answer: `muted`

**2. Which attribute lets you see the play and pause buttons?**

Answer: `controls`

**3. What is the purpose of the poster attribute in the video element?**

Answer: To display an image while the video is downloading.

## Key Takeaways

- Use `<audio>` to embed audio content.
- Use `<video>` to embed video content.
- Use `src` to specify a media file.
- Use `controls` to display playback controls.
- Use `loop` to repeat media playback.
- Use `muted` to start media without sound.
- Use `autoplay` to request automatic playback.
- Use `<source>` to provide alternative media formats.
- Use `poster` to display a preview image for a video.
- Use the `type` attribute to identify a media format.

## Resources

- [freeCodeCamp — Working with Audio and Video Elements](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lecture-working-with-audio-and-video-elements)
- [MDN — The Audio Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio)
- [MDN — The Video Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video)
- [MDN — The Source Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source)

---

**Status:** Theory notes and practical examples prepared.
