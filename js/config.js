/* ====== EDIT EVERYTHING HERE (text, age, photos, music) ====== */
/*  ===================  WHERE TO PUT YOUR PHOTOS  ===================
    Put your pictures in the "images" folder, named exactly like below
    (.jpg, .jpeg, .png or .webp all work - just keep the number):

    GALLERY (day we met, first date, first kiss, wedding, home):
        images/memory1.jpg  memory2.jpg  memory3.jpg  memory4.jpg  memory5.jpg
    PHOTOBOOTH: no photos needed, she takes them with her camera
    LETTER PHOTOS:   images/photo1.jpg  photo2.jpg
    LAST PAGE PHOTOS: images/florida.jpg (top)  images/rabat.jpg (bottom)
    (old unused: images/photo3.jpg photo4.jpg photo5.jpg)
    (to use other file names, change the paths in the lists below)
    ===============================================================  */
window.CONFIG = {
  name: "Limarie",
  age: 22,                         // the PIN is built from this number
  music: "images/song.mp3",        // song file (starts when the right age is entered + enter is pressed)

  pin:   { text: "enter your age", button: "enter" },

  love: {                         // page after the PIN: big title + paragraph, then slides up to page 2
    title: "imagine being loved the way you love.",
    text: "I think the best gift I could ever give you is my love, not just today, but in every day, every little moment, and every chapter of your life. Because you deserve to feel loved, not just on your birthday, but always.",
    readTime: 9000,                // ms before it slides up by itself (you can also tap / swipe up)
    lines: [
      "I hope this new chapter brings you everything your heart has been quietly wishing for.",
      "I hope you laugh until your stomach hurts, achieve things you\u2019re proud of, discover beautiful places, and never lose that little spark that makes you you.",
      "And whenever life gets difficult, I hope you remember how precious you are."
    ],
    button: "continue"
  },

  memories: {                      // cinematic scrolling gallery of empty polaroids (drop photos in /images to fill them)
    intro: ["hey limarie...", "scroll slowly.", "every frame is waiting for a memory with you."],
    items: [                       // photo is optional: add images/memory1.jpg ... and it fills the frame
      { n: "01", label: "the day we met",  photo: "images/memory1.jpg" },
      { n: "02", label: "our first date",  photo: "images/memory2.jpg" },
      { n: "03", label: "our first kiss",  photo: "images/memory3.jpg" },
      { n: "04", label: "our wedding",     photo: "images/memory4.jpg" },
      { n: "05", label: "our home",        photo: "images/memory5.jpg" }
    ],
    last: "these memories should be full in the future \u2665",
    button: "continue",
    autoScroll: true,              // gallery scrolls by itself (touching the screen takes over)
    holdMs: 2600,                  // how long each photo stays on screen (ms)
    moveMs: 2400                   // how long the glide to the next photo takes (ms)
  },

  ask: { title: "are you ready mami ?", yes: "yes", no: "no" },   // the "no" button runs away and can never be pressed

  yes: {                           // after she says yes (two pages)
    page1: ["I knew you\u2019d say yes...", "but honestly, I would\u2019ve asked you a thousand times."],
    page2: ["You just made someone very, very happy.", "I hope you know that."],
    button: "continue",
    startMs: 150, lineMs: 900, endMs: 450   // speed of these pages (ms) - lower = faster
  },

  booth: {                         // PHOTOBOOTH: 4 pictures with a countdown, black & white, sent to you with Formspree
    endpoint: "",                  // leave empty = uses the same Formspree URL as "cake" below (paste it once there)
    subject: "Limarie's photobooth strip",
    kicker: "for limarie",
    title: ["4 poses", "1 song", "2 cities"],
    start: "take my photos",       // button she presses when she is ready
    startHint: "press the button when you are ready \u2665",
    allow: "allow your camera, then smile \u2665",
    ready: "get ready...",
    poses: [                       // one line per picture (heart: true shows a little dashed heart to copy)
      { t: "smile for me" },
      { t: "blow me a kiss" },
      { t: "make a little heart", heart: true },
      { t: "your favourite face" }
    ],
    count: 3,                      // countdown seconds before each picture
    done: "there you are \u2665",
    sending: "sending it to my heart...",
    sent: "sent \u2665",
    fail: "couldn't send - tap to try again",
    noCam: "the camera isn't available here. open this page in your phone's browser (https).",
    denied: "camera is blocked. allow it in your browser settings, then try again.",
    camError: "couldn't start the camera.",
    camBtn: "allow camera",
    save: "save my strip",
    button: "continue"
  },

  cake: {                          // LAST PAGE: big cake + she writes her wish, it is sent to you with Formspree
    endpoint: "https://formspree.io/f/mvkrpgjy",   // <-- paste YOUR Formspree form URL here
    subject: "Limarie's birthday wish",
    title: "make a wish, mami",
    sub: "write your wish, then press enter",
    placeholder: "my wish is...",
    button: "enter",
    sending: "...",
    error: "couldn't send, try again",
    reply: "i want to love you",    // shown after she presses enter
    backMs: 4200                    // then it moves on to the "until we meet" page after this many ms
  },

  meet: {                          // FINAL page: two maps (your photos are the pins) with a timer between them that starts at 0 and counts UP
    title: "until we meet",
    sub: "counting every second until I hold you",
    units: ["days", "hours", "min", "sec"],
    again: "start again",
    places: [                      // top = first, bottom = second. lat/lon = where the map points, span = zoom (smaller = closer)
      { label: "Florida", sub: "America",  photo: "images/florida.jpg", lat: 28.0,  lon: -82.0, span: 6 },
      { label: "Rabat",   sub: "Morocco",  photo: "images/rabat.jpg",   lat: 34.02, lon: -6.84, span: 0.3 }
    ]
  },

  mail:  { title: "You got a mail", tapHint: "tap the seal to open", button: "Read your letter",
           from: "From: your person" },

  letter: {
    greeting: "My dearest Limarie,",
    typingSpeed: 34,               // ms per letter (lower = faster)
    next: "Next", last: "Continue",
    // Keep each paragraph short (text auto-shrinks to fit). Mix text and photos freely.
    items: [
      { text: "Happy birthday, my love. I built you a little world made only of the things I feel for you." },
      { text: "Every time I think of you, something in me softens. Your laugh, your voice, the way you look at me when you think I'm not noticing. I notice everything, baby." },
      { photo: "images/photo1.jpg", caption: "my favourite memory" },
      { text: "You make ordinary days feel like they're lit by candles. You're gentle with people, brave with life, and still shy when I tell you how beautiful you are." },
      { photo: "images/photo2.jpg", caption: "you, being you" },
      { text: "I hope this year loves you back as much as you deserve. Peace, laughter, and every soft thing you've been wishing for." }
    ],
    sign: "Forever yours,", signName: "Your Name"
  },

  message: {                       // the final message, shown line by line
    lines: [
      "If I could give you one thing, it would be the way I see you.",
      "Because then you would never doubt yourself again.",
      "You're not just someone I love. You are where I feel at home.",
      "Thank you for being born, and for letting me be part of your story.",
      "I love you, Limarie. Today, tomorrow, and for all the stars to come."
    ],
    button: "One last thing"
  },

  final: {
    title: "Happy Birthday, Limarie", subtitle: "and this is only the beginning",
    photos: ["images/photo3.jpg", "images/photo4.jpg", "images/photo5.jpg"],   // [] hides them
    heartHint: "tap the heart and make a wish",
    wish: "Make a wish, my love. Whatever it is, I'll spend my life helping it come true.",
    wished: "Wish made. It's already on its way to you.",
    signature: "With all my love", replay: "start again"
  }
};
