# Frontend Mentor - Password generator app solution

This is my solution to the [Password generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/password-generator-app-Mr8CLycqjh).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Generate a password based on selected character options
- Copy the generated password to the clipboard
- See a strength rating for the current password configuration
- View an optimized layout across mobile and desktop screen sizes
- See hover and focus states for all interactive elements

### Screenshot

![Password generator app screenshot](./screenshot.png)

### Links

- Solution URL: [GitHub repository](https://github.com/meligavincent/password-generator-app)
- Live Site URL: [GitHub Pages](https://meligavincent.github.io/password-generator-app/)

## My process

### Built with

- Semantic HTML5 markup
- Vanilla JavaScript
- CSS custom properties
- Flexbox and CSS Grid
- Mobile-first responsive workflow
- Local JetBrains Mono font assets
- GitHub Pages static hosting

### What I learned

This project was a good exercise in keeping a small interactive UI maintainable without reaching for a framework.

The password generator uses `crypto.getRandomValues()` instead of `Math.random()`, so password character selection and shuffling are based on a browser cryptography API:

```js
function getSecureRandomIndex(max) {
  if (max <= 0) return 0;

  const randomValues = new Uint32Array(1);
  const maxValidValue = Math.floor(0xffffffff / max) * max;

  let randomValue;

  do {
    crypto.getRandomValues(randomValues);
    randomValue = randomValues[0];
  } while (randomValue >= maxValidValue);

  return randomValue % max;
}
```

I also used a CSS custom property to keep the range input track in sync with the selected password length:

```js
const progress = ((value - min) / (max - min)) * 100;
lengthInput.style.setProperty("--range-progress", `${progress}%`);
```

### Continued development

For future JavaScript UI projects, I want to keep improving:

- Keyboard and screen reader testing for custom form controls
- Small state-management patterns in vanilla JavaScript
- More robust browser testing for clipboard permissions and fallback behavior

### Useful resources

- [MDN - Crypto.getRandomValues()](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues) - Helped confirm the browser API used for random password generation.
- [MDN - Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API) - Useful reference for copy-to-clipboard behavior and permission constraints.
- [Frontend Mentor](https://www.frontendmentor.io) - Challenge brief, assets, and design guidance.

## Author

- GitHub - [@meligavincent](https://github.com/meligavincent)
- Frontend Mentor - [@meligavincent](https://www.frontendmentor.io/profile/meligavincent)
