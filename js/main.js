/**
 * ============================================================================
 *  DENTAL CLINIC TEMPLATE — MAIN APPLICATION LOGIC (main.js)
 *  Reads all clinic data from CLINIC_CONFIG (js/config.js) and wires up:
 *  - Dynamic content hydration
 *  - Text & scroll reveal animations (IntersectionObserver)
 *  - Circular stat ring & counter animations
 *  - Interactive Mission/Vision tabs, FAQ accordion, Testimonial slider, Lightbox
 *  - Direct WhatsApp booking (quick CTA + full consultation form)
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof CLINIC_CONFIG === "undefined") {
    console.error("CLINIC_CONFIG not found. Ensure js/config.js is loaded before js/main.js.");
    return;
  }

  const cfg = CLINIC_CONFIG;

  // Helper to safely set textContent
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };

  // Helper to build WhatsApp URL
  const buildWhatsAppUrl = (message) => {
    const cleanNum = `${cfg.whatsapp.countryCode}${cfg.whatsapp.number}`.replace(/\D/g, "");
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`;
  };

  /* --------------------------------------------------------------------------
     1. HYDRATE BRAND, CONTACT, SOCIAL & NAVIGATION
     -------------------------------------------------------------------------- */
  document.title = cfg.brand.pageTitle;
  setText("nav-brand-name", cfg.brand.name);
  setText("footer-brand-name", cfg.brand.name);
  setText("footer-tagline", cfg.brand.tagline);
  setText("footer-copyright", cfg.brand.copyright);

  // Contact info
  setText("top-phone-text", cfg.contact.phoneDisplay);
  setText("top-email-text", cfg.contact.email);
  setText("top-address-text", cfg.contact.addressShort);
  const topPhoneLink = document.getElementById("top-phone-link");
  const topEmailLink = document.getElementById("top-email-link");
  if (topPhoneLink) topPhoneLink.href = cfg.contact.phoneHref;
  if (topEmailLink) topEmailLink.href = `mailto:${cfg.contact.email}`;

  // Sync Call buttons & floating Map icon with config
  ["nav-call-btn", "hero-call-btn", "mobile-call-btn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.href = cfg.contact.phoneHref;
  });

  const floatingMapBtn = document.getElementById("floating-map-btn");
  if (floatingMapBtn && cfg.contact.mapUrl) {
    floatingMapBtn.href = cfg.contact.mapUrl;
  }

  setText("footer-address", cfg.contact.addressFull);
  const footerPhone = document.getElementById("footer-phone");
  const footerEmail = document.getElementById("footer-email");
  if (footerPhone) {
    footerPhone.textContent = cfg.contact.phoneDisplay;
    footerPhone.href = cfg.contact.phoneHref;
  }
  if (footerEmail) {
    footerEmail.textContent = cfg.contact.email;
    footerEmail.href = `mailto:${cfg.contact.email}`;
  }

  // Social links
  ["facebook", "twitter", "instagram", "linkedin"].forEach((key) => {
    const el = document.getElementById(`social-${key}`);
    if (!el) return;
    if (cfg.social[key]) {
      el.href = cfg.social[key];
    } else {
      el.style.display = "none";
    }
  });

  // Navigation Links
  setText("nav-cta-text", cfg.nav.ctaText);
  const navContainer = document.getElementById("nav-links");
  const mobileNavContainer = document.getElementById("mobile-nav-links");
  if (navContainer && mobileNavContainer) {
    const navHtml = cfg.nav.links
      .map(
        (link) =>
          `<a href="${link.href}" class="nav-link ${link.active ? "is-active" : ""}">${link.label}${
            link.hasPlus ? " +" : ""
          }</a>`
      )
      .join("");
    navContainer.innerHTML = navHtml;
    mobileNavContainer.innerHTML = navHtml;
  }

  /* --------------------------------------------------------------------------
     2. HYDRATE HERO SECTION
     -------------------------------------------------------------------------- */
  setText("hero-line-1", cfg.hero.line1Text);
  setText("hero-line-2", cfg.hero.line2Text);
  setText("hero-desc", cfg.hero.description);
  setText("hero-primary-text", cfg.hero.primaryBtnText);
  setText("hero-secondary-text", cfg.hero.secondaryBtnText);

  const heroSecondaryBtn = document.getElementById("hero-secondary-btn");
  if (heroSecondaryBtn) heroSecondaryBtn.href = cfg.hero.secondaryBtnHref;

  const heroImg = document.getElementById("hero-img");
  if (heroImg) {
    heroImg.src = cfg.hero.image;
    heroImg.alt = cfg.hero.imageAlt;
  }

  /* --------------------------------------------------------------------------
     3. HYDRATE SERVICES SECTION
     -------------------------------------------------------------------------- */
  setText("services-eyebrow", cfg.services.eyebrow);
  setText("services-heading", cfg.services.heading);
  setText("services-cta-text", cfg.services.ctaText);
  const servicesCta = document.getElementById("services-cta-btn");
  if (servicesCta) servicesCta.href = cfg.services.ctaHref;

  const servicesGrid = document.getElementById("services-grid");
  if (servicesGrid) {
    servicesGrid.innerHTML = cfg.services.items
      .map(
        (item, idx) => `
        <article class="service-card reveal-up" style="--delay: ${0.08 * (idx + 1)}s">
          <div class="service-card__head">
            <h3 class="service-card__title">${item.title}</h3>
            <p class="service-card__subtitle">${item.subtitle}</p>
          </div>
          <div class="service-card__media">
            <img src="${item.image}" alt="${item.title}" loading="lazy" width="380" height="240" />
          </div>
          <div class="service-card__body">
            <p>${item.description}</p>
            <button type="button" class="service-card__book" data-book-service="${item.title}">
              <span>Book Consultation</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      `
      )
      .join("");

    servicesGrid.querySelectorAll("[data-book-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scrollToBookingForm(btn.dataset.bookService);
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. HYDRATE ABOUT US & CIRCULAR STATS
     -------------------------------------------------------------------------- */
  setText("about-eyebrow", cfg.about.eyebrow);
  setText("about-heading", cfg.about.heading);
  const aboutImg = document.getElementById("about-img");
  if (aboutImg) {
    aboutImg.src = cfg.about.image;
    aboutImg.alt = cfg.about.imageAlt;
  }

  const aboutTabs = document.getElementById("about-tabs");
  if (aboutTabs) {
    aboutTabs.innerHTML = cfg.about.tabs
      .map(
        (tab, idx) => `
        <div class="mission-item ${idx === 0 ? "is-active" : ""}" data-tab-index="${idx}">
          <div class="mission-item__tab">${tab.label}</div>
          <h3 class="mission-item__title">— ${tab.title}</h3>
          <p class="mission-item__text">${tab.text}</p>
        </div>
      `
      )
      .join("");

    aboutTabs.querySelectorAll(".mission-item").forEach((item) => {
      item.addEventListener("click", () => {
        aboutTabs.querySelectorAll(".mission-item").forEach((el) => el.classList.remove("is-active"));
        item.classList.add("is-active");
      });
    });
  }

  const statsGrid = document.getElementById("stats-grid");
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  if (statsGrid) {
    statsGrid.innerHTML = cfg.stats
      .map((stat, idx) => {
        const targetOffset = circumference * (1 - stat.progressPercent / 100);
        return `
          <div class="stat-item reveal-up" style="--delay: ${0.08 * idx}s"
               data-stat-target="${stat.targetNumber}"
               data-stat-suffix="${stat.suffix}"
               data-ring-offset="${targetOffset}">
            <div class="stat-ring">
              <svg viewBox="0 0 126 126" aria-hidden="true">
                <circle class="stat-ring__track" cx="63" cy="63" r="${radius}"></circle>
                <circle
                  class="stat-ring__progress"
                  cx="63"
                  cy="63"
                  r="${radius}"
                  stroke-dasharray="${circumference}"
                  stroke-dashoffset="${circumference}"
                ></circle>
              </svg>
              <span class="stat-ring__value">${stat.value}</span>
            </div>
            <p class="stat-item__label">${stat.label}</p>
          </div>
        `;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
     5. HYDRATE BENTO IMAGE GALLERY & LIGHTBOX
     -------------------------------------------------------------------------- */
  setText("gallery-eyebrow", cfg.gallery.eyebrow);
  setText("gallery-heading", cfg.gallery.heading);

  const galleryGrid = document.getElementById("bento-gallery");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  if (galleryGrid && cfg.gallery.images.length >= 5) {
    const imgs = cfg.gallery.images;
    // Grid placement: [0] top-left, [2] center-tall, [3] top-right (+), [1] bottom-left, [4] bottom-right
    const ordered = [
      { img: imgs[0], cls: "" },
      { img: imgs[2], cls: "gallery-tile--tall" },
      { img: imgs[3], cls: "gallery-tile--plus" },
      { img: imgs[1], cls: "" },
      { img: imgs[4], cls: "" },
    ];

    galleryGrid.innerHTML = ordered
      .map(
        (tile, idx) => `
        <div class="gallery-tile ${tile.cls} reveal-scale" style="--delay: ${0.06 * idx}s" data-full-src="${tile.img.src}" data-full-alt="${tile.img.alt}">
          <img src="${tile.img.src}" alt="${tile.img.alt}" loading="lazy" />
        </div>
      `
      )
      .join("");

    galleryGrid.querySelectorAll(".gallery-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = tile.dataset.fullSrc;
        lightboxImg.alt = tile.dataset.fullAlt;
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });
  }

  if (lightbox && lightboxClose) {
    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    };
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
    });
  }

  /* --------------------------------------------------------------------------
     6. HYDRATE FAQ ACCORDION & BOOKING FORM
     -------------------------------------------------------------------------- */
  setText("faq-eyebrow", cfg.faq.eyebrow);
  setText("faq-heading", cfg.faq.heading);

  const faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.innerHTML = cfg.faq.items
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? "is-open" : ""}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0}">
            <span>${item.question}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>
          <div class="faq-answer">
            <div class="faq-answer__inner">
              <p>${item.answer}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    faqList.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".faq-item");
        const isOpen = parent.classList.contains("is-open");
        faqList.querySelectorAll(".faq-item").forEach((el) => {
          el.classList.remove("is-open");
          el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          parent.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // Treatment dropdown (Consultation Form)
  setText("booking-submit-text", cfg.bookingForm.submitBtnText);
  const treatmentSelect = document.getElementById("booking-treatment");

  if (treatmentSelect) {
    cfg.bookingForm.treatments.forEach((treatment) => {
      const opt = document.createElement("option");
      opt.value = treatment;
      opt.textContent = treatment;
      treatmentSelect.appendChild(opt);
    });
  }

  // Smooth scroll + highlight animation to the Appointment Booking Form
  const bookingSection = document.getElementById("appointment");
  const formCard = bookingSection?.querySelector(".form-card");
  const bookingNameInput = document.getElementById("booking-name");

  function scrollToBookingForm(preselectedTreatment) {
    if (preselectedTreatment && treatmentSelect) {
      const match = Array.from(treatmentSelect.options).find((opt) =>
        opt.value.toLowerCase().includes(preselectedTreatment.toLowerCase())
      );
      if (match) treatmentSelect.value = match.value;
    }

    const scrollTarget = formCard || bookingSection;
    if (scrollTarget) {
      const targetTop = scrollTarget.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }

    if (formCard) {
      formCard.classList.add("is-visible");
      formCard.classList.remove("is-highlighted");
      void formCard.offsetWidth; // Force reflow so animation replays on repeat clicks
      setTimeout(() => {
        formCard.classList.add("is-highlighted");
      }, 350);
    }

    if (bookingNameInput) {
      setTimeout(() => {
        bookingNameInput.focus({ preventScroll: true });
      }, 650);
    }
  }

  document.querySelectorAll('[data-scroll-booking], a[href="#appointment"]').forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToBookingForm();
    });
  });

  // Quick WhatsApp buttons (Floating WhatsApp FAB)
  document.querySelectorAll("[data-whatsapp-quick]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.open(buildWhatsAppUrl(cfg.whatsapp.quickBookingMessage), "_blank", "noopener");
    });
  });

  // Form submission -> Direct WhatsApp message
  const bookingForm = document.getElementById("whatsapp-booking-form");
  const bookingDateInput = document.getElementById("booking-date");
  if (bookingDateInput) {
    bookingDateInput.min = new Date().toISOString().split("T")[0];
  }

  const formError = document.getElementById("form-error");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("booking-name").value.trim();
      const email = document.getElementById("booking-email").value.trim();
      const phone = document.getElementById("booking-phone").value.trim();
      const treatment = document.getElementById("booking-treatment").value;
      const preferredDate = bookingDateInput ? bookingDateInput.value : "";
      const message = document.getElementById("booking-message").value.trim();
      const terms = document.getElementById("booking-terms").checked;

      if (!name || !treatment || !terms) {
        if (formError) {
          formError.textContent =
            "Please enter your Full Name, select a Treatment Type, and accept Terms & Conditions.";
          formError.hidden = false;
        }
        return;
      }

      if (formError) formError.hidden = true;

      const waText = [
        `*New Dental Appointment Request* (${cfg.brand.name})`,
        `• *Name:* ${name}`,
        `• *Treatment:* ${treatment}`,
        preferredDate ? `• *Preferred Date:* ${preferredDate}` : null,
        phone ? `• *Phone:* ${phone}` : null,
        email ? `• *Email:* ${email}` : null,
        message ? `• *Notes:* ${message}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      window.open(buildWhatsAppUrl(waText), "_blank", "noopener");
    });
  }

  /* --------------------------------------------------------------------------
     7. HYDRATE TESTIMONIALS SLIDER
     -------------------------------------------------------------------------- */
  setText("testimonials-eyebrow", cfg.testimonials.eyebrow);
  setText("testimonials-heading", cfg.testimonials.heading);

  const testimonialCard = document.getElementById("testimonial-card");
  let currentTestimonial = 0;

  const renderTestimonial = (index) => {
    if (!testimonialCard || !cfg.testimonials.items.length) return;
    const item = cfg.testimonials.items[index];
    testimonialCard.style.opacity = "0";
    setTimeout(() => {
      testimonialCard.innerHTML = `
        <img class="testimonial-card__avatar" src="${item.avatar}" alt="${item.name}" loading="lazy" />
        <div class="testimonial-card__content">
          <span class="testimonial-card__quote-mark" aria-hidden="true">”</span>
          <h3 class="testimonial-card__name">${item.name}</h3>
          <p class="testimonial-card__role">${item.role}</p>
          <p class="testimonial-card__quote">${item.quote}</p>
        </div>
      `;
      testimonialCard.style.opacity = "1";
    }, 160);
  };

  if (cfg.testimonials.items.length) {
    renderTestimonial(0);
    const prevBtn = document.getElementById("testimonial-prev");
    const nextBtn = document.getElementById("testimonial-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        currentTestimonial =
          (currentTestimonial - 1 + cfg.testimonials.items.length) %
          cfg.testimonials.items.length;
        renderTestimonial(currentTestimonial);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        currentTestimonial = (currentTestimonial + 1) % cfg.testimonials.items.length;
        renderTestimonial(currentTestimonial);
      });
    }
  }

  /* --------------------------------------------------------------------------
     8. HYDRATE BLOG, PARTNERS & FOOTER
     -------------------------------------------------------------------------- */
  setText("blog-eyebrow", cfg.blog.eyebrow);
  setText("blog-heading", cfg.blog.heading);
  setText("blog-cta-text", cfg.blog.ctaText);
  const blogCta = document.getElementById("blog-cta-btn");
  if (blogCta) blogCta.href = cfg.blog.ctaHref;

  const blogGrid = document.getElementById("blog-grid");
  if (blogGrid) {
    blogGrid.innerHTML = cfg.blog.posts
      .map(
        (post, idx) => `
        <article class="blog-card reveal-up" style="--delay: ${0.08 * (idx + 1)}s">
          <div class="blog-card__media">
            <img src="${post.image}" alt="${post.title}" loading="lazy" />
            <span class="blog-card__tag">${post.category}</span>
          </div>
          <p class="blog-card__meta">By ${post.author} / ${post.readTime}</p>
          <h3 class="blog-card__title">${post.title}</h3>
        </article>
      `
      )
      .join("");
  }

  const partnersGrid = document.getElementById("partners-grid");
  if (partnersGrid) {
    partnersGrid.innerHTML = cfg.partners
      .map(
        (partner) => `
        <div class="partner-card">
          <span class="partner-card__dot" aria-hidden="true"></span>
          <span>${partner}</span>
        </div>
      `
      )
      .join("");
  }

  // Footer columns
  setText("footer-pages-title", cfg.footer.pagesTitle);
  setText("footer-dentists-title", cfg.footer.dentistsTitle);
  setText("footer-schedule-title", cfg.footer.scheduleTitle);

  const pagesList = document.getElementById("footer-pages-list");
  if (pagesList) {
    pagesList.innerHTML = cfg.footer.pages
      .map((p) => `<li><a href="${p.href}">${p.label}</a></li>`)
      .join("");
  }

  const dentistsList = document.getElementById("footer-dentists-list");
  if (dentistsList) {
    dentistsList.innerHTML = cfg.footer.dentists
      .map((d) => `<li>${d}</li>`)
      .join("");
  }

  const scheduleList = document.getElementById("footer-schedule-list");
  if (scheduleList) {
    scheduleList.innerHTML = cfg.footer.schedule
      .map((s) => `<li>${s}</li>`)
      .join("");
  }

  /* --------------------------------------------------------------------------
     9. NAVBAR, MOBILE MENU & SCROLL/TEXT ANIMATIONS
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const searchJumpBtn = document.getElementById("search-jump-btn");

  window.addEventListener(
    "scroll",
    () => {
      if (navbar) {
        navbar.classList.toggle("is-scrolled", window.scrollY > 12);
      }
    },
    { passive: true }
  );

  // Hide navbar "Make Appointment" & "Call Now" while Hero button is visible; reveal with blur animation on scroll
  const heroPrimaryBtn = document.getElementById("hero-primary-btn");
  const mobileFloatingCta = document.getElementById("mobile-floating-cta");
  if (navbar && heroPrimaryBtn) {
    const heroBtnObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const shouldShow = !entry.isIntersecting && window.scrollY > 60;
          navbar.classList.toggle("show-nav-cta", shouldShow);
          if (mobileFloatingCta) {
            mobileFloatingCta.classList.toggle("is-visible", shouldShow);
          }
        });
      },
      { threshold: 0, rootMargin: "-78px 0px 0px 0px" }
    );
    heroBtnObserver.observe(heroPrimaryBtn);
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  if (searchJumpBtn) {
    searchJumpBtn.addEventListener("click", () => {
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // IntersectionObserver for scroll & text reveal animations
  const revealEls = document.querySelectorAll(
    ".reveal-text, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");

        // Animate circular stat ring & number count-up if stat-item
        if (entry.target.classList.contains("stat-item")) {
          const ring = entry.target.querySelector(".stat-ring__progress");
          const valEl = entry.target.querySelector(".stat-ring__value");
          const targetOffset = parseFloat(entry.target.dataset.ringOffset);
          const targetNum = parseInt(entry.target.dataset.statTarget, 10);
          const suffix = entry.target.dataset.statSuffix || "";

          if (ring && !Number.isNaN(targetOffset)) {
            requestAnimationFrame(() => {
              ring.style.strokeDashoffset = targetOffset;
            });
          }

          if (valEl && !Number.isNaN(targetNum)) {
            const duration = 1200;
            const start = performance.now();
            const tick = (now) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              valEl.textContent = `${Math.round(targetNum * eased)}${suffix}`;
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
});
