/* =========================================================
   Kiseru Orphanage Centre — interaction layer
   Vanilla ES6; Bootstrap is used only for the responsive menu.
   ========================================================= */

(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const backToTop = document.querySelector(".back-to-top");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* Sticky navigation, compact shadow and unobtrusive back-to-top button */
  const updateScrolledState = () => {
    const scrolled = window.scrollY > 22;
    if (header && !header.classList.contains("header-light")) {
      header.classList.toggle("is-scrolled", scrolled);
    }
    if (backToTop) backToTop.classList.toggle("show", window.scrollY > 520);
  };
  updateScrolledState();
  window.addEventListener("scroll", updateScrolledState, { passive: true });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* Close Bootstrap's mobile menu after a navigation choice */
  const navCollapse = document.querySelector(".navbar-collapse");
  document
    .querySelectorAll(
      ".navbar-collapse a.nav-link, .navbar-collapse .dropdown-item",
    )
    .forEach((link) => {
      link.addEventListener("click", () => {
        if (
          navCollapse &&
          navCollapse.classList.contains("show") &&
          window.bootstrap
        ) {
          window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });

  /* Premium homepage hero slider: image and message transition together */
  const heroSlider = document.querySelector("[data-hero-slider]");
  if (heroSlider) {
    const slides = Array.from(heroSlider.querySelectorAll("[data-hero-slide]"));
    const dots = Array.from(heroSlider.querySelectorAll("[data-hero-dot]"));
    const copy = heroSlider.querySelector("[data-hero-copy]");
    const kicker = heroSlider.querySelector(".hero-kicker");
    const heading = heroSlider.querySelector("#hero-heading");
    const lead = heroSlider.querySelector(".hero-lead");
    const trustItems = Array.from(
      heroSlider.querySelectorAll(".hero-trust-item"),
    );
    const slideMessages = [
      {
        kicker: "",
        title: "Hope Begins Here",
        lead: "Care, learning and opportunity for vulnerable children in Dumila.",
        points: ["", "", ""],
      },
      {
        kicker: "",
        title: "Together For Children",
        lead: "Community support that helps every child feel valued.",
        points: ["", "", ""],
      },
      {
        kicker: "",
        title: "Learning Opens Doors",
        lead: "Education support builds confidence for the future.",
        points: ["", "", ""],
      },
      {
        kicker: "",
        title: "Dignity In Care",
        lead: "Practical support for children, families and the wider community.",
        points: ["", "", ""],
      },
      {
        kicker: "",
        title: "Rooted In Dumila",
        lead: "A local centre creating space for hope to grow.",
        points: ["", "", ""],
      },
    ];
    const pointIcons = ["bi-heart-fill", "bi-mortarboard-fill", "bi-stars"];
    let activeIndex = 0;
    let timer = null;
    let touchStartX = 0;

    const updateMessage = () => {
      const message = slideMessages[activeIndex] || slideMessages[0];
      if (kicker) kicker.textContent = message.kicker;
      if (heading) heading.innerHTML = message.title;
      if (lead) lead.textContent = message.lead;
      trustItems.forEach((item, itemIndex) => {
        item.innerHTML = `<i aria-hidden="true" class="bi ${pointIcons[itemIndex] || "bi-check-circle"}"></i>${message.points[itemIndex] || "Kiseru care"}`;
      });
    };

    const animateMessage = () => {
      if (!copy || reduceMotion) return;
      copy.classList.remove("hero-copy-animate");
      window.requestAnimationFrame(() =>
        copy.classList.add("hero-copy-animate"),
      );
    };

    const setSlide = (index, userInitiated = false) => {
      if (!slides.length) return;
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("is-active", slideIndex === activeIndex);
      });
      dots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeIndex;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-current", isActive ? "true" : "false");
      });
      updateMessage();
      animateMessage();
      if (userInitiated) restartSlider();
    };

    const startSlider = () => {
      if (reduceMotion || slides.length < 2) return;
      timer = window.setInterval(() => setSlide(activeIndex + 1), 6200);
    };
    const stopSlider = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };
    const restartSlider = () => {
      stopSlider();
      startSlider();
    };

    updateMessage();
    dots.forEach((dot) => {
      dot.addEventListener("click", () =>
        setSlide(Number(dot.dataset.heroDot || 0), true),
      );
    });
    heroSlider.addEventListener("mouseenter", stopSlider);
    heroSlider.addEventListener("mouseleave", startSlider);
    heroSlider.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true },
    );
    heroSlider.addEventListener(
      "touchend",
      (event) => {
        const delta = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) > 45)
          setSlide(activeIndex + (delta < 0 ? 1 : -1), true);
      },
      { passive: true },
    );
    startSlider();
  }

  /* Respectful, low-key scroll reveal animations */
  const revealItems = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px" },
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* A gentle hero parallax, intentionally disabled for reduced-motion visitors */
  const parallaxHeroImages = document.querySelectorAll(
    ".hero-media img, .hero-slide img",
  );
  if (parallaxHeroImages.length && !reduceMotion) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        window.requestAnimationFrame(() => {
          const offset = Math.min(window.scrollY * 0.1, 58);
          parallaxHeroImages.forEach((image) => {
            image.style.setProperty("--hero-parallax", `${offset}px`);
          });
          ticking = false;
        });
        ticking = true;
      },
      { passive: true },
    );
  }

  /* Animate only the factual, page-framework counters once they are seen */
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (counter) => {
    const target = Number(counter.dataset.count || 0);
    const suffix = counter.dataset.suffix || "";
    const start = performance.now();
    const duration = 950;
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(update);
    };
    window.requestAnimationFrame(update);
  };
  if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((counter) => counterObserver.observe(counter));
  }

  /* Program card disclosure buttons */
  document.querySelectorAll("[data-program-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".program-detail-card");
      if (!card) return;
      const expanded = card.classList.toggle("expanded");
      button.setAttribute("aria-expanded", String(expanded));
      const label = button.querySelector("span");
      if (label) label.textContent = expanded ? "Show less" : "Read more";
    });
  });

  /* Donation choices prefill the giving enquiry form without implying payment */
  const donationSelect = document.querySelector("#donation-designation");
  document.querySelectorAll("[data-donation-choice]").forEach((option) => {
    option.addEventListener("click", () => {
      document.querySelectorAll("[data-donation-choice]").forEach((card) => {
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
      });
      option.classList.add("selected");
      option.setAttribute("aria-pressed", "true");
      if (donationSelect) donationSelect.value = option.dataset.donationChoice;
      document.querySelector("#giving-form")?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "center",
      });
    });
  });

  /* Static-site form acknowledgement. Forms do not pretend to send data. */
  document.querySelectorAll("form[data-static-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        form.reportValidity();
        return;
      }
      const message = form.querySelector(".form-message");
      if (message) {
        message.classList.add("show");
        message.setAttribute("tabindex", "-1");
        message.focus();
      }
      form.classList.add("was-validated");
    });
  });

  /* Gallery filters + accessible lightweight lightbox */
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const filterButtons = document.querySelectorAll("[data-filter]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      galleryItems.forEach((item) => {
        const categories = (item.dataset.category || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        item.classList.toggle("is-hidden", !matches);
      });
    });
  });

  const lightbox = document.querySelector("#gallery-lightbox");
  if (lightbox) {
    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeButton = lightbox.querySelector(".lightbox-close");
    const previousButton = lightbox.querySelector(".lightbox-prev");
    const nextButton = lightbox.querySelector(".lightbox-next");
    let currentIndex = 0;
    let triggerElement = null;

    const visibleCards = () =>
      Array.from(
        document.querySelectorAll(
          ".gallery-item:not(.is-hidden) .gallery-card",
        ),
      );
    const showImage = (index) => {
      const cards = visibleCards();
      if (!cards.length) return;
      currentIndex = (index + cards.length) % cards.length;
      const card = cards[currentIndex];
      const image = card.querySelector("img");
      lightboxImage.src = card.dataset.full || image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = card.dataset.caption || image.alt;
    };
    const openLightbox = (card) => {
      const cards = visibleCards();
      triggerElement = card;
      currentIndex = Math.max(0, cards.indexOf(card));
      showImage(currentIndex);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    };
    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      triggerElement?.focus();
    };

    document.querySelectorAll(".gallery-card").forEach((card) => {
      card.addEventListener("click", () => openLightbox(card));
    });
    closeButton.addEventListener("click", closeLightbox);
    previousButton.addEventListener("click", () => showImage(currentIndex - 1));
    nextButton.addEventListener("click", () => showImage(currentIndex + 1));
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showImage(currentIndex - 1);
      if (event.key === "ArrowRight") showImage(currentIndex + 1);
    });
  }

  /* Keep the copyright current */
  document.querySelectorAll("[data-year]").forEach((item) => {
    item.textContent = new Date().getFullYear();
  });
})();
