// Boutons "copier" (data-copy) — colle le contenu dans le presse-papiers.
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy ?? "";
    const original = btn.textContent ?? "";
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    btn.dataset.copied = "1";
    btn.classList.add("border-accent");
    setTimeout(() => {
      btn.dataset.copied = "0";
      btn.classList.remove("border-accent");
      void original;
    }, 1600);
  });
});
