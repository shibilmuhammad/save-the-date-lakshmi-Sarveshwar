/**
 * ============================================================================
 * SARVESHWAR & LAKSHMI — WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * Edit any names, dates, times, story paragraphs, venue details, Google Maps
 * links, or media paths below. No build step required — save and refresh.
 * ============================================================================
 */

window.INVITATION_CONFIG = {
  // Couple & Main Metadata
  couple: {
    partnerOne: "Sarveshwar",
    partnerTwo: "Lakshmi",
    displayNames: "Sarveshwar & Lakshmi",
    pageTitle: "Sarveshwar & Lakshmi — Wedding Invitation | 24 January 2027",
  },

  // Opening Cinematic Video (8-second portrait video — muted; background MP3 plays instead)
  intro: {
    videoSrc: "assets/media/opening-intro-faststart.mp4",
    fallbackVideoSrc: "assets/videos/Wedding_invitation_opening_video…_a800acd3_1080p.mp4",
    posterSrc: "assets/media/video-poster.jpg",
    buttonLabel: "TAP TO OPEN",
    hintLabel: "Tap to open your invitation",
  },

  // Background Music (plays continuously across the entire website)
  audio: {
    src: "assets/audio/ullam-paadum-paadal-video-song-2-states-arjun-kapoor-alia-bhatt-sangeet-music_MbsQsGdP.mp3",
    volume: 0.75,
  },

  // Main Hero Section (shown right after opening reveal)
  hero: {
    preTitle: "Together with our families, we joyfully invite you to",
    subtitle: "celebrate our wedding",
    portraitSrc: "assets/media/hero-full.jpg",
    portraitAlt: "Sarveshwar and Lakshmi in traditional Kerala wedding attire in front of Guruvayur Temple",
    dateText: "24 January 2027",
    dayText: "Sunday",
    scrollLabel: "SCROLL DOWN",
  },

  // Save the Date Card
  saveTheDate: {
    heading: "Save the Date",
    dayNumber: "24",
    monthYear: "January 2027",
    weekday: "Sunday",
  },

  // Our Story Section
  story: {
    heading: "Our Little Story",
    paragraphs: [
      "Who knew a simple hello would lead us to the person we didn't even know our hearts were looking for? ✨",
      "From the very first day, it felt like coming home — like two souls who had already known each other in a hundred lifetimes.",
      "What started as two strangers crossing paths has effortlessly become our absolute favourite love story.",
      "And now, we can’t wait to turn this beautiful beginning into our forever. ♥️",
    ],
  },

  // Photo Gallery — Memory Lane (all 6 supplied couple photos)
  gallery: {
    heading: "The Memory Lane",
    subtitle: "A few favourite moments along our way",
    autoPlayIntervalMs: 3800,
    slides: [
      {
        src: "assets/imgs/WhatsApp Image 2026-12-10 at 12.24.37 (1).jpeg",
        alt: "Sarveshwar and Lakshmi strolling hand in hand along a blooming garden path",
        objectPosition: "center 20%",
      },
      {
        src: "assets/imgs/WhatsApp Image 2026-12-10 at 12.23.47.jpeg",
        alt: "Sarveshwar and Lakshmi walking together on a hillside lawn at sunset",
        objectPosition: "center 45%",
      },
      {
        src: "assets/imgs/WhatsApp Image 2026-12-10 at 12.23.36.jpeg",
        alt: "Sarveshwar and Lakshmi kayaking together on calm tropical waters at sunset",
        objectPosition: "center 25%",
      },
      {
        src: "assets/imgs/WhatsApp Image 2026-12-10 at 12.24.36.jpeg",
        alt: "Sarveshwar and Lakshmi smiling together during a ride",
        objectPosition: "center 22%",
      },
      {
        src: "assets/imgs/WhatsApp Image 2026-12-10 at 12.24.38.jpeg",
        alt: "Sarveshwar and Lakshmi smiling together on a train journey",
        objectPosition: "center 22%",
      },
      {
        src: "assets/imgs/WhatsApp Image 2026-12-10 at 12.24.38 (1).jpeg",
        alt: "Sarveshwar and Lakshmi taking a sunset selfie overlooking misty hills",
        objectPosition: "center 22%",
      },
    ],
  },

  // Event Details Section
  events: {
    eyebrow: "The Celebration",
    heading: "Event Details",
    items: [
      {
        id: "thalikettu",
        theme: "sunrise",
        icon: "temple",
        title: "Guruvayur Thalikettu",
        date: "24 January 2027",
        day: "Sunday",
        time: "5:30 AM",
        venue: "Guruvayur Temple",
        addressLines: [],
        actionLabel: "View Location",
        // Leave mapUrl empty ("") until an official Google Maps link is provided.
        mapUrl: "",
      },
      {
        id: "wedding",
        theme: "terracotta",
        icon: "garland",
        title: "Wedding Function",
        date: "24 January 2027",
        day: "Sunday",
        // NOTE: Provisional end time (12:15 PM) adjusted from 12:15 AM to match 11:45 AM start. Easy to edit here:
        time: "11:45 AM – 12:15 PM",
        venue: "PPR Courtyard",
        addressLines: [
          "PPR Courtyard Convention Centre,",
          "Chavakkad – Kanjani Road,",
          "Pavaratty, Thrissur,",
          "Kerala – 680508.",
        ],
        actionLabel: "Get Directions",
        mapUrl: "https://maps.app.goo.gl/JtMKY7vDVpdtyL5m9?g_st=ic",
      },
      {
        id: "reception",
        theme: "olive",
        icon: "lantern",
        title: "Reception",
        date: "25 January 2027",
        day: "Monday",
        time: "5:00 PM onwards",
        venue: "Shristi Celestial Banquets, Coimbatore.",
        addressLines: [],
        actionLabel: "View Location",
        // Leave mapUrl empty ("") until an official Google Maps link is provided.
        mapUrl: "",
      },
    ],
  },

  // Closing Blessing Section
  closing: {
    message: "Your presence and blessings will make our day complete.",
    signOff: "With love,",
    names: "Sarveshwar & Lakshmi",
  },
};
