const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mainNav.classList.toggle("is-open", !isExpanded);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
      menuToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

const projectDialog = document.querySelector(".project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogDescription = document.querySelector("#dialog-description");

if (projectDialog && dialogTitle && dialogCategory && dialogDescription) {
  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      dialogTitle.textContent = card.dataset.title ?? "Étude graphique";
      dialogCategory.textContent = `Étude de démonstration · ${card.dataset.category ?? "Portfolio"}`;
      dialogDescription.textContent = card.dataset.description ?? "";
      projectDialog.showModal();
    });
  });

  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm instanceof HTMLFormElement && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);

    if (formData.get("website")) {
      formStatus.textContent = "La demande n’a pas pu être préparée.";
      return;
    }

    const subject = `Demande de projet — ${formData.get("prestation")}`;
    const body = [
      `Nom / entreprise : ${formData.get("nom")}`,
      `E-mail : ${formData.get("email")}`,
      `Prestation : ${formData.get("prestation")}`,
      `Budget : ${formData.get("budget") || "À définir"}`,
      `Délai : ${formData.get("delai") || "Non précisé"}`,
      "",
      "Message :",
      formData.get("message"),
    ].join("\n");

    formStatus.textContent = "Votre logiciel de messagerie va s’ouvrir avec les informations saisies.";
    window.location.href = `mailto:clasquin.julien@neuf.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
