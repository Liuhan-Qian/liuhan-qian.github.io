"use strict";
const nav = document.querySelector("#navigation");
const toggle = document.querySelector(".menu-toggle");
function menu(open) {
  nav.classList.toggle("expanded", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  const svg = toggle.querySelector("svg");
  svg.innerHTML = open ? '<path d="M6 6L18 18M18 6L6 18"/>' : '<path d="M3 6H21M3 12H21M3 18H21"/>';
}
toggle.addEventListener("click", () => menu(!nav.classList.contains("expanded")));
document.addEventListener("keydown", event => {if (event.key === "Escape") menu(false)});
document.addEventListener("click", event => {if (!event.target.closest(".bar")) menu(false)});

for (const button of document.querySelectorAll(".tools button[aria-controls]")) {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    for (const other of button.closest(".tools").querySelectorAll("button[aria-controls]")) {
      const expanded = other === button && open;
      other.setAttribute("aria-expanded", String(expanded));
      document.getElementById(other.getAttribute("aria-controls")).hidden = !expanded;
    }
  });
}

for (const button of document.querySelectorAll(".copy")) {
  button.addEventListener("click", async () => {
    const source = button.closest(".citation")?.querySelector("pre") || document.querySelector('a[href^="mailto:"]');
    const result = button.querySelector('[role="status"]');
    try { await navigator.clipboard.writeText(source.textContent); result.textContent = "Copied"; }
    catch {
      const range = document.createRange(); range.selectNodeContents(source);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      result.textContent = "Selected for copying";
    }
    result.className = "hint";
    setTimeout(() => { result.className = "sr"; result.textContent = ""; }, 2000);
  });
}

// A JPG named photo.jpg in the repository root takes precedence over the watercolor.
const portrait = document.querySelector("#portrait");
if (portrait) {
  const image = portrait.querySelector("img");
  if (image.classList.contains("portrait-photo")) {
    const fallback = () => {
      image.onerror = null;
      image.className = "bay";
      portrait.classList.remove("with-photo");
      image.alt = "Clear Water Bay, Hong Kong";
      image.src = "clear-water-bay.webp";
    };
    image.onerror = fallback;
    if (image.complete && !image.naturalWidth) fallback();
  } else {
    const photo = new Image();
    photo.onload = () => {
      photo.alt = "Liuhan Qian";
      photo.className = "portrait-photo";
      portrait.classList.add("with-photo");
      portrait.replaceChildren(photo);
    };
    photo.src = "photo.jpg";
  }
}

const list = document.getElementById("posts");
if (list && location.protocol !== "file:") {
  fetch("posts.json").then(r => {
    if (!r.ok) throw new Error();
    return r.json();
  }).then(posts => {
    if (!posts.length) return;
    const entries = posts.map(post => {
      const row = document.createElement("article"); row.className = "blog-entry";
      const time = document.createElement("time"); time.textContent = post.date;
      const content = document.createElement("div");
      const heading = document.createElement("h3");
      const link = document.createElement("a");
      const url = new URL(post.url,location.href);
      if (url.origin !== location.origin) throw new Error("Unexpected post origin");
      link.href = url.href; link.textContent = post.title;
      const excerpt = document.createElement("p"); excerpt.textContent = post.excerpt;
      heading.append(link); content.append(heading,excerpt); row.append(time,content);return row;
    });
    list.replaceChildren(...entries);
  }).catch(()=>{list.textContent = "Posts couldn’t be loaded. Please refresh the page."});
}
