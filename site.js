function bilingual(element, [english, chinese]) {
  for (const [language, label] of [
    ["en", english],
    ["zh-CN", chinese],
  ]) {
    const text = document.createElement("span");
    text.lang = language;
    text.textContent = label;
    element.append(text);
  }
  return element;
}

function publication(paper, featured = false) {
  const item = document.createElement("article");
  item.className = featured ? "pub featured" : "pub";
  const showSummary = featured || !paper.selected;
  if (paper.image) {
    item.classList.add("has-image");
    const figure = document.createElement("a");
    figure.href = paper.image;
    const image = document.createElement("img");
    image.src = paper.image;
    image.alt = paper.title;
    image.loading = "lazy";
    figure.append(image);
    item.append(figure);
  }

  const details = document.createElement("div");
  const heading = document.createElement("h3");
  heading.textContent = paper.title;
  const authors = document.createElement("p");
  authors.className = "pub-authors";
  paper.authors.forEach((name, index) => {
    if (index) authors.append(", ");
    if (name === "Yanlong Peng") {
      const self = document.createElement("strong");
      self.textContent = name;
      authors.append(self);
    } else {
      authors.append(name);
    }
  });

  const venue = document.createElement("p");
  const citation = document.createElement("cite");
  citation.textContent = paper.venue;
  venue.append(citation, `, ${paper.year}`);
  if (featured)
    venue.append(
      " · ",
      bilingual(document.createElement("strong"), paper.distinction),
    );
  details.append(heading, authors, venue);

  if (showSummary && paper.summary) {
    const summary = bilingual(document.createElement("p"), paper.summary);
    summary.className = "pub-summary";
    details.append(summary);
  }

  const links = document.createElement("p");
  links.className = "pub-links";
  for (const [url, english, chinese] of [
    [paper.url, "Paper", "论文"],
    [paper.presentation, "Conference Presentation", "会议报告"],
    [paper.project, "Project Page", "项目主页"],
    [paper.video, "Video", "视频"],
  ]) {
    if (!url) continue;
    if (links.hasChildNodes()) links.append(" · ");
    const link = bilingual(document.createElement("a"), [english, chinese]);
    link.href = url;
    links.append(link);
  }
  details.append(links);
  item.append(details);
  return item;
}

const selectedWorks = publications
  .filter((paper) => paper.selected)
  .sort((a, b) => a.selected - b.selected);
document
  .getElementById("selected-list")
  .append(...selectedWorks.map((paper) => publication(paper, true)));
document
  .getElementById("paper-list")
  .append(...publications.map((paper) => publication(paper)));

function setLanguage(language) {
  document.documentElement.lang = language;
  document.querySelector("nav").ariaLabel =
    language === "en" ? "Sections" : "页面栏目";
  document.getElementById("language").ariaLabel =
    language === "en" ? "切换到中文" : "Switch to English";
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem("yp-language");
} catch {}
setLanguage(savedLanguage === "zh-CN" ? "zh-CN" : "en");
document.getElementById("language").addEventListener("click", () => {
  const language = document.documentElement.lang === "en" ? "zh-CN" : "en";
  setLanguage(language);
  try {
    localStorage.setItem("yp-language", language);
  } catch {}
  highlightSection();
});

const anchors = [...document.querySelectorAll("nav a")];
const header = document.querySelector(".top");

function highlightSection() {
  const headerHeight = header.offsetHeight;
  let active = anchors[0];
  for (const link of anchors) {
    if (
      document.querySelector(link.hash).getBoundingClientRect().top <=
      headerHeight + 58
    )
      active = link;
  }
  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2
  )
    active = anchors[anchors.length - 1];
  for (const link of anchors) {
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

new ResizeObserver(() => {
  document.documentElement.style.scrollPaddingTop = `${header.offsetHeight + 16}px`;
  highlightSection();
}).observe(header);
window.addEventListener("scroll", highlightSection, { passive: true });
highlightSection();
