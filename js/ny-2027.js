/* ==========================================================================
   NEMO Hotel Resort & SPA — New Year 2027 Landing Page Scripts
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  var header = document.getElementById("siteHeader");
  var menuOpenBtn = document.getElementById("menuOpenBtn");
  var menuCloseBtn = document.getElementById("menuCloseBtn");
  var menuDrawer = document.getElementById("menuDrawer");
  var menuBackdrop = document.getElementById("menuBackdrop");
  var contactsBtn = document.getElementById("contactsBtn");
  var contactsMenu = document.getElementById("contactsMenu");
  var langBtn = document.getElementById("langBtn");
  var langMenu = document.getElementById("langMenu");
  var heroBookingForm = document.getElementById("heroBookingForm");
  var checkInInput = document.getElementById("checkInDate");
  var checkOutInput = document.getElementById("checkOutDate");
  var guestsSelect = document.getElementById("guestsSelect");
  var summaryCheckIn = document.getElementById("summaryCheckIn");
  var summaryCheckOut = document.getElementById("summaryCheckOut");
  var summaryGuests = document.getElementById("summaryGuests");
  var bookingExternalLink = document.getElementById("bookingExternalLink");
  var presetBtns = Array.prototype.slice.call(document.querySelectorAll(".booking-preset-btn"));

  /* ------------------------------------------------------------------
     1. Sticky Header State
     ------------------------------------------------------------------ */
  function updateHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  /* ------------------------------------------------------------------
     2. Slide-out Menu Drawer
     ------------------------------------------------------------------ */
  function openDrawer() {
    if (!menuDrawer || !menuBackdrop) return;
    menuDrawer.classList.add("is-open");
    menuBackdrop.classList.add("is-open");
    menuDrawer.setAttribute("aria-hidden", "false");
    if (menuOpenBtn) menuOpenBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (menuCloseBtn) menuCloseBtn.focus();
  }

  function closeDrawer() {
    if (!menuDrawer || !menuBackdrop) return;
    menuDrawer.classList.remove("is-open");
    menuBackdrop.classList.remove("is-open");
    menuDrawer.setAttribute("aria-hidden", "true");
    if (menuOpenBtn) menuOpenBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener("click", openDrawer);
  if (menuCloseBtn) menuCloseBtn.addEventListener("click", closeDrawer);
  if (menuBackdrop) menuBackdrop.addEventListener("click", closeDrawer);

  if (menuDrawer) {
    menuDrawer.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }

  /* ------------------------------------------------------------------
     3. Header Dropdowns (Contacts & Language)
     ------------------------------------------------------------------ */
  function closeDropdowns() {
    if (contactsMenu) contactsMenu.classList.remove("is-open");
    if (contactsBtn) contactsBtn.setAttribute("aria-expanded", "false");
    if (langMenu) langMenu.classList.remove("is-open");
    if (langBtn) langBtn.setAttribute("aria-expanded", "false");
  }

  if (contactsBtn && contactsMenu) {
    contactsBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !contactsMenu.classList.contains("is-open");
      closeDropdowns();
      if (willOpen) {
        contactsMenu.classList.add("is-open");
        contactsBtn.setAttribute("aria-expanded", "true");
      }
    });
  }

  if (langBtn && langMenu) {
    langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !langMenu.classList.contains("is-open");
      closeDropdowns();
      if (willOpen) {
        langMenu.classList.add("is-open");
        langBtn.setAttribute("aria-expanded", "true");
      }
    });
  }

  document.addEventListener("click", function (e) {
    if (
      contactsMenu &&
      contactsMenu.classList.contains("is-open") &&
      !contactsMenu.contains(e.target) &&
      e.target !== contactsBtn
    ) {
      closeDropdowns();
    }
    if (
      langMenu &&
      langMenu.classList.contains("is-open") &&
      !langMenu.contains(e.target) &&
      e.target !== langBtn
    ) {
      closeDropdowns();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDrawer();
      closeDropdowns();
    }
  });

  /* ------------------------------------------------------------------
     4. Sticky Subnav Active Link Tracking
     ------------------------------------------------------------------ */
  var subnavLinks = Array.prototype.slice.call(document.querySelectorAll(".ny-subnav__link"));
  var trackedSections = subnavLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var targetHref = "#" + entry.target.id;
            subnavLinks.forEach(function (lnk) {
              var active = lnk.getAttribute("href") === targetHref;
              lnk.classList.toggle("is-active", active);
              if (active) {
                lnk.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
              }
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    trackedSections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------
     5. Hero Booking Bar & Preset Dates -> Live Summary Sync
     ------------------------------------------------------------------ */
  function formatUaDate(iso) {
    if (!iso || iso.indexOf("-") === -1) return iso || "";
    var p = iso.split("-");
    return p[2] + "." + p[1] + "." + p[0];
  }

  function syncBookingSummary() {
    var checkIn = checkInInput ? checkInInput.value : "2026-12-25";
    var checkOut = checkOutInput ? checkOutInput.value : "2027-01-03";
    var guestsText =
      guestsSelect && guestsSelect.selectedIndex >= 0
        ? guestsSelect.options[guestsSelect.selectedIndex].text
        : "2 дорослих";

    if (summaryCheckIn) summaryCheckIn.textContent = formatUaDate(checkIn);
    if (summaryCheckOut) summaryCheckOut.textContent = formatUaDate(checkOut);
    if (summaryGuests) summaryGuests.textContent = guestsText;

    if (bookingExternalLink) {
      bookingExternalLink.setAttribute(
        "href",
        "https://odessa.nemohotels.com/#booking"
      );
    }

    presetBtns.forEach(function (btn) {
      var match =
        btn.getAttribute("data-checkin") === checkIn &&
        btn.getAttribute("data-checkout") === checkOut;
      btn.classList.toggle("is-active", match);
    });
  }

  if (checkInInput) checkInInput.addEventListener("change", syncBookingSummary);
  if (checkOutInput) checkOutInput.addEventListener("change", syncBookingSummary);
  if (guestsSelect) guestsSelect.addEventListener("change", syncBookingSummary);

  presetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var ci = btn.getAttribute("data-checkin");
      var co = btn.getAttribute("data-checkout");
      if (checkInInput && ci) checkInInput.value = ci;
      if (checkOutInput && co) checkOutInput.value = co;
      syncBookingSummary();
    });
  });

  syncBookingSummary();

  if (heroBookingForm) {
    heroBookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      syncBookingSummary();
      var bookingEl = document.getElementById("bookingWidgetBox") || document.getElementById("booking");
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  /* ------------------------------------------------------------------
     6. Progressive Scroll Reveal (safe fallback for reduced motion)
     ------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
})();
