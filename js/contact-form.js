// Until a form service is connected, the form opens the visitor's email app
// with the message pre-filled, so no enquiry is silently lost.
(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const TO = "info@praamai.com";
  const status = document.getElementById("contact-form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (name) => String(data.get(name) || "").trim();

    const subject = value("subject") || "Website enquiry";
    const lines = [
      value("message"),
      "",
      "—",
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
    ];
    if (value("website")) lines.push(`Website: ${value("website")}`);

    const href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;

    if (status) {
      status.textContent = `Your email app should open with your message ready to send. If it doesn't, email us at ${TO}.`;
    }
  });
})();
