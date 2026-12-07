const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const navLinks = navigation?.querySelectorAll("a") ?? [];

function setMenuOpen(isOpen) {
  menuToggle?.setAttribute("aria-expanded", String(isOpen));
  menuToggle?.setAttribute(
    "aria-label",
    isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
  );
  navigation?.classList.toggle("nav-open", isOpen);
  menuToggle?.classList.toggle("is-active", isOpen);
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Close the menu when Escape is pressed or when clicking outside it.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});

document.addEventListener("click", (event) => {
  if (
    menuToggle &&
    navigation &&
    !menuToggle.contains(event.target) &&
    !navigation.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
