Open index.html (or host the folder free on GitHub Pages / Netlify). Everything runs on ONE page, no scrolling.
Edit js/config.js for all text, age, photos, music. Put photos in /images (photo1.jpg ... photo5.jpg).
Flow: PIN (enter age + your song starts) -> "As long as I exist" page (slides up to page 2) -> cinematic scrolling gallery of polaroids (add images/memory1.jpg ... memory5.jpg to fill them) -> mail -> letter -> final message -> cake page. Put your song path in js/config.js ("music").

SONG: the song is images/song.mp3. Replace that file (keep the name) to change it, or edit "music" in js/config.js.

FLOW: PIN -> love page -> gallery -> "are you ready mami ?" yes/no -> yes pages -> PHOTOBOOTH (she allows the camera, 4 black & white shots with a 3-2-1 countdown, strip is sent to you by Formspree) -> CAKE (she writes her wish, sent to you by Formspree, "i want to love you") -> LAST PAGE: Florida map + Rabat map (your photos are the pins), with a timer that starts at 0 and counts up.
PHOTOS (shown as the map pins): images/florida.jpg (top) and images/rabat.jpg (bottom).
FORMSPREE: make a free form at formspree.io, paste its URL into "endpoint" under cake: in js/config.js. The site must be hosted (GitHub Pages / Netlify) for the wish to send and for the maps to load.

PHOTOBOOTH: edit "booth" in js/config.js (poses, countdown, texts). It uses the same Formspree URL as the cake wish unless you fill booth.endpoint. Needs https (GitHub Pages / Netlify) for the camera. Formspree free plans can not receive file attachments, so the strip then arrives as a text link in the email (paste it in a browser tab to see it); on a paid plan the JPG files arrive as attachments.
