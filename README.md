<div align="center">

# >_ Dev Toolbox

**Four everyday developer tools in one page, wrapped in a retro terminal look.**

Plain HTML, CSS and JavaScript. No frameworks, no build step, no dependencies.

![HTML5](https://img.shields.io/badge/HTML5-e4b03c?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-b988a1?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-27272f?style=flat-square&logo=javascript&logoColor=f2c14e)
![Dependencies](https://img.shields.io/badge/dependencies-0-3dff7a?style=flat-square)

**[Live demo](https://ranimehamdicawfee.github.io/dev-toolbox/)**

<br>
<img src="screenshots/hero.png" alt="Dev Toolbox showing the JSON formatter" width="780">

</div>

<br>

## Tools

| Tool | What it does |
| --- | --- |
| **JSON** | Format with 2-space indentation, minify to one line, or validate. Invalid JSON shows the parser's exact error message. |
| **Base64** | Encode and decode text. Unicode-safe, so accents and emoji survive a round trip. |
| **Color** | Pick a color and get its HEX, RGB and HSL values, each with a Copy button. Includes a screen eyedropper. |
| **Regex** | Test a pattern with flags against a string. Check for a match, extract every match, or replace them. |

It also has a light/dark theme toggle that remembers your choice, and a responsive layout that works on phones.

## Screenshots

### JSON

<img src="screenshots/json.png" alt="JSON tool showing an error message" width="720">

### Base64

<img src="screenshots/base64.png" alt="Base64 tool encoding text" width="720">

### Color

<img src="screenshots/color.png" alt="Color tool showing HEX, RGB and HSL values" width="720">

### Regex

<img src="screenshots/regex.png" alt="Regex tool with pattern, flags and test string" width="720">

### Light theme

<img src="screenshots/light.png" alt="Dev Toolbox in light mode" width="720">

## How it works

- **Tabs:** one click listener on the nav reads each button's `data-target` and shows the matching section.
- **Base64:** text is converted to bytes with `TextEncoder` before `btoa`, and back with `TextDecoder`, so non-Latin characters survive.
- **Color:** HEX is parsed into RGB, then converted to HSL with plain maths. No libraries.
- **Eyedropper and copy:** built on the browser's `EyeDropper` and Clipboard APIs.
- **Theming:** every color is a CSS custom property, switched by a `data-theme` attribute on `<html>`. The chosen theme is saved in `localStorage`.
- **Errors:** invalid JSON, Base64 and regex patterns are caught and shown in the output panel instead of failing silently.

## Run it locally

No install needed.

```bash
git clone https://github.com/ranimeHamdiCawfee/dev-toolbox.git
cd dev-toolbox
```

Then open `index.html` in your browser. Fonts load from Google Fonts, so you need an internet connection the first time.

## Project structure

```
dev-toolbox/
├── index.html      # structure: tabs and one section per tool
├── style.css       # theme variables, layout and terminal styling
├── script.js       # tab switching and the logic for each tool
├── screenshots/    # images used in this README
└── README.md
```

## Browser support

Works in all modern browsers. The **Pick from screen** eyedropper needs a Chromium-based browser (Chrome, Edge, Opera, Brave). In other browsers the button disables itself automatically.
