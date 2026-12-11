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

  // Opening Cinematic Video (720x1280 fast-start muted portrait video)
  intro: {
    videoSrc: "assets/media/opening-intro.mp4",
    webmSrc: "assets/media/opening-intro.webm",
    posterSrc: "assets/media/video-poster.webp",
    buttonLabel: "TAP TO OPEN",
    hintLabel: "Tap to open your invitation",
  },

  // Background Music (plays continuously across the entire website)
  audio: {
    src: "assets/audio/wedding-theme.mp3",
    volume: 0.75,
  },

  // Main Hero Section (shown right after opening reveal)
  hero: {
    preTitle: "Together with our families, we joyfully invite you to",
    subtitle: "celebrate our wedding",
    portraitSrc: "assets/media/hero-full.webp",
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

  // Photo Gallery — Memory Lane (all 8 supplied couple photos)
  gallery: {
    heading: "The Memory Lane",
    subtitle: "A few favourite moments along our way",
    autoPlayIntervalMs: 3800,
    slides: [
      {
        src: "assets/imgs/memory-01.webp",
        alt: "Sarveshwar and Lakshmi strolling hand in hand along a blooming garden path",
        objectPosition: "center 20%",
      },
      {
        src: "assets/imgs/memory-02.webp",
        alt: "Sarveshwar and Lakshmi walking together on a hillside lawn at sunset",
        objectPosition: "center 45%",
      },
      {
        src: "assets/imgs/memory-03.webp",
        alt: "Sarveshwar and Lakshmi kayaking together on calm tropical waters at sunset",
        objectPosition: "center 25%",
      },
      {
        src: "assets/imgs/memory-04.webp",
        alt: "Sarveshwar and Lakshmi smiling together during a ride",
        objectPosition: "center 22%",
      },
      {
        src: "assets/imgs/memory-05.webp",
        alt: "Sarveshwar and Lakshmi smiling together on a train journey",
        objectPosition: "center 22%",
      },
      {
        src: "assets/imgs/memory-06.webp",
        alt: "Sarveshwar and Lakshmi taking a sunset selfie overlooking misty hills",
        objectPosition: "center 22%",
      },
      {
        src: "assets/imgs/memory-07.webp",
        alt: "Sarveshwar and Lakshmi smiling together by a sunlit lake framed by blossoms",
        objectPosition: "center 20%",
      },
      {
        src: "assets/imgs/memory-08.webp",
        alt: "Sarveshwar and Lakshmi smiling together on a sunny garden walk",
        objectPosition: "center 15%",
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
        title: "Thalikettu Ceremony",
        date: "24 January 2027",
        day: "Sunday",
        time: "5:30 AM",
        venue: "Guruvayur Temple",
        addressLines: [],
        actionLabel: "View Location",
        mapUrl: "https://maps.google.com?q=Guruvayur%20Sree%20Krishna%20Temple,%20Temple,%20East%20Nada,%20Guruvayur,%20Keralam%20680101&ftid=0x3ba79461d5c8d24b:0x6f7a8d815f48709e&entry=gps&shh=CAE&lucs=,100826475,94231188,100838877,121816461&g_st=ic",
      },
      {
        id: "wedding",
        theme: "terracotta",
        icon: "garland",
        title: "Marriage Rituals, Celebration and Lunch",
        date: "24 January 2027",
        day: "Sunday",
        time: "11.30 Onwards",
        subTime: "Muhurtham: 11.45 AM to 12.15 PM",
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
        time: "5:30 PM onwards",
        venue: "Shristi Celestial Banquets, Kovaipudur, Coimbatore.",
        addressLines: [],
        actionLabel: "View Location",
        mapUrl: "https://maps.app.goo.gl/L8XN2PPfxm4ZrQhD7?g_st=ic",
      },
    ],
  },

  // RSVP Section
  rsvp: {
    eyebrow: "Kindly Respond",
    heading: "RSVP",
    subtitle: "Your presence would mean the world to us. Kindly let us know if you will join us as we begin our forever.",
    nameLabel: "FULL NAME",
    namePlaceholder: "Enter your full name",
    attendanceLabel: "WILL YOU BE ATTENDING?",
    acceptLabel: "Joyfully accepts",
    declineLabel: "Regretfully declines",
    guestCountLabel: "NUMBER OF GUESTS",
    noteLabel: "A NOTE FOR SARVESHWAR & LAKSHMI (OPTIONAL)",
    notePlaceholder: "Share your wishes",
    submitLabel: "SEND RSVP",
    endpoint: "/api/rsvp",
    fallbackEmail: "laxmeshankar@gmail.com",
  },

  // Closing Blessing Section
  closing: {
    message: "Your presence and blessings will make our day complete.",
    signOff: "With love,",
    names: "Sarveshwar & Lakshmi",
  },
};
