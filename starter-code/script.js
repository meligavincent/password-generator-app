"use strict";

const characters = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?/`~",
};

const strengthLabels = {
  0: "",
  1: "TOO WEAK!",
  2: "WEAK",
  3: "MEDIUM",
  4: "STRONG",
};

const form = document.querySelector("#generatorForm");
const passwordResult = document.querySelector("#passwordResult");
const copyButton = document.querySelector("#copyButton");
const copyFeedback = document.querySelector("#copyFeedback");
const statusMessage = document.querySelector("#statusMessage");

const lengthInput = document.querySelector("#lengthInput");
const lengthOutput = document.querySelector("#lengthOutput");
const strengthMeter = document.querySelector("#strengthMeter");
const strengthText = document.querySelector("#strengthText");

const optionInputs = {
  uppercase: document.querySelector("#uppercaseInput"),
  lowercase: document.querySelector("#lowercaseInput"),
  numbers: document.querySelector("#numbersInput"),
  symbols: document.querySelector("#symbolsInput"),
};

let currentPassword = "";

function getSelectedOptions() {
  return Object.entries(optionInputs)
    .filter(([, input]) => input.checked)
    .map(([key]) => key);
}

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

function getRandomCharacter(source) {
  return source[getSecureRandomIndex(source.length)];
}

function shuffleSecurely(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = getSecureRandomIndex(index + 1);
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function generatePassword(length, selectedOptions) {
  if (length <= 0 || selectedOptions.length === 0) return "";

  const requiredCharacters = selectedOptions.map((option) => {
    return getRandomCharacter(characters[option]);
  });

  const availableCharacters = selectedOptions
    .map((option) => characters[option])
    .join("");

  const remainingLength = Math.max(length - requiredCharacters.length, 0);
  const passwordCharacters = requiredCharacters.slice(0, length);

  for (let index = 0; index < remainingLength; index += 1) {
    passwordCharacters.push(getRandomCharacter(availableCharacters));
  }

  return shuffleSecurely(passwordCharacters).join("");
}

function calculateStrength(length, selectedCount) {
  if (length === 0 || selectedCount === 0) {
    return 0;
  }

  const lengthScore =
    length >= 16 ? 4 :
    length >= 12 ? 3 :
    length >= 8 ? 2 :
    length >= 5 ? 1 :
    0;

  const score = lengthScore + selectedCount;

  if (score <= 2) return 1;
  if (score <= 4) return 2;
  if (score <= 6) return 3;

  return 4;
}

function updateStrength() {
  const length = Number(lengthInput.value);
  const selectedOptions = getSelectedOptions();
  const strengthLevel = calculateStrength(length, selectedOptions.length);

  strengthMeter.dataset.level = String(strengthLevel);
  strengthText.textContent = strengthLabels[strengthLevel];
}

function updateRange() {
  const min = Number(lengthInput.min);
  const max = Number(lengthInput.max);
  const value = Number(lengthInput.value);

  const progress = ((value - min) / (max - min)) * 100;

  lengthOutput.value = value;
  lengthOutput.textContent = String(value);
  lengthInput.style.setProperty("--range-progress", `${progress}%`);
}

function setPassword(value) {
  currentPassword = value;
  passwordResult.textContent = value || "P4$5W0rD!";
  passwordResult.classList.toggle("is-placeholder", !value);
}

function setStatus(message) {
  statusMessage.textContent = message;
}

function resetCopyFeedback() {
  copyFeedback.textContent = "";
}

function handleGenerate(event) {
  event.preventDefault();

  resetCopyFeedback();

  const length = Number(lengthInput.value);
  const selectedOptions = getSelectedOptions();

  if (length === 0) {
    setPassword("");
    setStatus("Choose a character length greater than zero.");
    return;
  }

  if (selectedOptions.length === 0) {
    setPassword("");
    setStatus("Select at least one character type.");
    return;
  }

  const password = generatePassword(length, selectedOptions);

  setPassword(password);
  setStatus("Password generated.");
}

async function handleCopy() {
  resetCopyFeedback();

  if (!currentPassword) {
    setStatus("Generate a password before copying.");
    return;
  }

  try {
    await navigator.clipboard.writeText(currentPassword);
    copyFeedback.textContent = "Copied";
    setStatus("Password copied to clipboard.");
  } catch {
    setStatus("Copy failed. Select the password and copy it manually.");
  }
}

function handleControlsChange() {
  updateRange();
  updateStrength();
  resetCopyFeedback();
}

lengthInput.addEventListener("input", handleControlsChange);

Object.values(optionInputs).forEach((input) => {
  input.addEventListener("change", handleControlsChange);
});

form.addEventListener("submit", handleGenerate);
copyButton.addEventListener("click", handleCopy);

updateRange();
updateStrength();
setPassword("");