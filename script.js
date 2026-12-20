// Personal Portfolio - JavaScript interactions

// 1. Show a greeting based on the visitor's local time.
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();
if (greeting) {
  greeting.textContent = hour < 12 ? "Good morning, welcome!" :
    hour < 18 ? "Good afternoon, welcome!" : "Good evening, welcome!";
}

// 2. Update the footer year automatically.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// 3. Open and close the mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 4. Switch between light and dark themes and remember the choice.
const themeToggle = document.getElementById("themeToggle");
let savedTheme = null;
try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (error) { /* Storage may be unavailable. */ }
if (savedTheme === "dark") document.body.classList.add("dark");
themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "☾";

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkModeOn = document.body.classList.contains("dark");
  themeToggle.textContent = darkModeOn ? "☀" : "☾";
  try { localStorage.setItem("portfolio-theme", darkModeOn ? "dark" : "light"); } catch (error) { /* Storage may be unavailable. */ }
});

// 5. Filter project cards by category.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    const filter = button.dataset.filter;

    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// 6. Show project details in an accessible dialog.
const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

document.querySelectorAll(".project-detail").forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modalDescription.textContent = button.dataset.description;
    projectModal.showModal();
  });
});

document.getElementById("modalClose").addEventListener("click", () => projectModal.close());
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) projectModal.close();
});

// 7. Validate the contact form in the browser.
// This demo does not send email; a backend or form service is needed for that.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  let firstInvalidField = null;

  fields.forEach((field) => {
    const valid = field.checkValidity();
    field.classList.toggle("invalid", !valid);
    if (!valid && !firstInvalidField) firstInvalidField = field;
  });

  if (firstInvalidField) {
    formMessage.textContent = "Please complete every field correctly before continuing.";
    formMessage.className = "form-message error";
    firstInvalidField.focus();
    return;
  }

  formMessage.textContent = "Your form is valid! Connect a backend or form service to send this message.";
  formMessage.className = "form-message success";
  contactForm.reset();
  fields.forEach((field) => field.classList.remove("invalid"));
});

// Remove an error style as soon as the user edits a field.
contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => field.classList.remove("invalid"));
});

// 8. Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => observer.observe(section));
