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

  // =========================================================================
  // HYDRATE CONTENT FROM CENTRAL CONFIG
  // =========================================================================
  function populateContent() {
    document.title = config.couple.pageTitle;

    // Intro video & button
    const videoEl = document.getElementById("intro-video");
    const primarySource = document.getElementById("intro-video-primary");
    const fallbackSource = document.getElementById("intro-video-fallback");

    if (videoEl) {
      videoEl.muted = true;
      videoEl.volume = 0;
      videoEl.setAttribute("poster", encodeURI(config.intro.posterSrc));
      if (primarySource) primarySource.src = encodeURI(config.intro.videoSrc);
      if (fallbackSource) fallbackSource.src = encodeURI(config.intro.fallbackVideoSrc);
      videoEl.load();
    }

    // Site-wide background MP3 audio
    const bgAudioEl = document.getElementById("bg-music");
    if (bgAudioEl && config.audio && config.audio.src) {
      bgAudioEl.src = encodeURI(config.audio.src);
      bgAudioEl.volume = typeof config.audio.volume === "number" ? config.audio.volume : 0.75;
      bgAudioEl.load();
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
      heroNamesEl.innerHTML = "";
      const p1 = document.createElement("span");
      p1.className = "name-word";
      p1.textContent = config.couple.partnerOne;

      const amp = document.createElement("span");
      amp.className = "name-amp";
      amp.textContent = "&";

      const p2 = document.createElement("span");
      p2.className = "name-word";
      p2.textContent = config.couple.partnerTwo;

      heroNamesEl.append(p1, amp, p2);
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
      storyBox.innerHTML = "";
      config.story.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        storyBox.appendChild(p);
      });
    }

    // Gallery
    setText("gallery-heading", config.gallery.heading);
    setText("gallery-subtitle", config.gallery.subtitle);
    renderGallerySlides();

    // Events
    setText("events-eyebrow", config.events.eyebrow);
    setText("events-heading", config.events.heading);
    renderEventCards();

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
  // GALLERY SLIDER
  // =========================================================================
  let currentSlide = 0;

  function renderGallerySlides() {
    const track = document.getElementById("gallery-track");
    const dotsWrap = document.getElementById("gallery-dots");
    if (!track || !dotsWrap) return;

    track.innerHTML = "";
    dotsWrap.innerHTML = "";

    config.gallery.slides.forEach((slide, idx) => {
      const figure = document.createElement("figure");
      figure.className = idx === 0 ? "gallery-slide is-active" : "gallery-slide";
      figure.setAttribute("aria-hidden", idx === 0 ? "false" : "true");

      const img = document.createElement("img");
      img.className = "gallery-slide-img";
      img.src = encodeURI(slide.src);
      img.alt = slide.alt || `${config.couple.displayNames} photo ${idx + 1}`;
      img.decoding = "async";
      img.loading = idx === 0 ? "eager" : "lazy";
      if (slide.objectPosition) {
        img.style.objectPosition = slide.objectPosition;
      }

      figure.appendChild(img);
      track.appendChild(figure);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = idx === 0 ? "gallery-dot is-active" : "gallery-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      dot.setAttribute("aria-label", `View photo ${idx + 1} of ${config.gallery.slides.length}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotsWrap.appendChild(dot);
    });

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

    updateGalleryCounter();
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
  }

  // =========================================================================
  // EVENT CARDS & LOCATION MODAL
  // =========================================================================
  let lastFocusedTrigger = null;

  function renderEventCards() {
    const list = document.getElementById("events-list");
    if (!list) return;
    list.innerHTML = "";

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
        const link = document.createElement("a");
        link.className = "event-cta-btn event-cta-btn--primary";
        link.href = ev.mapUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.innerHTML = `${DIRECTIONS_ICON}<span>${escapeHtml(ev.actionLabel || "Get Directions")}</span>`;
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
      list.appendChild(card);
    });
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
  // FLOATING BOTANICAL LEAVES & CHAMPAGNE PARTICLES
  // =========================================================================
  function initFloatingBotanicals() {
    const container = document.getElementById("floating-botanicals");
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const leafSvg = `
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.5 4.5C12.5 5 7 9.5 5 17.5C12.5 16 17.5 11.5 19.5 4.5ZM8.2 14.5C10.5 11.8 13.4 9.5 16.5 7.8" stroke="currentColor" stroke-width="0.9" fill-opacity="0.72" />
      </svg>
    `;

    const items = [
      { type: "leaf", x: "9%", size: 17, dur: 17, delay: 0, sway: 26, opacity: 0.48, color: "rgba(104, 116, 81, 0.36)" },
      { type: "speck", x: "22%", size: 5, dur: 14, delay: 3, sway: -18, opacity: 0.6 },
      { type: "leaf", x: "38%", size: 14, dur: 20, delay: 7, sway: 20, opacity: 0.42, color: "rgba(165, 173, 139, 0.45)" },
      { type: "speck", x: "55%", size: 4, dur: 13, delay: 1.5, sway: 16, opacity: 0.55 },
      { type: "leaf", x: "76%", size: 18, dur: 18, delay: 4.5, sway: -24, opacity: 0.46, color: "rgba(104, 116, 81, 0.34)" },
      { type: "speck", x: "89%", size: 5, dur: 15, delay: 8, sway: -14, opacity: 0.58 },
      { type: "leaf", x: "64%", size: 15, dur: 21, delay: 11, sway: 22, opacity: 0.4, color: "rgba(184, 121, 88, 0.28)" },
      { type: "speck", x: "14%", size: 4, dur: 16, delay: 9.5, sway: 15, opacity: 0.52 },
    ];

    items.forEach((item) => {
      const el = document.createElement("span");
      el.className = `botanical-particle botanical-particle--${item.type}`;
      el.style.setProperty("--x", item.x);
      el.style.setProperty("--size", `${item.size}px`);
      el.style.setProperty("--dur", `${item.dur}s`);
      el.style.setProperty("--delay", `-${item.delay}s`);
      el.style.setProperty("--sway", `${item.sway}px`);
      el.style.setProperty("--max-opacity", String(item.opacity));
      if (item.color) {
        el.style.setProperty("--leaf-color", item.color);
      }
      if (item.type === "leaf") {
        el.innerHTML = leafSvg;
      }
      container.appendChild(el);
    });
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

    // Prevent scroll/wheel/touchmove while locked on opening screen
    const blockScroll = (e) => {
      if (document.body.classList.contains("is-locked")) {
        e.preventDefault();
      }
    };
    window.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("wheel", blockScroll, { passive: false });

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
        document.body.classList.remove("is-locked");
        document.body.classList.add("is-opened");
        if (mainInvitation) mainInvitation.setAttribute("aria-hidden", "false");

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

    // Pause audio cleanly if visitor switches away from the browser tab/app
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (siteAudio.isPlaying) {
          siteAudio.stop();
          updateSoundButtons();
        }
        if (video && !video.paused && !hasRevealed) {
          video.pause();
        }
      }
    });

    // Optional Replay Opening from closing footer
    if (replayBtn && overlay && video) {
      replayBtn.addEventListener("click", () => {
        hasStarted = false;
        hasRevealed = false;
        window.scrollTo({ top: 0, behavior: "instant" });

        document.body.classList.remove("is-opened");
        document.body.classList.add("is-locked");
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
  // BOOTSTRAP
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    populateContent();
    initGalleryControls();
    initLocationModal();
    initFloatingBotanicals();
    initScrollReveal();
    initIntroController();
  });
})();
