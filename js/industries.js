(() => {
  const industries = {
    healthcare: { title: "Healthcare", status: "proto", statusLabel: "Prototype", description: "ArokiyaMedX brings clinical intelligence into governed workflows where care teams need it.", action: "Discuss healthcare workflows ↗", image: "assets/industry-healthcare.webp", alt: "Connected AI systems for healthcare", features: ["Care-path intelligence", "Compliance-aware automation", "Evidence-linked decisions"] },
    manufacturing: { title: "Manufacturing", status: "pilot", statusLabel: "Available for pilots", description: "PRISM turns sourcing inputs and production requirements into controlled procurement workflows.", action: "Discuss manufacturing workflows ↗", image: "assets/industry-manufacturing.webp", alt: "Connected AI systems for manufacturing", features: ["Shop-floor context", "Supplier requirement review", "ERP-ready handoff"] },
    technology: { title: "Technology", status: "proto", statusLabel: "Prototype", description: "The Engineering Productivity Bot gives product and platform teams governed AI support across delivery.", action: "Discuss engineering workflows ↗", image: "assets/industry-technology.webp", alt: "Connected AI systems for technology teams", features: ["Engineering copilots", "Release-safe workflows", "Observability-friendly design"] },
    education: { title: "Education", status: "pilot", statusLabel: "Available for pilots", description: "Knowledge Studio gives learning and operations teams grounded answers from their own policies and content.", action: "Discuss education workflows ↗", image: "assets/industry-education.webp", alt: "Connected AI workflow for education", features: ["Policy-grounded assistance", "Content operations", "Student and faculty workflows"] }
  };
  const buttons = document.querySelectorAll(".industry-selector__button");
  const title = document.getElementById("industry-title");
  const description = document.getElementById("industry-description");
  const link = document.getElementById("industry-link");
  const image = document.getElementById("industry-image");
  const features = document.getElementById("industry-features");
  const status = document.getElementById("industry-status");
  buttons.forEach((button) => button.addEventListener("click", () => {
    const industry = industries[button.dataset.industry];
    buttons.forEach((item) => { item.classList.toggle("is-active", item === button); item.setAttribute("aria-pressed", item === button); });
    title.textContent = industry.title;
    if (status) {
      status.className = `status-badge status-${industry.status}`;
      status.textContent = industry.statusLabel;
    }
    description.textContent = industry.description;
    link.textContent = industry.action;
    image.src = industry.image;
    image.alt = industry.alt;
    features.replaceChildren(...industry.features.map((feature) => { const item = document.createElement("li"); item.textContent = feature; return item; }));
  }));
})();
