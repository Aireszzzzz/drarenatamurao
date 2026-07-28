document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
      const isOpen = mobileMenu.classList.contains("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.remove("open"));
    });
  }

  document.querySelectorAll("[data-clinic-address]").forEach((el) => (el.textContent = CLINIC.address));
  document.querySelectorAll("[data-clinic-phone]").forEach((el) => (el.textContent = CLINIC.phoneDisplay));
  document.querySelectorAll("[data-clinic-hours]").forEach((el) => (el.textContent = CLINIC.hours));
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.href = whatsappLink(scheduleMessage());
  });

  renderTreatmentGroups();
});

function renderTreatmentGroups() {
  const odontoGrid = document.getElementById("odontologiaGrid");
  const harmoGrid = document.getElementById("harmonizacaoGrid");
  if (!odontoGrid || !harmoGrid) return;

  const odonto = TREATMENTS.filter((t) => t.group === "odontologia");
  const harmo = TREATMENTS.filter((t) => t.group === "harmonizacao");

  odontoGrid.innerHTML = odonto.map(cardHtml).join("");
  harmoGrid.innerHTML = harmo.map(cardHtml).join("");
}

function cardHtml(t, i) {
  const num = String(i + 1).padStart(2, "0");
  return `
  <a class="treat-card" href="tratamento.html?id=${t.id}">
    <span class="treat-card-num">${num}</span>
    <h3>${t.title}</h3>
    <p>${t.cardDesc}</p>
    <span class="treat-card-link">Saiba mais →</span>
  </a>`;
}
