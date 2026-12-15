"use strict";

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
