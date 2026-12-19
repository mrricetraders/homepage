const BUSINESS = {
  name: "M.R. Rice Traders",
  whatsappNumber: "919948130355",
  primaryPhoneDisplay: "+91 9948130355",
  alternatePhoneDisplay: "+91 8186923980",
  email: "mr.rice.traders.hnk@gmail.com",
  location: "Hanamkonda, Telangana, India"
};

const VARIETIES = [
  {
    name: "Jai Sri Ram (JSR)",
    image: "assets/images/jsr-rice-bag.webp"
  },
  {
    name: "HMT",
    image: "assets/images/hmt-rice-bag.webp"
  },
  {
    name: "RNR",
    image: "assets/images/rnr-rice-bag.webp"
  },
  {
    name: "BPT",
    image: "assets/images/bpt-rice-bag.webp"
  }
];

const READY_STOCK = [
  { name: "J.S.R. (Jai Sri Ram)", age: "New", processing: "Raw Rice", weight: "26 kg", image: "assets/images/jsr-rice-bag.webp" },
  { name: "Kurnool", age: "Old", processing: "Raw Rice", weight: "26 kg", image: "assets/images/kurnool-rice-bag.webp" }
];

const IMAGE_DISCLAIMER = "Creative visualization. Packaging shown is illustrative and may differ from actual stock.";

const WhatsApp = {
  general: "Hello M.R. Rice Traders, I would like to enquire about your rice varieties and wholesale supply options.",
  bulk: "Hello M.R. Rice Traders, I would like to enquire about wholesale rice supply for my business. Please contact me.",
  export: "Hello M.R. Rice Traders, I would like to enquire about rice export-related requirements. Please share the available details.",
  buildUrl(message) {
    return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },
  open(message) {
    window.open(this.buildUrl(message), "_blank", "noopener,noreferrer");
  }
};

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function renderVarieties() {
  const grid = document.querySelector("#variety-grid");
  grid.innerHTML = VARIETIES.map((product) => `
    <article class="variety-card">
      <div class="variety-image">
        <img src="${product.image}" alt="Creative visualization of a ${escapeHtml(product.name)} rice bag" width="768" height="768" loading="lazy">
        <p class="image-disclaimer">${IMAGE_DISCLAIMER}</p>
      </div>
      <div class="variety-body">
        <h3>${escapeHtml(product.name)}</h3>
        <button class="btn btn-primary variety-enquiry" type="button" data-variety="${escapeHtml(product.name)}">Enquire About This Variety</button>
      </div>
    </article>
  `).join("");
}

function renderStock() {
  const grid = document.querySelector("#stock-grid");
  grid.innerHTML = READY_STOCK.map((product) => `
    <article class="stock-card">
      <div class="stock-card-image">
        <img src="${product.image}" alt="Creative visualization of a ${escapeHtml(product.name)} rice bag" width="768" height="768" loading="lazy">
        <p class="image-disclaimer">${IMAGE_DISCLAIMER}</p>
      </div>
      <div class="stock-body">
        <h3>${escapeHtml(product.name)}</h3>
        <dl class="stock-facts">
          <div><dt>Age</dt><dd>${escapeHtml(product.age)}</dd></div>
          <div><dt>Processing</dt><dd>${escapeHtml(product.processing)}</dd></div>
          <div><dt>Bag Weight</dt><dd>${escapeHtml(product.weight)}</dd></div>
        </dl>
        <button class="btn btn-primary stock-enquiry" type="button" data-product="${escapeHtml(product.name)}">Enquire Now</button>
      </div>
    </article>
  `).join("");
}

function setupWhatsAppLinks() {
  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const type = link.dataset.message || "general";
      WhatsApp.open(WhatsApp[type] || WhatsApp.general);
    });
  });

  document.querySelectorAll(".variety-enquiry").forEach((button) => {
    button.addEventListener("click", () => {
      const variety = button.dataset.variety;
      WhatsApp.open(`Hello M.R. Rice Traders, I am interested in enquiring about ${variety}. Please share the available details.`);
    });
  });

  document.querySelectorAll(".stock-enquiry").forEach((button) => {
    button.addEventListener("click", () => {
      const product = button.dataset.product;
      WhatsApp.open(`Hello M.R. Rice Traders, I am interested in enquiring about ${product} ready stock, Raw Rice, 26 kg bags. Please share the available details.`);
    });
  });
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  toggle.addEventListener("click", () => {
    const isOpen = toggle.classList.toggle("open");
    nav.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("open");
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    });
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}

function setupScrollReveals() {
  const revealItems = document.querySelectorAll([
    "#stock .section-heading",
    ".stock-card",
    ".stock-note",
    ".varieties-heading",
    ".processing-options",
    ".variety-card",
    ".about-image",
    ".about-copy",
    "#why-us .section-heading",
    ".benefits-grid article",
    ".telangana-grid > *",
    ".bulk-grid > *",
    "#contact .section-heading",
    ".contact-panel",
    ".enquiry-form"
  ].join(", "));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    return;
  }

  [".stock-card", ".variety-card", ".benefits-grid article"].forEach((selector) => {
    document.querySelectorAll(selector).forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 80}ms`);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

  revealItems.forEach((item) => {
    item.classList.add("scroll-reveal");
    observer.observe(item);
  });
}

function validatePhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function setupForm() {
  const form = document.querySelector("#enquiry-form");
  const status = document.querySelector("#form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    const fields = [...form.querySelectorAll("[required]")];
    let firstInvalid = null;

    fields.forEach((field) => {
      const wrapper = field.closest(".field");
      const empty = !field.value.trim();
      wrapper?.classList.toggle("invalid", empty);
      if (empty && !firstInvalid) firstInvalid = field;
    });

    const phone = form.elements.phone;
    if (phone.value.trim() && !validatePhone(phone.value)) {
      phone.closest(".field")?.classList.add("invalid");
      if (!firstInvalid) firstInvalid = phone;
    }

    if (firstInvalid) {
      status.textContent = firstInvalid.name === "phone" && phone.value.trim()
        ? "Please enter a valid phone number with 10 to 15 digits."
        : "Please complete all required fields.";
      firstInvalid.focus();
      return;
    }

    form.querySelectorAll(".field").forEach((field) => field.classList.remove("invalid"));
    const data = new FormData(form);
    const messageLines = [
      "Hello M.R. Rice Traders.",
      "I would like to make a rice supply enquiry.",
      "",
      `Name: ${data.get("fullName")}`,
      `Phone: ${data.get("phone")}`,
      `Interested Rice Variety: ${data.get("variety")}`,
      `Processing Preference: ${data.get("processing")}`,
      `Quantity Required: ${data.get("quantity")}`
    ];

    const additionalMessage = data.get("message")?.trim();
    if (additionalMessage) {
      messageLines.push(`Message: ${additionalMessage}`);
    }

    const message = messageLines.join("\n");

    status.textContent = "WhatsApp has opened. Review the message and send it manually.";
    WhatsApp.open(message);
  });

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => field.closest(".field")?.classList.remove("invalid"));
  });
}

function setupImageFallbacks() {
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.style.display = "none";
      const fallback = document.createElement("div");
      fallback.setAttribute("aria-hidden", "true");
      fallback.style.cssText = "width:100%;height:100%;display:grid;place-items:center;background:#edf1e7;color:#234B36;font-weight:800;";
      fallback.textContent = "M.R. RICE TRADERS";
      image.parentElement.appendChild(fallback);
    });
  });
}

renderVarieties();
renderStock();
setupWhatsAppLinks();
setupNavigation();
setupScrollReveals();
setupForm();
setupImageFallbacks();
document.querySelector("#copyright-year").textContent = new Date().getFullYear();
