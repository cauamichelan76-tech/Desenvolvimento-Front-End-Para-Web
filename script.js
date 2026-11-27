document.addEventListener("DOMContentLoaded", () => {
  const search = document.querySelector("#pet-search");
  const species = document.querySelector("#pet-species");
  const size = document.querySelector("#pet-size");
  const cards = [...document.querySelectorAll(".pet-card")];
  const count = document.querySelector("#pet-count");
  const empty = document.querySelector("#pet-empty");

  function filterPets() {
    if (!cards.length) return;
    const term = (search?.value || "").trim().toLocaleLowerCase("pt-BR");
    let visible = 0;
    cards.forEach((card) => {
      const matchesText = !term || card.dataset.search.includes(term) || card.dataset.name.includes(term);
      const matchesSpecies = !species || species.value === "todos" || card.dataset.species === species.value;
      const matchesSize = !size || size.value === "todos" || card.dataset.size === size.value;
      const show = matchesText && matchesSpecies && matchesSize;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (count) count.textContent = `${visible} ${visible === 1 ? "perfil demonstrativo" : "perfis demonstrativos"}`;
    if (empty) empty.hidden = visible !== 0;
  }
  [search, species, size].forEach((control) => {
    control?.addEventListener(control.tagName === "INPUT" ? "input" : "change", filterPets);
  });

  const dialog = document.querySelector("#pet-dialog");
  const dialogTitle = document.querySelector("#pet-dialog-title");
  const dialogDescription = document.querySelector("#pet-dialog-description");
  const petDetails = {
    luna: ["Luna · Cão", "Exemplo de ficha: aqui entrariam idade aproximada, porte, vacinação, castração, histórico conhecido, comportamento e necessidades especiais, sempre com informações verificadas pela organização."],
    mingau: ["Mingau · Gato", "Exemplo de ficha: aqui entrariam idade aproximada, vacinação, castração, convivência com outros animais, hábitos e cuidados necessários, sempre com informações verificadas pela organização."],
    tobias: ["Tobias · Cão", "Exemplo de ficha: aqui entrariam idade aproximada, porte, vacinação, castração, nível de energia e perfil de convivência, sempre com informações verificadas pela organização."]
  };
  document.querySelectorAll(".pet-details").forEach((button) => {
    button.addEventListener("click", () => {
      const details = petDetails[button.dataset.pet];
      if (!details || !dialog || typeof dialog.showModal !== "function") return;
      dialogTitle.textContent = details[0];
      dialogDescription.textContent = details[1];
      dialog.showModal();
    });
  });
  dialog?.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  const form = document.querySelector("#cadastro");
  if (form) {
    const phone = form.querySelector("#telefone");
    phone?.addEventListener("input", () => {
      const digits = phone.value.replace(/\D/g, "").slice(0, 11);
      if (digits.length <= 2) phone.value = digits.length ? `(${digits}` : "";
      else if (digits.length <= 7) phone.value = `(${digits.slice(0,2)}) ${digits.slice(2)}`;
      else phone.value = `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`;
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("#status");
      if (!form.reportValidity()) return;
      if (status) {
        status.className = "ok";
        status.textContent = "Validação concluída! Este site é um protótipo acadêmico: os dados não foram enviados nem armazenados. Para receber inscrições reais, é necessário conectar um serviço de formulário com política de privacidade.";
        status.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
    form.addEventListener("reset", () => {
      const status = form.querySelector("#status");
      if (status) { status.className = ""; status.textContent = ""; }
    });
  }
});