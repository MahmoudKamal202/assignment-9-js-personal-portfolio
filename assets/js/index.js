const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const header = document.querySelector("#header");
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter((section) => section !== null);

function updateActiveLink() {
  const headerHeight = header.offsetHeight;
  let currentSection = sections[0];

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= headerHeight + 80) {
      currentSection = section;
    }
  });
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2
  ) {
    currentSection = sections[sections.length - 1];
  }

  navLinks.forEach((link) => {
    link.classList.remove("active");
    link.removeAttribute("aria-current");

    if (link.getAttribute("href") === `#${currentSection.id}`) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}




window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);
const themeToggleButton = document.getElementById('theme-toggle-button');
const htmlElement = document.documentElement;
themeToggleButton.addEventListener('click', function () {
  htmlElement.classList.toggle('dark');
});



const portfolioFilters = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
portfolioFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selectedFilter = filter.dataset.filter;
    portfolioFilters.forEach((button) => {
      button.classList.remove("active");
      button.setAttribute("aria-pressed", "false");
    });
    filter.classList.add("active");
    filter.setAttribute("aria-pressed", "true");
    portfolioItems.forEach((item) => {
      const itemCategory = item.dataset.category;
      if (selectedFilter === "all" || selectedFilter === itemCategory) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});
const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");
settingsToggle.addEventListener("click", () => {
  settingsSidebar.classList.remove("translate-x-full");
  settingsToggle.setAttribute("aria-expanded", "true");
  settingsSidebar.setAttribute("aria-hidden", "false");
});
closeSettings.addEventListener("click", () => {
  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.setAttribute("aria-expanded", "false");
  settingsSidebar.setAttribute("aria-hidden", "true");
});

const backToTop = document.querySelector("#back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


