// Pharma Scope script.js 
"use strict";
console.log("The Pharma Scope is starting...");

let currentSource = "medscape";

const sections = document.querySelectorAll(".panel");
const navButtons = document.querySelectorAll(".nav-btn");
const goButtons = document.querySelectorAll("[data-go");
const sourceButtons = document.querySelectorAll(".source-btn");

function showSection(id) {
  sections.forEach(section => {
    section.classList.toggle("hidden", section.id !== id);
  });
  navButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.go === id);
  });
}

goButtons.forEach(btn => {
  btn.addEventListener("click", () => showSection(btn.dataset.go));
});

sourceButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentSource = btn.dataset.source;
    sourceButtons.forEach(b => b.classList.toggle("active", b === btn));
    console.log("Source chosen: ", currentSource);
  });
});