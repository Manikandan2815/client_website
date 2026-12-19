/* =========================================================
   Adv. Aarav Rathore — Portfolio
   Interactions: sticky navbar, mobile menu, smooth scrolling,
   reveal/counters, FAQ accordion, consultation form (WhatsApp),
   floating WhatsApp links, back-to-top
   ========================================================= */

/* ---------------------------------------------------------
   WhatsApp number — SINGLE PLACE TO CHANGE IT
   International format, digits only (no "+", spaces or dashes).
   Used by the consultation form, the "Chat on WhatsApp" button
   and the floating WhatsApp button. (Placeholder number)
   --------------------------------------------------------- */
var WHATSAPP_NUMBER = "919876543210";

(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("primary-nav");
  var body = document.body;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* -------------------------------------------------------
     1. Sticky navbar — add a shadow once the page scrolls
     ------------------------------------------------------- */
  var scrollQueued = false;

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    scrollQueued = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollQueued) {
        window.requestAnimationFrame(updateHeader);
        scrollQueued = true;
      }
    },
    { passive: true }
  );

  updateHeader();

  /* -------------------------------------------------------
     2. Mobile hamburger menu
     ------------------------------------------------------- */
  function isMenuOpen() {
    return body.classList.contains("nav-open");
  }

  function setMenu(open) {
    body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  navToggle.addEventListener("click", function () {
    setMenu(!isMenuOpen());
  });

  // Close the panel after choosing a link.
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMenu(false);
    }
  });

  // Close with Escape and return focus to the toggle.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      navToggle.focus();
    }
  });

  // Close when clicking anywhere outside the header.
  document.addEventListener("click", function (event) {
    if (isMenuOpen() && !event.target.closest(".site-header")) {
      setMenu(false);
    }
  });

  // Reset the menu if the viewport grows back to desktop size.
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 1024 && isMenuOpen()) {
      setMenu(false);
    }
  });

  /* -------------------------------------------------------
     3. Hero background photo with a safe fallback
     ------------------------------------------------------- */
  var hero = document.getElementById("home");
  var heroBg = new Image();

  // Only switch to the photo background once it really loads.
  // If images/hero-bg.jpg is missing, the gradient stays in place.
  heroBg.onload = function () {
    hero.classList.add("has-hero-bg");
  };
  heroBg.onerror = function () {
    hero.classList.remove("has-hero-bg");
  };
  heroBg.src = "images/hero-bg.jpg";

  /* -------------------------------------------------------
     4. Smooth scrolling with a sticky-header offset
     ------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var hash = link.getAttribute("href");

      if (!hash || hash === "#") {
        return;
      }

      var target = document.querySelector(hash);

      // Sections are added in later steps; ignore links that point nowhere yet.
      if (!target) {
        event.preventDefault();
        return;
      }

      event.preventDefault();

      var top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });

      // Move keyboard focus to the section for accessibility.
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  /* -------------------------------------------------------
     4b. WhatsApp links — all built from WHATSAPP_NUMBER
     ------------------------------------------------------- */
  function whatsappUrl(text) {
    var base = "https://wa.me/" + WHATSAPP_NUMBER;
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }

  // "Chat on WhatsApp" button + floating WhatsApp button.
  document.querySelectorAll("[data-whatsapp]").forEach(function (link) {
    link.setAttribute("href", whatsappUrl(link.getAttribute("data-whatsapp")));
  });

  /* -------------------------------------------------------
     5. Consultation form -> validation + WhatsApp handoff
     ------------------------------------------------------- */
  var form = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");
  var dateInput = document.getElementById("cf-date");

  if (form) {
    // Helpers -------------------------------------------------
    function pad2(n) {
      return (n < 10 ? "0" : "") + n;
    }

    function todayISO() {
      var now = new Date();
      return now.getFullYear() + "-" + pad2(now.getMonth() + 1) + "-" + pad2(now.getDate());
    }

    // "2026-12-25" -> "25 Dec 2026"
    function formatDate(value) {
      var parts = value.split("-");
      var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      var monthIndex = Number(parts[1]) - 1;

      if (parts.length !== 3 || isNaN(monthIndex) || !months[monthIndex]) {
        return value;
      }

      return String(Number(parts[2])) + " " + months[monthIndex] + " " + parts[0];
    }

    if (dateInput) {
      dateInput.min = todayISO();
    }

    // Each field: input, its error element and a validator that returns
    // an error message (or "" when the value is valid).
    var fields = [
      {
        input: form.elements.name,
        error: document.getElementById("cf-name-error"),
        validate: function (value) {
          if (!value) {
            return "Please enter your full name.";
          }
          if (value.length < 2) {
            return "Please enter your full name (at least 2 characters).";
          }
          return "";
        }
      },
      {
        input: form.elements.phone,
        error: document.getElementById("cf-phone-error"),
        validate: function (value, input) {
          if (!value) {
            return "Please enter your phone number.";
          }

          var digits = input.value.replace(/\D/g, "");

          // Accept an optional +91 / 91 country code before the 10 digits.
          if (digits.length === 12 && digits.indexOf("91") === 0) {
            digits = digits.slice(2);
          }

          if (!/^\d{10}$/.test(digits)) {
            return "Please enter a valid 10-digit phone number.";
          }
          return "";
        }
      },
      {
        input: form.elements.email,
        error: document.getElementById("cf-email-error"),
        validate: function (value) {
          if (!value) {
            return "Please enter your email address.";
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
            return "Please enter a valid email address (e.g. name@example.com).";
          }
          return "";
        }
      },
      {
        input: form.elements.practice,
        error: document.getElementById("cf-practice-error"),
        validate: function (value) {
          return value ? "" : "Please select a practice area.";
        }
      },
      {
        input: form.elements.date,
        error: document.getElementById("cf-date-error"),
        validate: function (value) {
          if (!value) {
            return "Please choose a preferred date.";
          }
          if (value < todayISO()) {
            return "Please choose today or a later date.";
          }
          return "";
        }
      },
      {
        input: form.elements.message,
        error: document.getElementById("cf-message-error"),
        validate: function (value) {
          return value ? "" : "Please briefly describe your matter.";
        }
      },
      {
        input: form.elements.consent,
        error: document.getElementById("cf-consent-error"),
        validate: function (value, input) {
          return input.checked ? "" : "Please confirm that you understand this form is not a legal engagement.";
        }
      }
    ];

    function fieldValue(field) {
      return field.input.type === "checkbox" ? "" : field.input.value.trim();
    }

    function setFieldState(field, message) {
      var wrap = field.input.closest(".form-field");

      if (field.error) {
        field.error.textContent = message;
      }
      if (wrap) {
        wrap.classList.toggle("is-invalid", Boolean(message));
      }
      field.input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function validateField(field) {
      var message = field.validate(fieldValue(field), field.input);
      setFieldState(field, message);
      return message === "";
    }

    // Once a field is marked invalid, re-check it as the visitor fixes it
    // so the error message disappears immediately.
    fields.forEach(function (field) {
      function revalidate() {
        var wrap = field.input.closest(".form-field");
        if (wrap && wrap.classList.contains("is-invalid")) {
          validateField(field);
        }
      }

      field.input.addEventListener("input", revalidate);
      field.input.addEventListener("change", revalidate);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;

      fields.forEach(function (field) {
        if (!validateField(field) && !firstInvalid) {
          firstInvalid = field.input;
        }
      });

      if (firstInvalid) {
        formStatus.textContent = "Please correct the highlighted fields and try again.";
        formStatus.className = "form-status is-error";
        firstInvalid.focus();
        return;
      }

      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var email = form.elements.email.value.trim();
      var practice = form.elements.practice.value;
      var date = form.elements.date.value;
      var message = form.elements.message.value.trim();

      var text = [
        "New consultation request",
        "",
        "Full Name: " + name,
        "Phone: " + phone,
        "Email: " + email,
        "Practice Area: " + practice,
        "Preferred Date: " + formatDate(date),
        "Message: " + message
      ].join("\n");

      var url = whatsappUrl(text);
      var opened = window.open(url, "_blank");

      if (opened) {
        opened.opener = null;
      } else {
        // Pop-up blocked: open WhatsApp in this tab instead.
        window.location.href = url;
      }

      formStatus.textContent =
        "Thank you, " + name + ". Your message is ready in WhatsApp — press Send there to reach our chambers.";
      formStatus.className = "form-status is-success";
    });
  }

  /* -------------------------------------------------------
     6. Active nav link on scroll
     ------------------------------------------------------- */
  var sectionIds = ["home", "about", "practice-areas", "experience", "insights", "faq", "contact"];
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));
  var activeQueued = false;

  function updateActiveLink() {
    var offset = header.offsetHeight + 120;
    var currentId = "home";

    sections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      var isCurrent = link.getAttribute("href") === "#" + currentId;
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    activeQueued = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!activeQueued) {
        window.requestAnimationFrame(updateActiveLink);
        activeQueued = true;
      }
    },
    { passive: true }
  );

  updateActiveLink();

  /* -------------------------------------------------------
     7. About section: fade-in reveal + count-up counters
     ------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  var counters = document.getElementById("about-counters");
  var counterNums = counters ? counters.querySelectorAll(".counter__num") : [];

  // Count a number up from 0 to its target with an ease-out curve.
  function animateCounter(el, target) {
    if (reduceMotion.matches) {
      el.textContent = String(target);
      return;
    }

    var duration = 1400;
    var startTime = null;

    function tick(now) {
      if (startTime === null) {
        startTime = now;
      }
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    }

    window.requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    // Fade/slide elements in once, the first time they enter the viewport.
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // run only once
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });

    // Start the counters once the navy strip scrolls into view.
    if (counters) {
      var countersObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) {
              return;
            }
            counterNums.forEach(function (num) {
              animateCounter(num, Number(num.getAttribute("data-count")) || 0);
            });
            observer.unobserve(entry.target); // run only once
          });
        },
        { threshold: 0.35 }
      );

      countersObserver.observe(counters);
    }
  } else {
    // Fallback when IntersectionObserver is unavailable: show everything at once.
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
    counterNums.forEach(function (num) {
      num.textContent = num.getAttribute("data-count");
    });
  }

  /* -------------------------------------------------------
     8. FAQ accordion — one answer open at a time
     ------------------------------------------------------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));

  function setFaqItem(item, open) {
    var trigger = item.querySelector(".faq-item__trigger");
    var panel = item.querySelector(".faq-item__panel");

    if (!trigger || !panel) {
      return;
    }

    item.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
  }

  faqItems.forEach(function (item) {
    var trigger = item.querySelector(".faq-item__trigger");

    if (!trigger) {
      return;
    }

    // Enter and Space on a <button> both fire "click", so keyboard users are covered.
    trigger.addEventListener("click", function () {
      var willOpen = trigger.getAttribute("aria-expanded") !== "true";

      faqItems.forEach(function (other) {
        setFaqItem(other, other === item && willOpen);
      });
    });
  });

  /* -------------------------------------------------------
     9. Back to top button
     ------------------------------------------------------- */
  var backToTop = document.getElementById("back-to-top");

  if (backToTop) {
    var topQueued = false;

    function updateBackToTop() {
      backToTop.classList.toggle("is-visible", window.scrollY > 600);
      topQueued = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!topQueued) {
          window.requestAnimationFrame(updateBackToTop);
          topQueued = true;
        }
      },
      { passive: true }
    );

    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    });

    updateBackToTop();
  }
})();
