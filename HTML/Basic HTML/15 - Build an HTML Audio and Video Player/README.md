# Build an HTML Audio and Video Player

**Source:** [freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lab-html-audio-and-video-player)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 15 of 23  
**Type:** Lab

## Overview

This lab combines HTML audio and video elements to create a simple media player page.

The project demonstrates how to embed video and audio files into an HTML document and provide users with built-in playback controls.

## Concepts Covered

### 1. HTML Video Element

The `<video>` element embeds video content into a webpage.

```html
<video controls width="640">
  <source src="video.mp4" type="video/mp4" />
</video>
```

Important attributes:

- `controls`: Displays the browser's built-in video controls.
- `width`: Sets the width of the video player.
- `loop`: Replays the video automatically after it finishes.
- `muted`: Starts the video without sound.
- `poster`: Specifies an image displayed before the video starts.

### 2. HTML Source Element

The `<source>` element specifies a media resource for a video or audio element.

```html
<source src="video.mp4" type="video/mp4" />
```

- `src`: Specifies the media file URL.
- `type`: Identifies the media type and format.

Using `<source>` allows browsers to select a supported media resource.

### 3. HTML Audio Element

The `<audio>` element embeds sound content into a webpage.

```html
<audio src="audio.mp3" controls loop></audio>
```

Important attributes:

- `src`: Specifies the audio file location.
- `controls`: Displays built-in audio playback controls.
- `loop`: Repeats the audio automatically after it finishes.
- `muted`: Starts the audio without sound.
- `autoplay`: Requests automatic playback, subject to browser policies.

## Project Features

- A main heading describing the media player.
- A video section featuring an educational video about the JavaScript `map()` method.
- A video player with playback controls and a width of 640 pixels.
- An audio section featuring the song "Sailing Away".
- An audio player with playback controls and looping enabled.

## Project Structure

```text
15 - Build an HTML Audio and Video Player/
├── README.md
└── index.html
```

## Key Takeaways

- The `<video>` element embeds video content.
- The `<audio>` element embeds audio content.
- The `<source>` element specifies media resources.
- The `controls` attribute provides built-in playback controls.
- The `loop` attribute automatically repeats media.
- Media elements can be configured using HTML attributes without JavaScript.

## Resources

- [HTML Video Element - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video)
- [HTML Audio Element - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio)
- [HTML Source Element - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source)
- [freeCodeCamp - Build an HTML Audio and Video Player](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lab-html-audio-and-video-player)
