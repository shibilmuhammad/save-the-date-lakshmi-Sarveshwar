(() => {
  "use strict";

  const config = window.INVITATION_CONFIG;
  if (!config) return;

  // =========================================================================
  // SVG ICON TEMPLATES (UI & Event Motifs)
  // =========================================================================
  const EVENT_ICONS = {
    temple: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3v2" />
        <path d="M8 8l4-3 4 3" />
        <path d="M6 12h12" />
        <path d="M7 12v8M17 12v8M10.5 12v8M13.5 12v8" />
        <path d="M4 20h16" />
      </svg>
    `,
    garland: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 7c2.5 5 5 8 7 8s4.5-3 7-8" />
        <path d="M4 9c2.8 6.8 5.6 10.5 8 10.5S17.2 15.8 20 9" />
        <circle cx="12" cy="15" r="1.4" fill="currentColor" />
        <circle cx="8" cy="11.5" r="1" fill="currentColor" />
        <circle cx="16" cy="11.5" r="1" fill="currentColor" />
      </svg>
    `,
    lantern: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2v3" />
        <path d="M8 5h8" />
        <path d="M7 9c0-2.2 2.2-4 5-4s5 1.8 5 4v5c0 2.4-2.2 4-5 4s-5-1.6-5-4V9Z" />
        <path d="M12 9v5" />
        <path d="M10 18v3h4v-3" />
      </svg>
    `,
  };

  const PIN_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  `;

  const DIRECTIONS_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
    </svg>
  `;

  // =========================================================================
  // SITE-WIDE BACKGROUND AUDIO CONTROLLER (MP3 playback across all sections)
  // =========================================================================
  class SiteAudioController {
    constructor(audioEl) {
      this.audio = audioEl;
      this.isPlaying = false;
    }

    async start() {
      if (!this.audio || !this.audio.src) return false;
      try {
        await this.audio.play();
        this.isPlaying = !this.audio.paused;
        return this.isPlaying;
      } catch (_) {
        this.isPlaying = false;
        return false;
      }
    }

    stop() {
      if (!this.audio) return;
      this.audio.pause();
      this.isPlaying = false;
    }
  }

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // =========================================================================
  // HYDRATE CONTENT FROM CENTRAL CONFIG (batched with DocumentFragments)
  // =========================================================================
  function populateContent() {
    document.title = config.couple.pageTitle;

    // Intro video (metadata first so poster renders immediately; full buffer after load)
    const videoEl = document.getElementById("intro-video");
    const webmSource = document.getElementById("intro-video-webm");
    const mp4Source = document.getElementById("intro-video-mp4");

    if (videoEl) {
      videoEl.muted = true;
      videoEl.volume = 0;
      videoEl.setAttribute("poster", encodeURI(config.intro.posterSrc));
      if (webmSource && config.intro.webmSrc) webmSource.src = encodeURI(config.intro.webmSrc);
      if (mp4Source) mp4Source.src = encodeURI(config.intro.videoSrc);
    }

    // Site-wide background MP3 audio (deferred until user taps to open)
    const bgAudioEl = document.getElementById("bg-music");
    if (bgAudioEl && config.audio && config.audio.src) {
      bgAudioEl.src = encodeURI(config.audio.src);
      bgAudioEl.volume = typeof config.audio.volume === "number" ? config.audio.volume : 0.75;
    }

    setText("tap-to-open-label", config.intro.buttonLabel);
    setText("tap-indicator-text", config.intro.hintLabel);

    // Hero section
    setText("hero-pretitle", config.hero.preTitle);
    setText("hero-subtitle", config.hero.subtitle);
    const portraitImg = document.getElementById("hero-portrait-img");
    if (portraitImg) {
      portraitImg.src = encodeURI(config.hero.portraitSrc);
      portraitImg.alt = config.hero.portraitAlt;
    }

    const heroNamesEl = document.getElementById("hero-names");
    if (heroNamesEl) {
      const frag = document.createDocumentFragment();
      const p1 = document.createElement("span");
      p1.className = "name-word";
      p1.textContent = config.couple.partnerOne;

      const amp = document.createElement("span");
      amp.className = "name-amp";
      amp.textContent = "&";

      const p2 = document.createElement("span");
      p2.className = "name-word";
      p2.textContent = config.couple.partnerTwo;

      frag.append(p1, amp, p2);
      heroNamesEl.textContent = "";
      heroNamesEl.appendChild(frag);
    }

    setText("hero-date", config.hero.dateText);
    setText("hero-day", config.hero.dayText);
    setText("scroll-down-label", config.hero.scrollLabel);

    // Save the Date
    setText("save-date-heading", config.saveTheDate.heading);
    setText("save-date-month", config.saveTheDate.monthYear);
    setText("save-date-number", config.saveTheDate.dayNumber);
    setText("save-date-day", config.saveTheDate.weekday);

    // Story
    setText("story-heading", config.story.heading);
    const storyBox = document.getElementById("story-paragraphs");
    if (storyBox) {
      const frag = document.createDocumentFragment();
      config.story.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        frag.appendChild(p);
      });
      storyBox.textContent = "";
      storyBox.appendChild(frag);
    }

    // Gallery
    setText("gallery-heading", config.gallery.heading);
    setText("gallery-subtitle", config.gallery.subtitle);
    renderGallerySlides();

    // Events
    setText("events-eyebrow", config.events.eyebrow);
    setText("events-heading", config.events.heading);
    renderEventCards();

    // RSVP
    if (config.rsvp) {
      setText("rsvp-eyebrow", config.rsvp.eyebrow);
      setText("rsvp-heading", config.rsvp.heading);
      setText("rsvp-subtitle", config.rsvp.subtitle);
      setText("rsvp-name-label", config.rsvp.nameLabel);
      setText("rsvp-guests-label", config.rsvp.guestCountLabel);
      setText("rsvp-attendance-label", config.rsvp.attendanceLabel);
      setText("rsvp-accept-label", config.rsvp.acceptLabel);
      setText("rsvp-decline-label", config.rsvp.declineLabel);
      setText("rsvp-note-label", config.rsvp.noteLabel);
      setText("rsvp-submit-label", config.rsvp.submitLabel);

      const nameInput = document.getElementById("rsvp-name");
      const noteInput = document.getElementById("rsvp-note");
      if (nameInput && config.rsvp.namePlaceholder) nameInput.placeholder = config.rsvp.namePlaceholder;
      if (noteInput && config.rsvp.notePlaceholder) noteInput.placeholder = config.rsvp.notePlaceholder;
    }

    // Closing
    const closingMsg = document.getElementById("closing-message");
    if (closingMsg) {
      closingMsg.textContent = `“${config.closing.message}”`;
    }
    setText("closing-signoff", config.closing.signOff);
    setText("closing-names", config.closing.names);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  // =========================================================================
  // GALLERY SLIDER (with smooth auto-slide + swipe/arrow/dot controls)
  // =========================================================================
  let currentSlide = 0;
  let galleryAutoTimer = null;
  let isGalleryVisible = false;
  let isGalleryPaused = false;

  function clearGalleryAutoPlay() {
    if (galleryAutoTimer) {
      window.clearTimeout(galleryAutoTimer);
      galleryAutoTimer = null;
    }
  }

  function scheduleGalleryAutoPlay() {
    clearGalleryAutoPlay();
    const interval = Number(config.gallery.autoPlayIntervalMs) || 0;
    if (
      interval <= 0 ||
      config.gallery.slides.length < 2 ||
      !isGalleryVisible ||
      isGalleryPaused ||
      document.hidden ||
      prefersReducedMotion
    ) {
      return;
    }
    galleryAutoTimer = window.setTimeout(() => {
      goToSlide(currentSlide + 1);
    }, interval);
  }

  function renderGallerySlides() {
    const track = document.getElementById("gallery-track");
    const dotsWrap = document.getElementById("gallery-dots");
    if (!track || !dotsWrap) return;

    const slideFrag = document.createDocumentFragment();
    const dotFrag = document.createDocumentFragment();

    config.gallery.slides.forEach((slide, idx) => {
      const figure = document.createElement("figure");
      figure.className = idx === 0 ? "gallery-slide is-active" : "gallery-slide";
      figure.setAttribute("aria-hidden", idx === 0 ? "false" : "true");

      const img = document.createElement("img");
      img.className = "gallery-slide-img";
      img.src = encodeURI(slide.src);
      img.alt = slide.alt || `${config.couple.displayNames} photo ${idx + 1}`;
      img.decoding = "async";
      img.loading = "lazy";
      if (slide.objectPosition) {
        img.style.objectPosition = slide.objectPosition;
      }

      figure.appendChild(img);
      slideFrag.appendChild(figure);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = idx === 0 ? "gallery-dot is-active" : "gallery-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      dot.setAttribute("aria-label", `View photo ${idx + 1} of ${config.gallery.slides.length}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotFrag.appendChild(dot);
    });

    track.textContent = "";
    dotsWrap.textContent = "";
    track.appendChild(slideFrag);
    dotsWrap.appendChild(dotFrag);

    updateGalleryCounter();
  }

  function goToSlide(index) {
    const total = config.gallery.slides.length;
    if (!total) return;

    currentSlide = ((index % total) + total) % total;

    const track = document.getElementById("gallery-track");
    const slides = track ? Array.from(track.children) : [];
    const dots = Array.from(document.querySelectorAll("#gallery-dots .gallery-dot"));

    if (track) {
      track.style.transform = `translate3d(-${currentSlide * 100}%, 0, 0)`;
    }

    slides.forEach((slide, idx) => {
      const active = idx === currentSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });

    dots.forEach((dot, idx) => {
      const active = idx === currentSlide;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });

    // Pre-warm next slide ahead of auto-advance so transitions stay seamless
    const nextIdx = (currentSlide + 1) % total;
    const nextImg = slides[nextIdx] ? slides[nextIdx].querySelector("img") : null;
    if (nextImg && nextImg.loading === "lazy") {
      nextImg.loading = "eager";
    }

    updateGalleryCounter();
    scheduleGalleryAutoPlay();
  }

  function updateGalleryCounter() {
    const counter = document.getElementById("gallery-counter");
    if (!counter) return;
    const total = String(config.gallery.slides.length).padStart(2, "0");
    const current = String(currentSlide + 1).padStart(2, "0");
    counter.textContent = `${current} / ${total}`;
  }

  function initGalleryControls() {
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    const viewport = document.getElementById("gallery-viewport");
    const track = document.getElementById("gallery-track");

    if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

    if (!viewport || !track) return;

    // Keyboard support
    viewport.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToSlide(currentSlide - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToSlide(currentSlide + 1);
      }
    });

    // Touch / pointer swipe gestures
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let isSwiping = false;

    viewport.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        deltaX = 0;
        isSwiping = true;
        isGalleryPaused = true;
        clearGalleryAutoPlay();
        track.classList.add("is-dragging");
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchmove",
      (e) => {
        if (!isSwiping || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;

        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dx) < 12) {
          // Vertical scroll gesture takes precedence
          return;
        }

        deltaX = dx;
        const width = viewport.clientWidth || 1;
        const offsetPct = (deltaX / width) * 100;
        track.style.transform = `translate3d(${-currentSlide * 100 + offsetPct}%, 0, 0)`;
      },
      { passive: true }
    );

    const finishSwipe = () => {
      if (!isSwiping) return;
      isSwiping = false;
      isGalleryPaused = false;
      track.classList.remove("is-dragging");

      const threshold = Math.min(54, (viewport.clientWidth || 300) * 0.16);
      if (deltaX < -threshold) {
        goToSlide(currentSlide + 1);
      } else if (deltaX > threshold) {
        goToSlide(currentSlide - 1);
      } else {
        goToSlide(currentSlide);
      }
      deltaX = 0;
    };

    viewport.addEventListener("touchend", finishSwipe, { passive: true });
    viewport.addEventListener("touchcancel", finishSwipe, { passive: true });

    // Pause auto-slide while hovered or focused, resume on leave
    const gallerySection = document.getElementById("memory-lane");
    if (gallerySection) {
      gallerySection.addEventListener("mouseenter", () => {
        isGalleryPaused = true;
        clearGalleryAutoPlay();
      });
      gallerySection.addEventListener("mouseleave", () => {
        isGalleryPaused = false;
        scheduleGalleryAutoPlay();
      });
      gallerySection.addEventListener("focusin", () => {
        isGalleryPaused = true;
        clearGalleryAutoPlay();
      });
      gallerySection.addEventListener("focusout", () => {
        isGalleryPaused = false;
        scheduleGalleryAutoPlay();
      });

      if ("IntersectionObserver" in window) {
        const galleryObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              isGalleryVisible = entry.isIntersecting;
              if (isGalleryVisible) {
                const firstImg = track.querySelector("img");
                if (firstImg && firstImg.loading === "lazy") firstImg.loading = "eager";
                scheduleGalleryAutoPlay();
              } else {
                clearGalleryAutoPlay();
              }
            });
          },
          { threshold: 0.25 }
        );
        galleryObserver.observe(gallerySection);
      } else {
        isGalleryVisible = true;
        scheduleGalleryAutoPlay();
      }
    }
  }

  // =========================================================================
  // EVENT CARDS & LOCATION MODAL
  // =========================================================================
  let lastFocusedTrigger = null;

  function renderEventCards() {
    const list = document.getElementById("events-list");
    if (!list) return;
    const frag = document.createDocumentFragment();

    config.events.items.forEach((ev) => {
      const card = document.createElement("article");
      card.className = `event-card event-card--${ev.theme || "sunrise"}`;

      const iconWrap = document.createElement("div");
      iconWrap.className = "event-icon-badge";
      iconWrap.innerHTML = EVENT_ICONS[ev.icon] || EVENT_ICONS.temple;

      const title = document.createElement("h3");
      title.className = "event-title";
      title.textContent = ev.title;

      const meta = document.createElement("div");
      meta.className = "event-meta-list";

      const dateRow = document.createElement("p");
      dateRow.className = "event-meta-row";
      dateRow.innerHTML = `<strong>${escapeHtml(ev.date)}</strong> &middot; ${escapeHtml(ev.day)}`;

      const timeRow = document.createElement("p");
      timeRow.className = "event-meta-row";
      const timeSpan = document.createElement("span");
      timeSpan.className = "event-time";
      timeSpan.textContent = ev.time;
      timeRow.appendChild(timeSpan);

      meta.append(dateRow, timeRow);

      if (ev.subTime) {
        const subTimeRow = document.createElement("p");
        subTimeRow.className = "event-meta-row event-subtime";
        subTimeRow.textContent = ev.subTime;
        meta.appendChild(subTimeRow);
      }

      const venue = document.createElement("p");
      venue.className = "event-venue";
      venue.textContent = ev.venue;

      card.append(iconWrap, title, meta, venue);

      if (Array.isArray(ev.addressLines) && ev.addressLines.length > 0) {
        const addr = document.createElement("p");
        addr.className = "event-address";
        addr.innerHTML = ev.addressLines.map(escapeHtml).join("<br>");
        card.appendChild(addr);
      }

      const ctaWrap = document.createElement("div");
      ctaWrap.className = "event-cta-wrap";

      if (ev.mapUrl && ev.mapUrl.trim() !== "") {
        const isViewLocation = (ev.actionLabel || "").toLowerCase().includes("location");
        const link = document.createElement("a");
        link.className = isViewLocation ? "event-cta-btn" : "event-cta-btn event-cta-btn--primary";
        link.href = ev.mapUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const iconSvg = isViewLocation ? PIN_ICON : DIRECTIONS_ICON;
        link.innerHTML = `${iconSvg}<span>${escapeHtml(ev.actionLabel || "Get Directions")}</span>`;
        ctaWrap.appendChild(link);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "event-cta-btn";
        btn.innerHTML = `${PIN_ICON}<span>${escapeHtml(ev.actionLabel || "View Location")}</span>`;
        btn.addEventListener("click", () => openLocationModal(ev, btn));
        ctaWrap.appendChild(btn);
      }

      card.appendChild(ctaWrap);
      frag.appendChild(card);
    });

    list.textContent = "";
    list.appendChild(frag);
  }

  function openLocationModal(ev, triggerEl) {
    const modal = document.getElementById("location-modal");
    if (!modal) return;

    lastFocusedTrigger = triggerEl || null;

    setText("location-modal-eyebrow", `${ev.date} · ${ev.day}`);
    setText("location-modal-title", ev.title);
    setText("location-modal-datetime", ev.time);
    setText("location-modal-venue", ev.venue);

    const addrEl = document.getElementById("location-modal-address");
    if (addrEl) {
      if (ev.addressLines && ev.addressLines.length > 0) {
        addrEl.textContent = ev.addressLines.join("\n");
        addrEl.hidden = false;
      } else {
        addrEl.textContent = "";
        addrEl.hidden = true;
      }
    }

    const copyBtn = document.getElementById("copy-venue-btn");
    if (copyBtn) {
      const copyLabel = copyBtn.querySelector("span");
      if (copyLabel) copyLabel.textContent = "Copy Venue";
      copyBtn.onclick = async () => {
        const fullText = [ev.venue, ...(ev.addressLines || [])].join("\n");
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(fullText);
          }
          if (copyLabel) {
            copyLabel.textContent = "Copied!";
            window.setTimeout(() => {
              copyLabel.textContent = "Copy Venue";
            }, 1800);
          }
        } catch (_) {
          if (copyLabel) copyLabel.textContent = ev.venue;
        }
      };
    }

    modal.hidden = false;
    const closeBtn = modal.querySelector(".location-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLocationModal() {
    const modal = document.getElementById("location-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function initLocationModal() {
    const modal = document.getElementById("location-modal");
    if (!modal) return;

    modal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeLocationModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeLocationModal();
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // CONTINUOUS FALLING LEAVES ANIMATION
  // =========================================================================
  function initFloatingBotanicals() {
    const container = document.getElementById("floating-botanicals");
    if (!container || prefersReducedMotion) return;

    const leafSvg = `
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.5 4.5C12.5 5 7 9.5 5 17.5C12.5 16 17.5 11.5 19.5 4.5ZM8.2 14.5C10.5 11.8 13.4 9.5 16.5 7.8" stroke="currentColor" stroke-width="0.9" fill-opacity="0.78" />
      </svg>
    `;

    const leaves = [
      { x: "5%", size: 15, dur: 14, delay: 1.2, sway: 24, rot: 12, opacity: 0.56, color: "rgba(116, 134, 86, 0.58)" },
      { x: "13%", size: 12, dur: 17, delay: 7.4, sway: -22, rot: 45, opacity: 0.48, color: "rgba(154, 168, 124, 0.62)" },
      { x: "21%", size: 17, dur: 13, delay: 4.1, sway: 28, rot: -20, opacity: 0.54, color: "rgba(104, 116, 81, 0.52)" },
      { x: "29%", size: 13, dur: 18, delay: 11.5, sway: -26, rot: 70, opacity: 0.46, color: "rgba(140, 156, 108, 0.58)" },
      { x: "37%", size: 16, dur: 15, delay: 2.8, sway: 22, rot: -35, opacity: 0.5, color: "rgba(124, 140, 94, 0.54)" },
      { x: "45%", size: 11, dur: 19, delay: 9.6, sway: -20, rot: 25, opacity: 0.44, color: "rgba(165, 173, 139, 0.65)" },
      { x: "54%", size: 18, dur: 14, delay: 5.7, sway: 30, rot: -15, opacity: 0.55, color: "rgba(104, 116, 81, 0.5)" },
      { x: "62%", size: 13, dur: 16, delay: 0.5, sway: -25, rot: 55, opacity: 0.48, color: "rgba(146, 160, 116, 0.6)" },
      { x: "70%", size: 16, dur: 13.5, delay: 8.2, sway: 24, rot: -42, opacity: 0.52, color: "rgba(116, 134, 86, 0.56)" },
      { x: "78%", size: 12, dur: 18.5, delay: 3.4, sway: -28, rot: 18, opacity: 0.45, color: "rgba(165, 173, 139, 0.62)" },
      { x: "86%", size: 17, dur: 15.5, delay: 10.8, sway: 20, rot: -28, opacity: 0.54, color: "rgba(104, 116, 81, 0.52)" },
      { x: "93%", size: 14, dur: 16.5, delay: 6.1, sway: -22, rot: 38, opacity: 0.5, color: "rgba(136, 152, 104, 0.58)" },
    ];

    const frag = document.createDocumentFragment();
    leaves.forEach((leaf) => {
      const el = document.createElement("span");
      el.className = "botanical-particle botanical-particle--leaf";
      el.style.setProperty("--x", leaf.x);
      el.style.setProperty("--size", `${leaf.size}px`);
      el.style.setProperty("--dur", `${leaf.dur}s`);
      el.style.setProperty("--delay", `-${leaf.delay}s`);
      el.style.setProperty("--sway", `${leaf.sway}px`);
      el.style.setProperty("--rot-start", `${leaf.rot}deg`);
      el.style.setProperty("--max-opacity", String(leaf.opacity));
      el.style.setProperty("--leaf-color", leaf.color);
      el.innerHTML = leafSvg;
      frag.appendChild(el);
    });
    container.appendChild(frag);
  }

  // =========================================================================
  // SAVE THE DATE ENTRANCE & LAYERED CANVAS CONFETTI BURST (triggers once)
  // =========================================================================
  function initSaveDateAnimations() {
    const section = document.getElementById("save-the-date");
    const card = document.getElementById("save-date-card");
    if (!section || !card) return;

    let hasTriggered = false;

    function triggerConfettiSequence() {
      if (prefersReducedMotion) return;

      const host = section.querySelector(".section-inner") || section;

      const palette = [
        { bg: "#C6A36A", stroke: null },                   // champagne gold
        { bg: "#D7BA84", stroke: null },                   // soft gold
        { bg: "#DFD2B8", stroke: null },                   // warm beige
        { bg: "#E8DEC8", stroke: null },                   // light warm beige
        { bg: "#A5AD8B", stroke: null },                   // muted sage green
        { bg: "#B8C39E", stroke: null },                   // pale sage green
        { bg: "#E8B4A6", stroke: null },                   // soft blush pink
        { bg: "#F0C9BE", stroke: null },                   // delicate blush pink
        { bg: "#FAF6EA", stroke: "rgba(198,163,106,0.4)" }, // ivory
      ];

      // Two canvas layers for depth: behind card (z:1) and in front of card (z:10)
      const backCanvas = document.createElement("canvas");
      backCanvas.className = "confetti-canvas confetti-canvas--back";
      backCanvas.setAttribute("aria-hidden", "true");

      const frontCanvas = document.createElement("canvas");
      frontCanvas.className = "confetti-canvas confetti-canvas--front";
      frontCanvas.setAttribute("aria-hidden", "true");

      host.append(backCanvas, frontCanvas);

      const backCtx = backCanvas.getContext("2d");
      const frontCtx = frontCanvas.getContext("2d");
      if (!backCtx || !frontCtx) {
        backCanvas.remove();
        frontCanvas.remove();
        return;
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      let cssW = 1;
      let cssH = 1;

      function syncCanvasSize() {
        const rect = frontCanvas.getBoundingClientRect();
        cssW = Math.max(1, Math.round(rect.width));
        cssH = Math.max(1, Math.round(rect.height));
        [backCanvas, frontCanvas].forEach((c) => {
          c.width = cssW * dpr;
          c.height = cssH * dpr;
        });
        backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      syncCanvasSize();

      const particles = [];
      let rafId = null;
      let lastTime = 0;

      // 6 celebratory bursts staggered across ~3.4s, fading naturally over ~5.5s
      const burstSchedule = [
        { delay: 500, count: 42, spreadScale: 1.05 },
        { delay: 1020, count: 36, spreadScale: 1.0 },
        { delay: 1560, count: 34, spreadScale: 0.96 },
        { delay: 2140, count: 34, spreadScale: 1.02 },
        { delay: 2740, count: 32, spreadScale: 0.94 },
        { delay: 3360, count: 30, spreadScale: 0.9 },
      ];
      let scheduledBurstsLeft = burstSchedule.length;

      function spawnBurst(count, spreadScale) {
        const cardRect = card.getBoundingClientRect();
        const layerRect = frontCanvas.getBoundingClientRect();
        if (cardRect.width === 0 || layerRect.width === 0) return;

        if (Math.round(layerRect.width) !== cssW || Math.round(layerRect.height) !== cssH) {
          syncCanvasSize();
        }

        const cx = cardRect.left + cardRect.width / 2 - layerRect.left;
        const cy = cardRect.top + cardRect.height / 2 - layerRect.top;

        for (let i = 0; i < count; i++) {
          const shapeRoll = i % 5;
          let shape = "rect";
          let w = 7 + Math.random() * 4;
          let h = 3 + Math.random() * 1.8;

          if (shapeRoll === 1) {
            shape = "square";
            w = 4.5 + Math.random() * 2.2;
            h = w;
          } else if (shapeRoll === 2 || shapeRoll === 4) {
            shape = "petal";
            w = 6.5 + Math.random() * 3;
            h = 3.8 + Math.random() * 2;
          }

          const swatch = palette[Math.floor(Math.random() * palette.length)];
          const isBack = Math.random() < 0.35;
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
          const speed = (185 + Math.random() * 255) * spreadScale;
          const startOffsetX = (Math.random() - 0.5) * cardRect.width * 0.72;
          const startOffsetY = (Math.random() - 0.5) * cardRect.height * 0.62;

          particles.push({
            isBack,
            shape,
            w,
            h,
            bg: swatch.bg,
            stroke: swatch.stroke,
            x: cx + startOffsetX,
            y: cy + startOffsetY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - (90 + Math.random() * 90),
            gravity: 230 + Math.random() * 105,
            drag: 0.24 + Math.random() * 0.14,
            swayAmp: 12 + Math.random() * 22,
            swayFreq: 2.2 + Math.random() * 2.8,
            swayPhase: Math.random() * Math.PI * 2,
            rot: (Math.random() * 360 * Math.PI) / 180,
            vRot: ((Math.random() - 0.5) * 460 * Math.PI) / 180,
            maxOpacity: isBack ? 0.78 : 0.94,
            age: 0,
            life: 1.85 + Math.random() * 0.85,
          });
        }

        if (!rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      }

      function drawParticle(ctx, p, opacity) {
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.bg;

        if (p.shape === "petal") {
          ctx.beginPath();
          ctx.moveTo(-p.w * 0.5, 0);
          ctx.quadraticCurveTo(0, -p.h * 0.75, p.w * 0.5, 0);
          ctx.quadraticCurveTo(0, p.h * 0.75, -p.w * 0.5, 0);
          ctx.fill();
          if (p.stroke) {
            ctx.strokeStyle = p.stroke;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        } else {
          ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
          if (p.stroke) {
            ctx.strokeStyle = p.stroke;
            ctx.lineWidth = 0.8;
            ctx.strokeRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
          }
        }

        ctx.restore();
      }

      function cleanupLayersIfDone() {
        if (scheduledBurstsLeft <= 0 && particles.length === 0) {
          backCanvas.remove();
          frontCanvas.remove();
        }
      }

      function tick(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        backCtx.clearRect(0, 0, cssW, cssH);
        frontCtx.clearRect(0, 0, cssW, cssH);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.age += dt;
          if (p.age >= p.life) {
            particles.splice(i, 1);
            continue;
          }

          const frameDrag = Math.pow(p.drag, dt);
          p.vx *= frameDrag;
          p.vy = p.vy * frameDrag + p.gravity * dt;

          const flutterVx = Math.cos(p.age * p.swayFreq + p.swayPhase) * p.swayAmp;
          p.x += (p.vx + flutterVx) * dt;
          p.y += p.vy * dt;
          p.rot += p.vRot * dt;

          const progress = p.age / p.life;
          let opacity = p.maxOpacity;
          if (progress > 0.55) {
            const fadeT = (progress - 0.55) / 0.45;
            opacity = p.maxOpacity * Math.pow(Math.max(0, 1 - fadeT), 1.4);
          }

          drawParticle(p.isBack ? backCtx : frontCtx, p, opacity);
        }

        if (particles.length > 0) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = null;
          cleanupLayersIfDone();
        }
      }

      burstSchedule.forEach((burst) => {
        window.setTimeout(() => {
          scheduledBurstsLeft -= 1;
          spawnBurst(burst.count, burst.spreadScale);
          cleanupLayersIfDone();
        }, burst.delay);
      });
    }

    function enterOnce() {
      if (hasTriggered) return;
      hasTriggered = true;
      section.classList.add("is-entered");
      triggerConfettiSequence();
    }

    function startObserving() {
      if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        enterOnce();
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasTriggered) {
              enterOnce();
              observer.unobserve(section);
            }
          });
        },
        {
          threshold: 0.25,
          rootMargin: "0px 0px -24px 0px",
        }
      );

      observer.observe(section);
    }

    if (document.body.classList.contains("is-opened")) {
      startObserving();
    } else {
      window.addEventListener("invitation:opened", startObserving, { once: true });
    }
  }

  // =========================================================================
  // SCROLL REVEAL OBSERVER
  // =========================================================================
  function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll(".reveal-on-scroll"));
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // =========================================================================
  // OPENING VIDEO + REVEAL + SOUND CONTROLLER
  // =========================================================================
  function initIntroController() {
    const overlay = document.getElementById("intro-overlay");
    const video = document.getElementById("intro-video");
    const tapBtn = document.getElementById("tap-to-open-btn");
    const introSoundBtn = document.getElementById("intro-sound-btn");
    const mainMusicBtn = document.getElementById("music-toggle");
    const mainInvitation = document.getElementById("main-invitation");
    const replayBtn = document.getElementById("replay-intro-btn");

    const bgAudioEl = document.getElementById("bg-music");
    const siteAudio = new SiteAudioController(bgAudioEl);

    let hasStarted = false;
    let hasRevealed = false;
    let userWantsSound = true;
    let safetyTimer = null;

    // Attach scroll-blocking listeners ONLY while the intro is locked,
    // then remove them so mobile browser scrolling stays 100% off-main-thread
    const blockScroll = (e) => {
      if (document.body.classList.contains("is-locked")) {
        e.preventDefault();
      }
    };

    function setScrollLock(locked) {
      if (locked) {
        document.body.classList.add("is-locked");
        window.addEventListener("touchmove", blockScroll, { passive: false });
        window.addEventListener("wheel", blockScroll, { passive: false });
      } else {
        document.body.classList.remove("is-locked");
        window.removeEventListener("touchmove", blockScroll, { passive: false });
        window.removeEventListener("wheel", blockScroll, { passive: false });
      }
    }

    setScrollLock(true);

    // Upgrade video buffering after initial screen settles
    window.addEventListener(
      "load",
      () => {
        if (video && video.preload !== "auto") {
          video.preload = "auto";
        }
      },
      { once: true }
    );

    function updateSoundButtons() {
      const playing = Boolean(bgAudioEl && !bgAudioEl.paused);
      siteAudio.isPlaying = playing;
      if (introSoundBtn) {
        introSoundBtn.setAttribute("aria-pressed", playing ? "true" : "false");
      }
      if (mainMusicBtn) {
        mainMusicBtn.setAttribute("aria-pressed", playing ? "true" : "false");
        const label = document.getElementById("music-toggle-label");
        if (label) {
          label.textContent = playing ? "MUSIC ON" : "MUSIC OFF";
        }
      }
    }

    if (bgAudioEl) {
      bgAudioEl.addEventListener("play", updateSoundButtons);
      bgAudioEl.addEventListener("pause", updateSoundButtons);
    }

    function revealMainInvitation() {
      if (hasRevealed) return;
      hasRevealed = true;

      if (safetyTimer) {
        window.clearTimeout(safetyTimer);
        safetyTimer = null;
      }

      if (introSoundBtn) introSoundBtn.classList.add("is-hidden");

      // Curtain gently closes & opens into the luminous ivory Hero
      if (overlay) {
        overlay.classList.add("is-curtain-closing");
      }

      window.setTimeout(() => {
        window.scrollTo(0, 0);
        setScrollLock(false);
        document.body.classList.add("is-opened");
        if (mainInvitation) mainInvitation.setAttribute("aria-hidden", "false");
        window.dispatchEvent(new CustomEvent("invitation:opened"));

        if (overlay) {
          overlay.classList.remove("is-curtain-closing");
          overlay.classList.add("is-revealing");
        }

        if (mainMusicBtn) {
          mainMusicBtn.classList.remove("is-hidden");
        }

        updateSoundButtons();

        window.setTimeout(() => {
          if (overlay) overlay.classList.add("is-hidden");
        }, 1150);
      }, 420);
    }

    async function startOpeningVideo() {
      if (hasStarted) {
        // Resume if somehow paused before finishing
        if (video.paused && !video.ended && !hasRevealed) {
          video.muted = true;
          await video.play().catch(() => revealMainInvitation());
        }
        return;
      }

      hasStarted = true;
      if (overlay) overlay.classList.add("is-playing");
      if (introSoundBtn) introSoundBtn.classList.remove("is-hidden");

      if (video.ended || (video.duration && video.currentTime >= video.duration - 0.15)) {
        video.currentTime = 0;
      }

      // Pre-decode Hero image in background during the 8s intro so reveal has 0ms decode hitch
      const portraitImg = document.getElementById("hero-portrait-img");
      if (portraitImg) {
        portraitImg.loading = "eager";
        if (typeof portraitImg.decode === "function") {
          portraitImg.decode().catch(() => {});
        }
      }

      // Always keep video audio muted; play the supplied MP3 across the entire site
      video.muted = true;
      video.volume = 0;

      if (userWantsSound) {
        siteAudio.start().then(updateSoundButtons);
      }

      try {
        await video.play();
      } catch (_) {
        revealMainInvitation();
        return;
      }

      updateSoundButtons();

      // Safety ceiling in case browser misses 'ended' event on slow streams
      safetyTimer = window.setTimeout(() => {
        if (!hasRevealed) {
          revealMainInvitation();
        }
      }, 12000);
    }

    if (overlay) {
      let touchStartX = 0;
      let touchStartY = 0;

      overlay.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 1) {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
          }
        },
        { passive: true }
      );

      overlay.addEventListener(
        "touchend",
        (e) => {
          if (e.target.closest("#intro-sound-btn")) return;
          if (e.changedTouches.length !== 1) return;
          const dx = Math.abs(e.changedTouches[0].clientX - touchStartX);
          const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
          if (dx < 24 && dy < 24) {
            e.preventDefault();
            startOpeningVideo();
          }
        },
        { passive: false }
      );

      overlay.addEventListener("click", (e) => {
        if (e.target.closest("#intro-sound-btn")) return;
        startOpeningVideo();
      });
    } else if (tapBtn) {
      tapBtn.addEventListener("click", startOpeningVideo);
    }

    if (video) {
      video.addEventListener("ended", () => {
        revealMainInvitation();
      });

      video.addEventListener("timeupdate", () => {
        if (
          hasStarted &&
          !hasRevealed &&
          Number.isFinite(video.duration) &&
          video.duration > 1 &&
          video.currentTime >= video.duration - 0.08
        ) {
          revealMainInvitation();
        }
      });

      video.addEventListener("error", () => {
        if (hasStarted && !hasRevealed) {
          revealMainInvitation();
        }
      });
    }

    async function toggleSiteMusic() {
      if (siteAudio.isPlaying) {
        userWantsSound = false;
        siteAudio.stop();
      } else {
        userWantsSound = true;
        await siteAudio.start();
      }
      updateSoundButtons();
    }

    if (introSoundBtn) {
      introSoundBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSiteMusic();
      });
    }

    if (mainMusicBtn) {
      mainMusicBtn.addEventListener("click", toggleSiteMusic);
    }

    // Pause audio, video, falling leaves, and gallery timer cleanly when tab/app is hidden
    document.addEventListener("visibilitychange", () => {
      document.body.classList.toggle("is-page-hidden", document.hidden);
      if (document.hidden) {
        clearGalleryAutoPlay();
        if (siteAudio.isPlaying) {
          siteAudio.stop();
          updateSoundButtons();
        }
        if (video && !video.paused && !hasRevealed) {
          video.pause();
        }
      } else {
        scheduleGalleryAutoPlay();
      }
    });

    // Optional Replay Opening from closing footer
    if (replayBtn && overlay && video) {
      replayBtn.addEventListener("click", () => {
        hasStarted = false;
        hasRevealed = false;
        window.scrollTo({ top: 0, behavior: "instant" });

        document.body.classList.remove("is-opened");
        setScrollLock(true);
        if (mainInvitation) mainInvitation.setAttribute("aria-hidden", "true");
        if (mainMusicBtn) mainMusicBtn.classList.add("is-hidden");

        overlay.classList.remove("is-hidden", "is-revealing", "is-curtain-closing", "is-playing");
        video.pause();
        video.muted = true;
        video.currentTime = 0;

        startOpeningVideo();
      });
    }
  }

  // =========================================================================
  // RSVP SUBMISSION CONTROLLER (Resend Serverless API + FormSubmit Fallback)
  // =========================================================================
  function initRsvpForm() {
    const form = document.getElementById("rsvp-form");
    const submitBtn = document.getElementById("rsvp-submit-btn");
    const submitLabel = document.getElementById("rsvp-submit-label");
    const errorEl = document.getElementById("rsvp-error");
    const successEl = document.getElementById("rsvp-success");
    const successMsgEl = document.getElementById("rsvp-success-msg");
    const resetBtn = document.getElementById("rsvp-reset-btn");
    if (!form || !submitBtn) return;

    const defaultSubmitText = (config.rsvp && config.rsvp.submitLabel) || "SEND RSVP";
    const endpoint = (config.rsvp && config.rsvp.endpoint) || "/api/rsvp";
    const fallbackEmail = (config.rsvp && config.rsvp.fallbackEmail) || "laxmeshankar@gmail.com";
    const guestsField = document.getElementById("rsvp-guests-field");
    const guestsSelect = document.getElementById("rsvp-guests");

    function syncGuestCountState() {
      if (!guestsField || !guestsSelect) return;
      const isDeclining = form.elements.attendance.value === "declining";
      guestsSelect.disabled = isDeclining;
      guestsField.classList.toggle("is-disabled", isDeclining);
    }

    form.querySelectorAll('input[name="attendance"]').forEach((radio) => {
      radio.addEventListener("change", syncGuestCountState);
    });
    syncGuestCountState();

    function showError(msg) {
      if (!errorEl) return;
      errorEl.textContent = msg;
      errorEl.hidden = false;
    }

    function clearError() {
      if (!errorEl) return;
      errorEl.textContent = "";
      errorEl.hidden = true;
    }

    async function submitViaFormSubmit(payload) {
      const isAttending = payload.attendance === "attending";
      const attendanceText = isAttending ? "Joyfully accepts" : "Regretfully declines";
      const guestCountText = isAttending ? `${payload.guestCount} guest(s)` : "0 (Declined)";
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(fallbackEmail)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: isAttending
            ? `RSVP: ${payload.name} joyfully accepts (${guestCountText})`
            : `RSVP: ${payload.name} regretfully declines`,
          _captcha: "false",
          _template: "table",
          Couple: config.couple.displayNames,
          "Full Name": payload.name,
          Response: attendanceText,
          "Guests Count": guestCountText,
          Note: payload.note || "No message provided",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || (data.success !== true && data.success !== "true")) {
        throw new Error(data.message || "Unable to send RSVP right now.");
      }
      return {
        success: true,
        message: isAttending
          ? "Thank you! We're so excited to celebrate with you."
          : "Thank you for letting us know. Your warm wishes mean so much to us.",
      };
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearError();

      const name = String(form.elements.name.value || "").trim();
      const attendance = form.elements.attendance.value === "declining" ? "declining" : "attending";
      const rawCount = parseInt(form.elements.guestCount ? form.elements.guestCount.value : "1", 10);
      const guestCount = attendance === "attending" ? Math.max(1, Math.min(10, rawCount || 1)) : 0;
      const note = String(form.elements.note.value || "").trim();

      if (name.length < 2) {
        showError("Please enter your full name (at least 2 characters).");
        form.elements.name.focus();
        return;
      }

      submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = "SENDING...";

      const payload = {
        name,
        attendance,
        guestCount,
        note,
        timestamp: new Date().toISOString(),
      };

      try {
        let data = null;
        let usedFallback = false;

        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          });

          // If static host has no /api/rsvp function (404/405/501), fall back cleanly to FormSubmit AJAX
          if (res.status === 404 || res.status === 405 || res.status === 501) {
            usedFallback = true;
            data = await submitViaFormSubmit(payload);
          } else {
            data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success) {
              throw new Error(data.error || "Unable to send RSVP. Please try again.");
            }
          }
        } catch (primaryErr) {
          if (!usedFallback && primaryErr && primaryErr.name === "TypeError") {
            data = await submitViaFormSubmit(payload);
          } else {
            throw primaryErr;
          }
        }

        if (successMsgEl && data && data.message) {
          successMsgEl.textContent = data.message;
        }
        form.hidden = true;
        if (successEl) successEl.hidden = false;
      } catch (err) {
        showError((err && err.message) || "Unable to send RSVP right now. Please try again.");
      } finally {
        submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = defaultSubmitText;
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        syncGuestCountState();
        clearError();
        if (successEl) successEl.hidden = true;
        form.hidden = false;
      });
    }
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    populateContent();
    initGalleryControls();
    initLocationModal();
    initFloatingBotanicals();
    initSaveDateAnimations();
    initScrollReveal();
    initRsvpForm();
    initIntroController();
  });
})();
