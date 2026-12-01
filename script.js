/* KOPCODE — lightweight interactions. No build tools or external JS dependencies. */
(() => {
  "use strict";

  // Optional direct contact channels. Keep empty until verified business contacts are provided.
  // Example: whatsapp: "5551999999999" (country code + DDD + number, digits only).
  const CONTACT = Object.freeze({
    whatsapp: "",
    instagram: ""
  });

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.body.classList.add("js-ready");
  const year = $("#currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Elements reveal when they enter the viewport; permanently visible after reveal.
  const revealElements = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    }, { threshold: 0.06, rootMargin: "0px 0px -35px 0px" });
    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add("is-visible"));
  }

  const header = $("#siteHeader");
  const scrollLine = $("#scrollLine");
  const mobileBottomCTA = $(".mobile-bottom-cta");
  let scrollQueued = false;

  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    header?.classList.toggle("scrolled", y > 18);
    const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollLine) scrollLine.style.transform = "scaleX(" + Math.min(1, Math.max(0, y / total)) + ")";
    if (mobileBottomCTA) mobileBottomCTA.classList.toggle("is-visible", y > 380);
    scrollQueued = false;
  }
  window.addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateScrollUI);
  }, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  // Mobile menu with keyboard support.
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  function closeMenu() {
    navLinks?.classList.remove("is-open");
    header?.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menu");
  }
  menuToggle?.addEventListener("click", () => {
    const opening = menuToggle.getAttribute("aria-expanded") !== "true";
    navLinks?.classList.toggle("is-open", opening);
    header?.classList.toggle("menu-open", opening);
    menuToggle.setAttribute("aria-expanded", String(opening));
    menuToggle.setAttribute("aria-label", opening ? "Fechar menu" : "Abrir menu");
  });
  $$("a", navLinks || document).forEach(anchor => anchor.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", event => {
    if (!header?.contains(event.target)) closeMenu();
  });

  // Pointer-positioned spotlight only for fine pointers. Decorative; no dependency for navigation.
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefersReducedMotion) {
    $$(".spotlight-card").forEach(card => {
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", (event.clientX - rect.left) + "px");
        card.style.setProperty("--mouse-y", (event.clientY - rect.top) + "px");
      }, { passive: true });
    });
  }

  // Draft builder: data remains on the device until explicitly copied/shared.
  const form = $("#projectForm");
  const result = $("#formResult");
  const preview = $("#messagePreview");
  const editButton = $("#editMessage");
  const copyButton = $("#copyMessage");
  const shareButton = $("#shareMessage");
  const copyStatus = $("#copyStatus");
  let preparedMessage = "";

  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const name = $("#clientName").value.trim();
    const business = $("#businessType").value.trim();
    const details = $("#projectDetails").value.trim();
    if (!name || !business || !details) {
      $("#projectDetails").focus();
      return;
    }

    preparedMessage = [
      "Olá, KOPCODE! Gostaria de conversar sobre uma solução digital.",
      "",
      "Meu nome: " + name,
      "Tipo de negócio: " + business,
      "",
      "O que preciso:",
      details,
      "",
      "Gostaria de saber como podemos dar início ao projeto."
    ].join("\n");

    preview.textContent = preparedMessage;
    form.hidden = true;
    result.hidden = false;
    if (copyStatus) copyStatus.textContent = "";
    const copyLabel = copyButton?.querySelector("span:first-child");
    if (copyLabel) copyLabel.textContent = "Copiar mensagem";

    // If a verified WhatsApp number is later added above, enable a direct handoff.
    if (CONTACT.whatsapp && /^[1-9]\d{9,14}$/.test(CONTACT.whatsapp)) {
      const actions = $(".result-actions");
      let waButton = $("#whatsappContact");
      if (!waButton) {
        waButton = document.createElement("a");
        waButton.id = "whatsappContact";
        waButton.className = "button button-outline";
        waButton.textContent = "Enviar pelo WhatsApp ↗";
        waButton.target = "_blank";
        waButton.rel = "noopener noreferrer";
        actions.appendChild(waButton);
      }
      waButton.href = "https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(preparedMessage);
    }
    if (CONTACT.instagram) {
      const actions = $(".result-actions");
      let igButton = $("#instagramContact");
      try {
        const url = new URL(CONTACT.instagram);
        if (url.protocol === "https:" && (url.hostname === "instagram.com" || url.hostname === "www.instagram.com" || url.hostname === "ig.me")) {
          if (!igButton) {
            igButton = document.createElement("a");
            igButton.id = "instagramContact";
            igButton.className = "button button-outline";
            igButton.textContent = "Abrir Instagram ↗";
            igButton.target = "_blank";
            igButton.rel = "noopener noreferrer";
            actions.appendChild(igButton);
          }
          igButton.href = url.href;
        }
      } catch (_) { /* Ignore an invalid contact URL. */ }
    }
    result.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    copyButton?.focus({ preventScroll: true });
  });

  editButton?.addEventListener("click", () => {
    result.hidden = true;
    form.hidden = false;
    $("#clientName")?.focus();
  });

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    // Clipboard fallback for older browsers or non-secure local previews.
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.top = "-1000px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    if (!copied) throw new Error("clipboard unavailable");
  }

  copyButton?.addEventListener("click", async () => {
    if (!preparedMessage) return;
    try {
      await copyText(preparedMessage);
      copyStatus.textContent = "Mensagem copiada! Agora é só colar no Instagram ou WhatsApp.";
      copyButton.querySelector("span:first-child").textContent = "Mensagem copiada ✓";
    } catch (_) {
      copyStatus.textContent = "Não foi possível copiar automaticamente. Selecione o texto acima e copie manualmente.";
    }
  });

  if (!navigator.share && shareButton) shareButton.hidden = true;
  shareButton?.addEventListener("click", async () => {
    if (!preparedMessage || !navigator.share) return;
    try {
      await navigator.share({ title: "Meu projeto para a KOPCODE", text: preparedMessage });
    } catch (error) {
      if (error && error.name !== "AbortError") {
        copyStatus.textContent = "Não foi possível compartilhar. Use a opção de copiar a mensagem.";
      }
    }
  });

  // One accordion open at a time to keep mobile reading compact.
  const faqs = $$(".faq-list details");
  faqs.forEach(item => item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqs.forEach(other => { if (other !== item) other.open = false; });
  }));
})();