document.getElementById("contact-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const b = e.currentTarget.querySelector("button");
  const t = b.textContent;
  b.textContent = "Message Received";
  b.disabled = true;
  setTimeout(() => {
    b.textContent = t;
    b.disabled = false;
  }, 2200);
});
