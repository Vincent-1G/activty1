const activities = [
  {
    number: 1,
    title: "My First HTML Page",
    category: "foundations",
    label: "HTML FOUNDATIONS",
    description: "A first page introducing myself with a heading and the basic structure of an HTML document.",
    technologies: ["HTML"],
    path: "activty1/Activity1/activity1.html",
    preview: "Hello, I'm Vincent.",
    previewDetail: "My very first page"
  },
  {
    number: 2,
    title: "Lists & Favorites",
    category: "foundations",
    label: "HTML FOUNDATIONS",
    description: "An introduction to ordered and unordered lists, with favorite fruits and places on a bucket list.",
    technologies: ["HTML", "Lists", "CSS"],
    path: "activty1/Activity2/activity2.html",
    preview: "A list of little things",
    previewDetail: "Favorite fruits · places to go",
    art: "photo-list"
  },
  {
    number: 3,
    title: "Pictures in a Table",
    category: "foundations",
    label: "HTML FOUNDATIONS",
    description: "A picture gallery arranged in rows and columns using a basic HTML table.",
    technologies: ["HTML", "Tables", "Images"],
    path: "activty1/Activity3/activity3.html",
    preview: "Image gallery",
    previewDetail: "Rows, columns & local images",
    art: "photo-table"
  },
  {
    number: 4,
    title: "1 Tap Services",
    category: "foundations",
    label: "MULTI-PAGE WEBSITE",
    description: "A small multi-page services website with in-page navigation and separate Home, About, Services, and Contact pages.",
    technologies: ["HTML", "CSS", "iframes"],
    path: "activty1/activity4/index.html",
    preview: "1 TAP SERVICES",
    previewDetail: "Home · About · Services · Contact",
    art: "service-site"
  },
  {
    number: 5,
    title: "JavaScript Alert",
    category: "javascript",
    label: "JAVASCRIPT",
    description: "A button-driven introduction to JavaScript functions and alert dialogs.",
    technologies: ["HTML", "JavaScript", "Events"],
    path: "activty1/Activity5/activity5.html",
    preview: "alert(hello);",
    previewDetail: "Click the button to say hello"
  },
  {
    number: 6,
    title: "Prompts & Responses",
    category: "javascript",
    label: "JAVASCRIPT",
    description: "Uses a prompt to collect a name, responds to empty input, and updates page content.",
    technologies: ["HTML", "JavaScript", "DOM"],
    path: "activty1/Activity6/activity6.html",
    preview: "What's your name?",
    previewDetail: "Prompt · response · page update"
  },
  {
    number: 7,
    title: "Arithmetic Calculator",
    category: "javascript",
    label: "JAVASCRIPT",
    description: "Enter two numbers to calculate their sum, difference, product, quotient, and remainder.",
    technologies: ["HTML", "JavaScript", "Arithmetic"],
    path: "activty1/activity7/activity7.html",
    preview: "12 + 8 = 20",
    previewDetail: "Five operations from two inputs"
  },
  {
    number: 8,
    title: "Loop Lab",
    category: "javascript",
    label: "JAVASCRIPT",
    description: "Compare for, while, and do-while loops by repeating a chosen message.",
    technologies: ["HTML", "JavaScript", "Loops"],
    path: "activty1/activity8/activity8.html",
    preview: "for · while · do while",
    previewDetail: "Three ways to repeat an action"
  },
  {
    number: 9,
    title: "Random Number Generator",
    category: "javascript",
    label: "JAVASCRIPT",
    description: "Generate a random whole number from 1 to 100 and reset the display.",
    technologies: ["HTML", "JavaScript", "Math"],
    path: "activty1/activity9/activity9.html",
    preview: "Your number is 42",
    previewDetail: "A little randomness, from 1 to 100"
  },
  {
    number: 10,
    title: "DOM Mouse Events",
    category: "interactive",
    label: "INTERACTION",
    description: "Explore how mousemove, mouseenter, and mouseover events respond to pointer movement.",
    technologies: ["HTML", "JavaScript", "DOM events"],
    path: "activty1/activity10/actvity10.html",
    preview: "Move your cursor",
    previewDetail: "mousemove · mouseenter · mouseover"
  },
  {
    number: 11,
    title: "Random Name Picker",
    category: "interactive",
    label: "INTERACTION",
    description: "Add names separated by commas or new lines, then pick one at random.",
    technologies: ["HTML", "CSS", "JavaScript"],
    path: "activty1/activity11/activity11.html",
    preview: "And the name is...",
    previewDetail: "A simple picker for a group"
  },
  {
    number: 12,
    title: "User Directory",
    category: "interactive",
    label: "API INTEGRATION",
    description: "Fetch a user list from JSONPlaceholder and display each user's name, email, and city.",
    technologies: ["HTML", "CSS", "Fetch API", "JSON"],
    path: "activty1/Activity12/index.html",
    preview: "Loading the directory",
    previewDetail: "Fetch · parse · render"
  },
  {
    number: 13,
    title: "Manolo Fortich Location Map",
    category: "interactive",
    label: "INTERACTIVE MAP",
    description: "Search, browse, and explore pinned places around Manolo Fortich using an interactive map.",
    technologies: ["HTML", "CSS", "JavaScript", "Leaflet", "MapLibre"],
    path: "activty1/Activity13/index.html",
    preview: "Explore Bukidnon",
    previewDetail: "Search locations · explore the map"
  }
];

const projectGrid = document.querySelector("#projectGrid");
const projectSearch = document.querySelector("#projectSearch");
const resultsCount = document.querySelector("#resultsCount");
const emptyState = document.querySelector("#emptyState");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectDialog = document.querySelector("#projectDialog");
const projectFrame = document.querySelector("#projectFrame");
const menuToggle = document.querySelector("#menuToggle");
const primaryNav = document.querySelector("#primaryNav");
const siteHeader = document.querySelector(".site-header");
const scrollProgress = document.querySelector("#scrollProgress");
const heroArt = document.querySelector(".hero-art");
const portraitFrame = document.querySelector("#portraitFrame");
const portraitImage = document.querySelector("#portraitImage");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeFilter = "all";

function showPortraitWhenReady() {
  if (portraitImage.naturalWidth > 0) portraitFrame.classList.add("has-photo");
}

if (portraitImage && portraitFrame) {
  portraitImage.addEventListener("load", showPortraitWhenReady);
  portraitImage.addEventListener("error", () => portraitFrame.classList.remove("has-photo"));
  showPortraitWhenReady();
}

function activityPreview(activity) {
  const number = String(activity.number).padStart(2, "0");

  if (activity.art === "photo-table") {
    return `<div class="preview-image-grid">
      <img src="activty1/activity4/images/dong1.png" alt="" loading="lazy" />
      <img src="activty1/activity4/images/dong2.png" alt="" loading="lazy" />
      <img src="activty1/activity4/images/dong3.png" alt="" loading="lazy" />
      <span class="preview-image-label">A table of pictures</span>
    </div>`;
  }

  return `<div class="preview-window">
    <div class="preview-window-bar"><span class="preview-window-dots">● ● ●</span><span>ACTIVITY_${number}.HTML</span></div>
    <div class="preview-content ${activity.art || ""}">
      ${activity.art === "photo-list" ? '<span class="preview-overline">A FEW FAVORITE THINGS</span>' : ""}
      ${activity.art === "service-site" ? '<span class="preview-overline">WELCOME TO</span>' : ""}
      <span class="preview-main">${activity.preview}</span>
      <span class="preview-detail">${activity.previewDetail}</span>
      ${activity.art === "photo-list" ? '<span class="preview-fruit">APPLE&nbsp; · &nbsp;BANANA&nbsp; · &nbsp;PINEAPPLE</span>' : ""}
      ${activity.art === "service-site" ? '<span class="preview-site-links">HOME&nbsp;&nbsp; ABOUT&nbsp;&nbsp; SERVICES</span>' : ""}
      ${activity.number === 13 ? '<span class="preview-map-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' : ""}
    </div>
  </div>`;
}

function renderActivities() {
  const query = projectSearch.value.trim().toLowerCase();
  const visibleActivities = activities.filter((activity) => {
    const matchesFilter = activeFilter === "all" || activity.category === activeFilter;
    const searchable = `${activity.title} ${activity.description} ${activity.technologies.join(" ")}`.toLowerCase();
    return matchesFilter && searchable.includes(query);
  });

  projectGrid.innerHTML = visibleActivities.map((activity) => {
    const number = String(activity.number).padStart(2, "0");
    const techList = activity.technologies.slice(0, 3).map((technology) => `<span>${technology}</span>`).join("");
    return `<article class="project-card reveal">
      <div class="project-art project-art-${number}">${activityPreview(activity)}<span class="project-number">${number}</span></div>
      <div class="project-card-body">
        <div class="project-card-meta"><span>${activity.label}</span><span>NO. ${String(activity.number).padStart(2, "0")}</span></div>
        <h3>${activity.title}</h3>
        <p>${activity.description}</p>
        <div class="project-card-bottom">
          <div class="project-tags">${techList}</div>
          <a class="project-launch" href="${activity.path}" data-project-number="${activity.number}" aria-label="View Activity ${activity.number}: ${activity.title}">View <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>`;
  }).join("");

  resultsCount.textContent = query || activeFilter !== "all"
    ? `Showing ${visibleActivities.length} of 13 activities`
    : "Showing all 13 activities";
  emptyState.hidden = visibleActivities.length > 0;
  observeReveals();
  enableCardTilt();
}

function enableCardTilt() {
  if (!finePointer || reduceMotion) return;

  projectGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 3.2;
      const y = (0.5 - (event.clientY - bounds.top) / bounds.height) * 3.2;
      card.style.setProperty("--tilt-x", `${x.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${y.toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

function openActivity(activity) {
  document.querySelector("#dialogEyebrow").textContent = `ACTIVITY ${String(activity.number).padStart(2, "0")} / 13`;
  document.querySelector("#dialogTitle").textContent = activity.title;
  document.querySelector("#dialogDescription").textContent = activity.description;
  document.querySelector("#dialogTechnologies").innerHTML = activity.technologies
    .map((technology) => `<span>${technology}</span>`)
    .join("");
  document.querySelector("#dialogSource").href = activity.path;
  projectFrame.title = `${activity.title} — live activity`;
  projectFrame.src = activity.path;
  projectDialog.showModal();
  document.body.classList.add("dialog-open");
}

projectGrid.addEventListener("click", (event) => {
  const launch = event.target.closest("[data-project-number]");
  if (!launch) return;
  event.preventDefault();
  const activity = activities.find((item) => item.number === Number(launch.dataset.projectNumber));
  if (activity) openActivity(activity);
});

document.querySelector("#dialogClose").addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog.addEventListener("close", () => {
  projectFrame.src = "about:blank";
  document.body.classList.remove("dialog-open");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderActivities();
  });
});

projectSearch.addEventListener("input", renderActivities);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && !projectDialog.open) {
    event.preventDefault();
    projectSearch.focus();
  }
  if (event.key === "Escape" && primaryNav.classList.contains("is-open")) closeMenu();
});

function closeMenu() {
  primaryNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  primaryNav.classList.toggle("is-open", isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

function observeReveals() {
  const revealItems = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealItems.forEach((item) => observer.observe(item));
}

if (heroArt && finePointer && !reduceMotion) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.setProperty("--pointer-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    heroArt.style.setProperty("--pointer-y", `${((y + 0.5) * 100).toFixed(1)}%`);
    heroArt.style.setProperty("--parallax-x", `${(x * 9).toFixed(1)}px`);
    heroArt.style.setProperty("--parallax-y", `${(y * 9).toFixed(1)}px`);
    heroArt.style.setProperty("--parallax-reverse-x", `${(x * -5).toFixed(1)}px`);
    heroArt.style.setProperty("--parallax-reverse-y", `${(y * -5).toFixed(1)}px`);
  });
  heroArt.addEventListener("pointerleave", () => {
    heroArt.style.setProperty("--pointer-x", "52%");
    heroArt.style.setProperty("--pointer-y", "45%");
    heroArt.style.setProperty("--parallax-x", "0px");
    heroArt.style.setProperty("--parallax-y", "0px");
    heroArt.style.setProperty("--parallax-reverse-x", "0px");
    heroArt.style.setProperty("--parallax-reverse-y", "0px");
  });
}

let scrollFrame = 0;
function updateScrollEffects() {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0;
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  });
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
window.addEventListener("resize", updateScrollEffects);
updateScrollEffects();

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentHash = `#${entry.target.id}`;
      primaryNav.querySelectorAll('a[href^="#"]').forEach((link) => {
        const isCurrent = link.getAttribute("href") === currentHash;
        link.classList.toggle("is-current", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-34% 0px -56% 0px", threshold: 0 });

  ["about", "activities", "skills", "contact"].forEach((id) => {
    const section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });
}

document.querySelectorAll(".about, .skills, .contact").forEach((section) => section.classList.add("reveal"));
renderActivities();
observeReveals();
