# Khmer Wedding Invitation

A one-page digital wedding invitation (HTML + CSS + JavaScript, no build step).

## Edit your details
Open **`js/config.js`** and replace everything in `[brackets]`: names, parents, date,
program, venue, phone numbers. Change `date.iso` to your real date: the countdown and
"Add to calendar" use it.

## Add your files
| What | Where |
|---|---|
| Photos (portrait 4:5 looks best) | `assets/images/1.jpg`, `2.jpg` … listed in `photos` |
| Background music | `assets/music/song.mp3` |
| Pre-wedding video | your file in `assets/video/`, set as `video.src` |

Missing files show a placeholder, so nothing breaks while you're still collecting them.

## Personal link for each guest
Add `?to=` and the guest's name to the link:

```
https://your-site.netlify.app/?to=លោក សុខ ដារ៉ា
```

The cover then says **សូមគោរពអញ្ជើញ លោក សុខ ដារ៉ា**.

## Preview on your computer
Double-click `index.html`, or run a local server from this folder:

```
python -m http.server 5173
```

and open http://localhost:5173

## Put it online (free)
Drag this whole folder onto https://app.netlify.com/drop, or use GitHub Pages / Cloudflare Pages.

## Where things are in the code
Each part of the page has its own small file, with the same name in `css/` and `js/app/`.

| Part of the page | Look (CSS) | Behaviour (JS) |
|---|---|---|
| Colours, fonts, section layout, headings | `css/base.css` | `js/app/helpers.js` (shared helpers) |
| Cover (first screen) with the kbach frame | `css/parts/cover.css` | `js/app/intro.js` (opening) |
| Opening scene (curtains, monogram) | `css/parts/intro-scene.css` | `js/app/intro.js` |
| Full-screen pages, swipe, side dots | `css/parts/pager.css` | `js/app/pager.js` |
| Invitation scroll + parents | `css/sections/invitation.css` | `js/app/content.js` (all text from config) |
| Countdown dial | `css/sections/countdown.css` | `js/app/countdown.js` |
| Wedding program (day tabs) | `css/sections/program.css` | `js/app/program.js` |
| Gallery + photo viewer | `css/sections/gallery.css` | `js/app/gallery.js` |
| Pre-wedding film | `css/sections/film.css` | `js/app/film.js` |
| Location map | `css/sections/location.css` | `js/app/location.js` |
| Contacts | `css/sections/contact.css` | `js/app/contact.js` |
| Thank-you footer | `css/sections/footer.css` | — |
| Music button | `css/parts/music.css` | `js/app/music.js` |
| Buttons, shared card, ornaments, flowers | `css/parts/buttons.css`, `cards.css`, `ornaments.css`, `animations.css` | `js/app/decor.js` |

All your details stay in `js/config.js`. `index.html` loads the files in order (styles at the top,
scripts at the bottom); keep `helpers.js` first and `intro.js` last.
