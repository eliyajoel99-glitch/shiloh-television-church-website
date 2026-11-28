const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

// Open and close the navigation menu on small screens.
menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
  menuButton.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after a navigation link is selected.
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    menuButton.textContent = "☰";
  });
});

// Highlight the navigation link for the section currently being viewed.
const pageSections = document.querySelectorAll("main section");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      mainNav.querySelectorAll("a").forEach((link) => {
        link.removeAttribute("aria-current");

        const target = decodeURIComponent(link.getAttribute("href").slice(1));

        if (target === entry.target.id) {
          link.setAttribute("aria-current", "location");
        }
      });
    });
  },
  { threshold: 0.35 }
);

pageSections.forEach((section) => sectionObserver.observe(section));

// Keep the copyright year up to date.
document.getElementById("year").textContent = new Date().getFullYear();