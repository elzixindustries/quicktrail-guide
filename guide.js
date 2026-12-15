"use strict";

// Without scripting, all pairs are visible and each link opens its image.
const categories = document.querySelector(".categories");
const groups = [...categories.querySelectorAll("button")];
function showGroup(selected) {
  for (const button of groups) {
    document.getElementById(button.getAttribute("aria-controls")).hidden = button !== selected;
    button.setAttribute("aria-pressed", String(button === selected));
  }
}
for (const button of groups) button.addEventListener("click", () => showGroup(button));
showGroup(groups[0]);
categories.hidden = false;

const viewer = document.getElementById("viewer");
if (typeof viewer.showModal === "function") {
  const photos = [...document.querySelectorAll(".gallery figure a")];
  const image = viewer.querySelector("img");
  const title = document.getElementById("photo-title");
  let current = 0;
  function display(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.src = photo.href;
    image.alt = photo.querySelector("img").alt;
    viewer.querySelector("a").href = photo.href;
    title.textContent = photo.closest("figure").querySelector("h3").textContent +
      " · " + (current + 1) + " of " + photos.length;
  }
  photos.forEach((photo, index) => photo.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    display(index);
    viewer.showModal();
  }));
  viewer.querySelector(".viewer-head button").addEventListener("click", () => viewer.close());
  viewer.querySelector(".viewer-bar button:first-child").addEventListener("click", () => display(current - 1));
  viewer.querySelector(".viewer-bar button:last-child").addEventListener("click", () => display(current + 1));
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") display(current - 1);
    if (event.key === "ArrowRight") display(current + 1);
  });
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
}

// Keep all instructions readable without JavaScript. Copy only on a click.
const notice = document.getElementById("notice");
let dismiss;
function announce(text) {
  clearTimeout(dismiss);
  notice.textContent = text;
  dismiss = setTimeout(() => { notice.textContent = ""; }, 2600);
}

const commands = [...document.querySelectorAll(".commands > div")];
const search = document.getElementById("search");
const empty = document.getElementById("empty");

function filterCommands() {
  const query = search.value.trim().toLowerCase();
  let found = 0;
  for (const row of commands) {
    row.hidden = !row.textContent.toLowerCase().includes(query);
    if (!row.hidden) found++;
  }
  empty.hidden = found > 0;
  if (query) announce(found === 1 ? "1 matching command" : found + " matching commands");
}
search.addEventListener("input", filterCommands);
search.parentElement.hidden = false;
filterCommands();

for (const row of [document.querySelector(".path"), ...commands]) {
  const code = row.querySelector("code");
  const button = document.createElement("button");
  button.className = "copy";
  button.type = "button";
  button.title = row.classList.contains("path") ? "Copy file path" : "Copy " + code.textContent;
  button.setAttribute("aria-label", button.title);
  button.innerHTML = '<svg aria-hidden="true"><use href="#copy"/></svg>';
  const icon = button.querySelector("use");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      icon.setAttribute("href", "#tick");
      button.classList.add("copied");
      announce("Copied to clipboard");
      setTimeout(() => {
        icon.setAttribute("href", "#copy");
        button.classList.remove("copied");
      }, 2000);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      announce("Text selected. Use your device’s Copy command.");
    }
  });
  row.append(button);
}

const links = [...document.querySelectorAll("aside a")];
const sections = links.map(link => document.querySelector(link.hash));
function highlightSection() {
  let active = 0;
  for (const [i, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= 105) active = i;
  }
  if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) {
    // The final sections can share a screen. Keep the requested one highlighted.
    const target = sections.findIndex(section => section.matches(":target") && section.getBoundingClientRect().top >= 0);
    active = target < 0 ? sections.length - 1 : target;
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlightSection, {passive: true});
window.addEventListener("hashchange", highlightSection);
window.addEventListener("resize", highlightSection);
document.addEventListener("toggle", highlightSection, true);
search.addEventListener("input", highlightSection);
highlightSection();
