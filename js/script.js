"use strict";
const element = (id) => document.getElementById(id);
const banner = element("banner");
const response = element("response");
const reset = element("reset-button");
const choices = element("choices");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
let remainingNotes = [];
let lastNote;

function nextNote() {
  if (remainingNotes.length === 0) {
    remainingNotes = [...apologyNotes];
    for (let i = remainingNotes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remainingNotes[i], remainingNotes[j]] = [
        remainingNotes[j],
        remainingNotes[i],
      ];
    }
    // Avoid an immediate repeat where two shuffled cycles meet.
    const end = remainingNotes.length - 1;
    if (remainingNotes.length > 1 && remainingNotes[end] === lastNote) {
      [remainingNotes[0], remainingNotes[end]] = [
        remainingNotes[end],
        remainingNotes[0],
      ];
    }
  }
  lastNote = remainingNotes.pop();
  return lastNote;
}

let currentImage = "sad-face";
let currentAlt = banner.alt;
function setImage(name, alt) {
  currentImage = name;
  currentAlt = alt;
  const source = motion.matches ? "images/heart.svg" : `images/${name}.gif`;
  if (banner.getAttribute("src") !== source) banner.src = source;
  banner.alt = motion.matches ? "A heart, sent with love" : alt;
}
element("yes-button").addEventListener("click", () => {
  setImage("yes", "A character offering a heartfelt apology");
  response.textContent = nextNote();
  reset.hidden = false;
});
element("no-button").addEventListener("click", () => {
  setImage("no", "A happy character celebrating with love");
  element("little-note").textContent = "Okay na tayo?";
  element("question-heading").textContent = "Yehey, mahal!";
  element("description").textContent =
    "Salamat sa pag-unawa. I love you, always.";
  response.textContent = "A little more lambing, a little more listening. ♡";
  choices.hidden = true;
  reset.hidden = false;
  reset.focus();
});
reset.addEventListener("click", () => {
  setImage("sad-face", "A sad character asking for a little understanding");
  element("little-note").textContent = "May tanong lang ako…";
  element("question-heading").textContent = "Galit ka ba?";
  element("description").textContent =
    "Okay lang maging honest. Nandito lang ako, ready makinig.";
  response.textContent = "";
  choices.hidden = false;
  reset.hidden = true;
  element("yes-button").focus();
});
motion.addEventListener("change", () => setImage(currentImage, currentAlt));
setImage(currentImage, currentAlt);
element("interaction").hidden = false;

element("fallback").hidden = true;
