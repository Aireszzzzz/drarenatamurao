document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const treatment = TREATMENTS.find((t) => t.id === id) || TREATMENTS[0];

  document.title = `${treatment.title} — ${CLINIC.name}`;

  document.getElementById("treatEyebrow").textContent = treatment.groupLabel;
  document.getElementById("treatTitle").textContent = treatment.title;
  document.getElementById("treatLead").textContent = treatment.heroLead;
  document.getElementById("whatIsText").textContent = treatment.whatIs;
  document.getElementById("noteText").textContent = treatment.note;

  document.getElementById("whenList").innerHTML = treatment.whenIndicated
    .map((item) => `<li>${item}</li>`)
    .join("");

  document.getElementById("faqList").innerHTML = treatment.faq
    .map((f) => `<div class="faq-item"><h4>${f.q}</h4><p>${f.a}</p></div>`)
    .join("");

  const scheduleBtn = document.getElementById("scheduleBtn");
  if (scheduleBtn) scheduleBtn.href = whatsappLink(scheduleMessage(treatment.title));

  document.querySelectorAll("[data-clinic-address]").forEach((el) => (el.textContent = CLINIC.address));
  document.querySelectorAll("[data-clinic-phone]").forEach((el) => (el.textContent = CLINIC.phoneDisplay));
  document.querySelectorAll("[data-clinic-hours]").forEach((el) => (el.textContent = CLINIC.hours));
});
