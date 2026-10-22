"use strict";
const element = (id) => document.getElementById(id);
const banner = element("banner");
const response = element("response");
const reset = element("reset-button");
const choices = element("choices");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const replies = [
  "Sorry, mahal. Salamat sa pagiging honest. Makikinig ako.",
  "Take your time. Hindi mo kailangang maging okay agad.",
  "Mahalaga sa akin ang nararamdaman mo. Nandito lang ako.",
];
let replyIndex = 0;
let currentImage = "sad-face";
let currentAlt = banner.alt;
function setImage(name, alt) {
  currentImage = name;
  currentAlt = alt;
  banner.src = motion.matches ? "images/heart.svg" : `images/${name}.gif`;
  banner.alt = motion.matches ? "A heart, sent with love" : alt;
}
element("yes-button").addEventListener("click", () => {
  setImage("yes", "A character offering a heartfelt apology");
  response.textContent = replies[replyIndex];
  replyIndex = (replyIndex + 1) % replies.length;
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
  replyIndex = 0;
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
