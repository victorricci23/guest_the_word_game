# Guess The Word Game | devChallenges

<div align="center">
  Solution for the <a href="https://devchallenges.io/challenge/guess-the-word" target="_blank">Guess The Word Game</a> challenge from <a href="https://devchallenges.io" target="_blank">devChallenges.io</a>.
</div>

<div align="center">
  <h3>
    <a href="https://victorricci23.github.io/guest_the_word_game/">Demo</a>
    <span> | </span>
    <a href="https://github.com/victorricci23/guest_the_word_game">Solution</a>
    <span> | </span>
    <a href="https://devchallenges.io/challenge/guess-the-word">Challenge</a>
  </h3>
</div>

## Table of Contents

- [Overview](#overview)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
- [Built with](#built-with)
- [Features](#features)
- [Acknowledgements](#acknowledgements)
- [Author](#author)

## Overview

![screenshot](design/project-view.png)

Guess The Word Game is a word-guessing game in which the player must discover a word from its scrambled version.

The game displays one scrambled word at a time and creates an input field for each letter. The player enters a letter and presses **Enter** to check it. When the letter is correct, the current input is disabled and the next one becomes available. Incorrect guesses are added to the mistakes list and increase the number of attempts used.

The game includes two controls: **Random**, which selects another word from the available word list, and **Reset**, which resets the attempts, mistakes, and guessed-word list.

This project was a good opportunity to practice JavaScript fundamentals by building the game interactions with Vanilla JavaScript, without relying on a framework.

### What I learned

During this project, I practiced DOM manipulation, event handling, array methods, randomization, and responsive CSS.

- **Selecting elements from the DOM:** Using `querySelector()` and `querySelectorAll()` to access elements that need to be updated or receive events.

  ```javascript
  const randomBtn = document.querySelector(".btn-random");
  const tryingDots = document.querySelectorAll(".dot");
  ```

- **Creating elements dynamically:** Using `document.createElement()` to generate one input for each letter in the selected word.

  ```javascript
  const input = document.createElement("input");

  input.type = "text";
  input.maxLength = "1";
  input.classList.add("box");

  letterBoxes.appendChild(input);
  ```

- **Event delegation:** Listening for keyboard events on the parent element, which allows the handler to work with input fields created dynamically.

  ```javascript
  letterBoxes.addEventListener("keyup", (event) => {
      const item = event.target;

      if (!item.matches("input") || item.disabled) return;
  });
  ```

- **Working with arrays:** Using methods such as `split()`, `filter()`, `push()`, and `join()` to update the list of incorrect guesses.

  ```javascript
  let tempList = mistakeSpan.textContent.split(",");

  tempList = tempList.filter(item => item !== "");
  tempList.push(currentLetter);

  mistakeSpan.textContent = tempList.join(",");
  ```

- **Filtering items:** Using `filter()` to remove a correctly guessed word from the list of available words.

  ```javascript
  wordListCopy = wordListCopy.filter(key => key !== currentWord);
  ```

- **Randomization and array shuffling:** Using `Math.random()` to select a word and the Fisher-Yates algorithm to shuffle its letters.

  ```javascript
  const randomIndex = Math.floor(Math.random() * (i + 1));

  [letters[i], letters[randomIndex]] =
      [letters[randomIndex], letters[i]];
  ```

- **Conditional statements:** Applying `if`, `else if`, and `else` to check the player's letter, update attempts, and control the game flow.

- **Input focus and state:** Using `focus()`, `disabled`, and `placeholder` to control which input the player can fill in.

  ```javascript
  if (nextItem) {
      nextItem.disabled = false;
      nextItem.placeholder = "_";
      nextItem.focus();
  }
  ```

- **CSS Flexbox:** Using Flexbox to align the game content, arrange the letter inputs, and position the controls.

- **Responsive CSS values:** Using `clamp()`, `flex-wrap`, `min-width`, and `max-width` to make elements adapt to different viewport sizes.

- **CSS gradients and pseudo-elements:** Creating a gradient background and gradient text, as well as using `body::before` to add decorative background text without interfering with pointer interaction.

### Useful resources

- [addEventListener()](https://www.freecodecamp.org/news/javascript-addeventlistener-example-code/) - Helped me understand how to handle user interactions and keyboard events.
- [Array](https://www.freecodecamp.org/learn/javascript-v9/) - Reference for JavaScript array methods.
- [Math.random()](https://www.freecodecamp.org/learn/javascript-v9/) - Reference for generating random numbers.

## Built with

- Semantic HTML5
- CSS3
- Vanilla JavaScript
- CSS Flexbox
- CSS gradients
- Google Fonts - Outfit

## Features

- Displays a scrambled word when the page loads.
- Randomly shuffles the letters of the selected word.
- Creates an input field for each letter of the word.
- Checks a letter when the player presses **Enter**.
- Enables the next input after a correct letter.
- Tracks incorrect guesses and displays the attempts used.
- Shows visual indicators for used attempts.
- Moves to another word after the current word is guessed correctly.
- Includes a **Random** button to select another available word.
- Includes a **Reset** button to restart the game.
- Displays a success message when all words in the list have been guessed.

This project was created as a submission to a [devChallenges](https://devchallenges.io/challenges-dashboard) challenge.

## Acknowledgements

- [devChallenges.io](https://devchallenges.io/) for providing the challenge.
- [MDN Web Docs](https://developer.mozilla.org/) for the JavaScript and CSS documentation.

## Author

- Coded by **Victor C. Ricci**
- GitHub [@victorricci23](https://github.com/victorricci23)
