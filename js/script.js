document.addEventListener("DOMContentLoaded", () => {
  const data = window.PORTFOLIO_DATA;
  if (!data) throw new Error("Portfolio data failed to load.");

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
  const text = escapeHTML;
  const tags = items => `<div class="chips">${items.map(item => `<span>${text(item)}</span>`).join("")}</div>`;
  const externalLink = (url, label, className = "btn btn-ghost btn-sm") => {
    const safeURL = /^https?:\/\//i.test(url) ? url : "#";
    return `<a class="${className}" href="${text(safeURL)}" target="_blank" rel="noopener noreferrer">${text(label)}</a>`;
  };

  document.title = `${data.profile.name} | ${data.profile.roles.join(", ")}`;
  $('meta[name="description"]').content = data.profile.introduction;
  $(".logo").innerHTML = `<span>${text(data.profile.name.split(/\s+/).map(part => part[0]).join("").slice(0, 2).toUpperCase())}</span>${text(data.profile.name.toUpperCase())}`;
  $("#menu").innerHTML = data.navigation.map((item, index) =>
    `<li><a href="#${text(item.id)}"${index === 0 ? ' class="active"' : ""}>${text(item.label)}</a></li>`
  ).join("");

  $("#portfolio").innerHTML = `
    <section id="home"><i class="blob b1"></i><i class="blob b2"></i>
      <div class="container hero">
        <div class="hero-copy">
          <span class="hero-eyebrow reveal">PORTOFOLIO PKL <span aria-hidden="true">/</span> PT ANARGYA NUSA RAYA</span>
          <h1 class="reveal">${text(data.profile.name.split(" ")[0].toUpperCase())} <span class="grad-text">${text(data.profile.name.split(" ").slice(1).join(" ").toUpperCase())}</span></h1>
          <p class="roles reveal">${data.profile.roles.map((role, index) => `${index ? "<i>|</i>" : ""}<span>${text(role)}</span>`).join("")}</p>
          <p class="tag reveal">${text(data.profile.tagline.split(" ").slice(0, -1).join(" "))} <span class="grad-text">${text(data.profile.tagline.split(" ").slice(-1)[0])}</span></p>
          <p class="desc reveal">${text(data.profile.introduction)}</p>
          <div class="hero-btns"><a class="btn btn-primary" href="#projects">Lihat Proyek <span aria-hidden="true">↗</span></a><a class="btn btn-ghost" href="#contact">Hubungi Saya</a></div>
        </div>
        <div class="photo-frame reveal"><img src="${text(data.profile.heroImage)}" alt="Foto ${text(data.profile.name)} untuk bagian pembuka"></div>
      </div>
    </section>

    <section id="about"><div class="container about">
      <div class="about-img reveal"><img src="${text(data.profile.aboutImage)}" alt="${text(data.profile.aboutImageAlt)}"></div>
      <div class="about-content reveal">
        <span class="about-badge">Tentang Saya</span>
        <h2>PROFIL <span class="grad-text">SINGKAT</span></h2>
        <p>${text(data.profile.biography)}</p>
        <div class="info">${data.profile.facts.map(fact => `<div><b>${text(fact.label)}</b>${text(fact.value)}</div>`).join("")}</div>
        ${tags(data.profile.tags)}
      </div>
    </div></section>

    <section id="education"><div class="container">
      <h2 class="reveal">RIWAYAT <span class="grad-text">PENDIDIKAN</span></h2>
      <p class="lead reveal">${text(data.education.subtitle)}</p>
      <div class="timeline">${data.education.items.map(item => `
        <div class="tl-item card reveal"><div class="edu-row">
          <img src="${text(item.image)}" alt="${text(item.imageAlt)}">
          <div><h3>${text(item.title)}</h3>${item.details.map(detail => `<p><b>${text(detail.label)}:</b> ${text(detail.value)}</p>`).join("")}</div>
        </div></div>`).join("")}
      </div>
    </div></section>

    <section id="skills"><div class="container">
      <h2 class="reveal">KEAHLIAN <span class="grad-text">TEKNIS</span></h2>
      <p class="lead reveal">${text(data.skills.subtitle)}</p>
      <div class="grid g2">${data.skills.items.map(item => `
        <article class="card reveal skill-card">
          <div class="skill-visual"><img src="${text(item.image)}" alt="${text(item.imageAlt)}" loading="lazy"></div>
          <div class="skill-copy"><h3>${text(item.title)}</h3><p>${text(item.description)}</p>${tags(item.tags)}</div>
        </article>`).join("")}
      </div>
    </div></section>

    <section id="projects"><div class="container">
      <h2 class="reveal">PROYEK <span class="grad-text">PILIHAN</span></h2>
      <p class="lead reveal">${text(data.projects.subtitle)}</p>
      <div class="project-filters" role="group" aria-label="Filter proyek">
        ${data.projects.filters.map((filter, index) => `<button class="project-filter${index === 0 ? " active" : ""}" type="button" data-project-filter="${text(filter.value)}" aria-pressed="${index === 0}">${text(filter.label)}</button>`).join("")}
      </div>
      <div class="grid g3">${data.projects.items.map((item, index) => `
        <article class="card reveal" data-project-category="${text(item.category)}">
          ${item.images
            ? `<div class="thumb investment-thumb" role="group" aria-label="${text(item.title)}">${item.images.map(image => `<img src="${text(image.src)}" alt="${text(image.alt)}" loading="lazy">`).join("")}</div>`
            : `<div class="thumb project-thumb project-thumb-${index + 1}"><img src="${text(item.image)}" alt="${text(item.imageAlt)}" loading="lazy"></div>`}
          <h3>${text(item.title)}</h3><p>${text(item.description)}</p>${tags(item.tags)}
          ${item.link ? externalLink(item.link.url, item.link.label) : ""}
          ${item.detail ? `<button class="btn btn-ghost btn-sm" type="button" data-detail-title="${text(item.title)}" data-detail="${text(item.detail)}">Detail Proyek</button>` : ""}
          ${item.links ? `<div class="project-links">${item.links.map(link => externalLink(link.url, link.label)).join("")}</div>` : ""}
        </article>`).join("")}
      </div>
    </div></section>

    <section id="organization"><div class="container org">
      <div class="reveal">
        <h2>ORGANISASI &amp; <span class="grad-text">KEPEMIMPINAN</span></h2>
        ${tags(data.organization.positions)}
        <h3>${text(data.organization.title)}</h3><p>${text(data.organization.description)}</p>
        <div class="values">${data.organization.values.map(value => `<span>${text(value)}</span>`).join("")}</div>
      </div>
      <div class="org-gallery reveal" aria-label="Galeri kegiatan PSHT">
        ${data.organization.photos.map((photo, index) => `<div class="org-photo ${["org-photo-main", "org-photo-top", "org-photo-bottom"][index] || ""}"><img src="${text(photo.src)}" alt="${text(photo.alt)}" loading="lazy"></div>`).join("")}
      </div>
    </div></section>

    <section id="interest"><div class="container">
      <h2 class="reveal">MINAT <span class="grad-text">LAINNYA</span></h2>
      <div class="interest-cloud">${data.interests.map(interest => `<span>${text(interest.title)}</span>`).join("")}</div>
      <h2 class="reveal">GALERI</h2><p class="lead reveal">Dokumentasi kegiatan dan proses belajar.</p>
      <div class="gallery">${data.gallery.map(photo => `<img src="${text(photo.src)}" alt="${text(photo.alt)}" loading="lazy" tabindex="0">`).join("")}</div>
    </div></section>

    <section id="contact"><div class="container contact">
      <h2 class="reveal">MARI <span class="grad-text">TERHUBUNG</span></h2>
      <p class="lead reveal">Saya terbuka untuk berdiskusi mengenai kesempatan PKL dan kolaborasi.</p>
      <div class="grid g3">${data.contacts.map(contact => `
        <a class="card reveal" href="${text(contactHref(contact))}"${contact.type === "email" ? "" : ' target="_blank" rel="noopener noreferrer"'}>
          <div class="contact-symbol" aria-hidden="true">${contactIcon(contact.type)}</div>
          <div><h3>${text(contact.label)}</h3><small>${text(contactDisplay(contact))}</small></div>
        </a>`).join("")}
      </div>
    </div></section>`;

  $("#footer").innerHTML = `<div class="container">
    <div class="top">
      <div><h4>${text(data.profile.name.toUpperCase())}</h4><p>${text(data.footer.tagline)}</p><p><i>"${text(data.footer.quote)}"</i></p></div>
      <ul>${data.footer.links.map(id => {
        const item = data.navigation.find(link => link.id === id);
        return item ? `<li><a href="#${text(item.id)}">${text(item.label)}</a></li>` : "";
      }).join("")}</ul>
      <ul id="socials">${data.contacts.filter(contact => contact.type === "instagram").map(contact => `<li>${externalLink(contactHref(contact), contact.label, "")}</li>`).join("")}</ul>
    </div>
    <p class="copy">© <span id="year">${new Date().getFullYear()}</span> ${text(data.profile.name)}. All rights reserved.</p>
  </div>`;

  function contactHref(contact) {
    if (contact.type === "email") return `mailto:${contact.value}`;
    if (contact.type === "whatsapp") {
      const digits = contact.value.replace(/\D/g, "");
      return `https://wa.me/${digits.startsWith("0") ? `62${digits.slice(1)}` : digits}`;
    }
    if (contact.type === "instagram") return `https://www.instagram.com/${contact.value.replace(/^@/, "")}/`;
    return "#";
  }

  function contactDisplay(contact) {
    return contact.type === "instagram" ? `@${contact.value.replace(/^@/, "")}` : contact.value;
  }

  function contactIcon(type) {
    const icons = {
      email: '<path d="M4 7.5 12 13l8-5.5M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/>',
      whatsapp: '<path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.5 2.4 2.1 4 4.5 4.5l1-1 2 1c-.2 1.4-1.3 2.3-2.7 2.1-3.8-.6-6.8-3.6-7.4-7.4C6.2 6.3 7.1 5.2 8.5 5l1 2-0.5 1.5Z"/>',
      instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none"/>'
    };
    if (!icons[type]) throw new Error(`Unsupported contact type: ${type}`);
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[type]}</svg>`;
  }

  const header = $("header");
  const menu = $("#menu");
  const menuButton = $("#menuBtn");
  const backToTop = $("#backToTop");
  const links = $$("#menu a");
  const updateScrollState = () => {
    header.classList.toggle("scrolled", scrollY > 30);
    backToTop.classList.toggle("visible", scrollY > 420);
    const position = scrollY + 120;
    links.forEach(link => {
      const section = $(link.hash);
      link.classList.toggle("active", Boolean(section && section.offsetTop <= position && section.offsetTop + section.offsetHeight > position));
    });
  };
  addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  links.forEach(link => link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));

  backToTop.addEventListener("click", () => {
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    scrollTo({ top: 0, behavior });
  });

  const projectCards = $$("#projects [data-project-category]");
  $$("[data-project-filter]").forEach(button => button.addEventListener("click", () => {
    const selectedCategory = button.dataset.projectFilter;
    $$("[data-project-filter]").forEach(filter => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach(card => {
      card.hidden = selectedCategory !== "all" && card.dataset.projectCategory !== selectedCategory;
    });
  }));

  $$(".hero-copy, .grid, .timeline").forEach(group => {
    $$(".reveal", group).forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 360)}ms`);
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    }), { threshold: .12 });
    $$(".reveal").forEach(element => observer.observe(element));
  } else {
    $$(".reveal").forEach(element => element.classList.add("show"));
  }

  $$("[data-detail]").forEach(button => button.addEventListener("click", () => {
    alert(`${button.dataset.detailTitle}\n\n${button.dataset.detail}`);
  }));

  const lightbox = $("#lb");
  const lightboxImage = $("img", lightbox);
  const openLightbox = image => {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("on");
  };
  $$(".gallery img").forEach(image => {
    image.addEventListener("click", () => openLightbox(image));
    image.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(image);
      }
    });
  });
  lightbox.addEventListener("click", () => {
    lightbox.classList.remove("on");
    lightboxImage.removeAttribute("src");
  });
});
