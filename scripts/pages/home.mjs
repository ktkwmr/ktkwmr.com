// The domain's top page (https://ktkwmr.com/ and /ja/): a list of all the apps on ktkwmr.com.
// Used by scripts/build.mjs, which writes public/index.html and public/ja/index.html.
//
// The page is written for a growing number of apps: nothing outside APPS names an app or says how
// many there are (counts are computed). The apps live in their own repositories, so their
// names, descriptions, and guide lists are copied here by hand.
//
// Articles one app shares word for word with another (they redirect to the other app's article) are left out of `guides`,
// so the list of guides has each article once: Note Namer's photo-tips and fix-errors redirect to Sheet Music Player's.
//
// To add an app: add its icon to ICON (the same paths as its icons/icon.svg) and an entry to APPS
// (cards are shown in that order) with tags from TAGS (one or more), and a PREVIEW: a small picture that shows what the app does
// (its main screen, simplified). The preview is required; the build stops without one, because the
// app icon alone does not tell visitors what the app is for. Guides are optional: without them the
// list is left out.

import { ORIGIN, escapeHtml } from "./util.mjs";
import { siteHeader, siteFooter } from "./layout.mjs";

export const HOME_PATH = { en: "/", ja: "/ja/" };
export const PRIVACY_PATH = { en: "/privacy/", ja: "/ja/privacy/" };
export const ABOUT_PATH = { en: "/about/", ja: "/ja/about/" };
export const GUIDES_PATH = { en: "/guides/", ja: "/ja/guides/" };
export const UPDATES_PATH = { en: "/updates/", ja: "/ja/updates/" };
export const CONTACT_EMAIL = "ktkwmrdev@gmail.com";
// Usage analytics: Cloudflare Zaraz → Google Analytics 4, only after consent (see public/usage-events.js)
export const USAGE_TAGS = `  <!-- Usage analytics: Cloudflare Zaraz → Google Analytics 4, only after consent (see /usage-events.js) -->
  <script src="/cdn-cgi/zaraz/i.js" referrerpolicy="origin"></script>
  <script src="/usage-events.js"></script>`;
export const CF_TOKEN = "5c53079cb9a64d819d1ca53e8533ca63";

// App icons: the same as each app's icons/icon.svg (white strokes on a black rounded square)
const ICON = {
  chordtransposer:
    '<g fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 9.6A5.8 5.8 0 1 0 15 18.4"/><path d="M20.6 6.5v6.5M18.2 8.9l2.4-2.4 2.4 2.4M20.6 15v6.5M18.2 19.1l2.4 2.4 2.4-2.4"/></g>',
  setlistmetronome:
    '<g fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M10.5 6.5h7l3 15h-13z"/><path d="M14 19.5l4-10"/></g><circle cx="17.2" cy="11.5" r="1.6" fill="#fff"/>',
  guitarchordfinder:
    '<path d="M6.5 6.5h15" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M6.5 12h15M6.5 17h15M6.5 22h15" stroke="#fff" stroke-opacity=".45" stroke-width="1"/><path d="M6.5 6.5v15.5M10.25 6.5v15.5M14 6.5v15.5M17.75 6.5v15.5M21.5 6.5v15.5" stroke="#fff" stroke-width="1.1"/><g fill="#fff"><circle cx="10.25" cy="14.5" r="1.9"/><circle cx="17.75" cy="9.3" r="1.9"/><circle cx="14" cy="14.5" r="1.9"/></g>',
  sheetmusicplayer:
    '<path d="M4 6.5h20M4 9.5h20M4 12.5h20M4 15.5h20" stroke="#fff" stroke-width="1" stroke-linecap="round"/><ellipse cx="9.5" cy="14" rx="2.6" ry="1.85" transform="rotate(-20 9.5 14)" fill="#fff"/><path d="M11.9 13.4V4.5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><circle cx="19.5" cy="19.5" r="5.5" fill="#fff" stroke="#000" stroke-width="1.5"/><path d="M18 16.8v5.4l4.4-2.7z" fill="#000"/>',
  looptrainer:
    '<g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14A6.5 6.5 0 1 1 14 7.5"/><path d="M11.6 4.9l2.8 2.6-2.8 2.6"/></g><path d="M12 10.8v6.4l5-3.2z" fill="#fff"/>',
  vocalladder:
    '<path d="M3.5 23.5H9V18H14.5V12.5H20V7H24.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="6.1" cy="20.6" r="1.8" fill="#fff"/><circle cx="11.6" cy="15.1" r="1.8" fill="#fff"/><circle cx="17.1" cy="9.6" r="1.8" fill="#fff"/><circle cx="22.4" cy="4.1" r="1.8" fill="#fff"/>',
  partpracticeplayer:
    '<g fill="#fff" fill-opacity=".45"><circle cx="6.5" cy="15" r="2.3"/><path d="M2.02 22.82a4.48 4.48 0 0 1 8.97 0z"/></g><g fill="#fff" fill-opacity=".45"><circle cx="21.5" cy="15" r="2.3"/><path d="M17.02 22.82a4.48 4.48 0 0 1 8.97 0z"/></g><g fill="#fff" stroke="#000" stroke-width="1.4"><circle cx="14" cy="13.4" r="3.1"/><path d="M7.96 23.94a6.04 6.04 0 0 1 12.09 0z"/></g><g transform="translate(18.6 8.6) scale(0.85)"><ellipse cx="0" cy="0" rx="1.9" ry="1.4" transform="rotate(-20)" fill="#fff"/><path d="M1.6 -.3V-6.2c1.3.7 2.3 1.4 2.6 2.8" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></g><g transform="translate(9 7.2) scale(0.7)"><ellipse cx="0" cy="0" rx="1.9" ry="1.4" transform="rotate(-20)" fill="#fff"/><path d="M1.6 -.3V-6.2c1.3.7 2.3 1.4 2.6 2.8" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></g>',
  sheetmusicharmonizer:
    '<path d="M5 7.5h18M5 11.5h18M5 15.5h18M5 19.5h18" stroke="#fff" stroke-opacity=".3" stroke-width="1.1"/><path d="M14.6 15v-10" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="12.1" cy="11.5" rx="2.8" ry="1.9" transform="rotate(-20 12.1 11.5)" fill="#fff"/><ellipse cx="12.1" cy="15.5" rx="2.8" ry="1.9" transform="rotate(-20 12.1 15.5)" fill="#fb923c"/>',
  notenamer:
    '<path d="M5 6.5h18M5 9.5h18M5 12.5h18" stroke="#fff" stroke-width="1" stroke-linecap="round"/><path d="M16.3 3.6v8.6" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="14.4" cy="12.6" rx="2.3" ry="1.7" transform="rotate(-20 14.4 12.6)" fill="#fff"/><path d="M14 16.1l1.7 2h5.5a1.5 1.5 0 0 1 1.5 1.5v2.9a1.5 1.5 0 0 1-1.5 1.5H6.8a1.5 1.5 0 0 1-1.5-1.5v-2.9a1.5 1.5 0 0 1 1.5-1.5h5.5z" fill="#fff"/><path d="M8.4 21.1h2.6M12.7 21.1h2.6M17 21.1h2.6" stroke="#000" stroke-width="1.4" stroke-linecap="round"/>',
  sheetmusicfingerings:
    '<ellipse cx="7.9" cy="19.2" rx="3.3" ry="2.5" transform="rotate(-20 7.9 19.2)" fill="#fff"/><path d="M10.6 18V6.2c.3 2.3 3.6 2.9 3.1 6.4" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><rect x="16.6" y="3.6" width="7" height="20.8" rx="3.5" fill="#fff"/><circle cx="20.1" cy="7.4" r="1.75"/><circle cx="20.1" cy="11.8" r="1.75"/><circle cx="20.1" cy="16.2" r="1.75"/><circle cx="20.1" cy="20.6" r="1.35" fill="none" stroke="#000" stroke-width=".8"/>',
  noteflash:
    '<path d="M4 6.5h20M4 9.5h20M4 12.5h20" stroke="#fff" stroke-width="1"/><ellipse cx="11" cy="11" rx="2.6" ry="1.8" transform="rotate(-20 11 11)" fill="#fff"/><path d="M17.2 4.2l-3 5.2h2.6l-2.2 5" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 17h20v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" fill="#fff"/><path d="M8 17v5M12 17v5M16 17v5M20 17v5" stroke="#000" stroke-width="2" stroke-linecap="round"/>',
  notechain:
    '<g fill="#fff"><rect x="4" y="4" width="5.6" height="5.6" rx="1.6" opacity=".35"/><rect x="11.2" y="4" width="5.6" height="5.6" rx="1.6" opacity=".35"/><rect x="18.4" y="4" width="5.6" height="5.6" rx="1.6"/><rect x="4" y="11.2" width="5.6" height="5.6" rx="1.6" opacity=".35"/><rect x="11.2" y="11.2" width="5.6" height="5.6" rx="1.6"/><rect x="18.4" y="11.2" width="5.6" height="5.6" rx="1.6" opacity=".35"/><rect x="4" y="18.4" width="5.6" height="5.6" rx="1.6"/><rect x="11.2" y="18.4" width="5.6" height="5.6" rx="1.6" opacity=".35"/><rect x="18.4" y="18.4" width="5.6" height="5.6" rx="1.6" opacity=".35"/></g><path d="M6.8 21.2 21.2 6.8" stroke="#000" stroke-width="1.6" stroke-linecap="round"/>',
  demotrackmaker:
    '<path d="M5 4.5v5l4-2.5z" fill="#fff"/><circle cx="14" cy="7" r="2.5" fill="#fff"/><path d="M19.5 4.8v4.4M22.5 4.8v4.4" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round"/><path d="M4 12.5h20" stroke="#fff" stroke-opacity=".3" stroke-width="1"/><rect x="4" y="14.5" width="11" height="3.6" rx="1.1" fill="#fff"/><rect x="16.5" y="14.5" width="7.5" height="3.6" rx="1.1" fill="#fff"/><rect x="4" y="19.7" width="7" height="3.6" rx="1.1" fill="#fff" fill-opacity="0.55"/><rect x="12.5" y="19.7" width="11.5" height="3.6" rx="1.1" fill="#fff" fill-opacity="0.55"/>',
  karaoketrainer:
    '<path d="M6.5 12.6v11" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M4.5 12h4" stroke="#000"/><circle cx="6.5" cy="8.3" r="4.3" fill="#fff"/><path d="M2.4 8.4h8.2" stroke="#000"/><rect x="11.5" y="19" width="7.2" height="3.2" rx="1.6" fill="#8a8a8a"/><rect x="19" y="11.5" width="6.5" height="3.2" rx="1.6" fill="#8a8a8a"/><path d="M13.1 20.6h1.4l.6-2.8 1 4.4.5-1.6h1.8l1.2-7.5h1.2l.6-2.8 1 4.4.5-1.6h.5" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  vocalharmonymaker:
    '<path stroke="#fb923c" stroke-width="2.6" stroke-linecap="round" fill="none" d="M5 13h3M10.5 11h3M16 8.5h2.5M21 10.5h2"/><path stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" d="M5 19.5h3M10.5 17.5h3M16 15h2.5M21 17h2"/>',
};
const icon = (slug, cls = "app-icon") =>
  `<svg class="${cls}" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="7" fill="#000"/>${ICON[slug]}</svg>`;

// Site mark: four tiles = a small collection of apps
export const MARK =
  '<svg class="mark" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="7" fill="#000"/><g fill="#fff"><rect x="7" y="7" width="6" height="6" rx="1.5"/><rect x="15" y="7" width="6" height="6" rx="1.5"/><rect x="7" y="15" width="6" height="6" rx="1.5"/></g><rect x="15.75" y="15.75" width="4.5" height="4.5" rx="1.2" fill="none" stroke="#fff" stroke-width="1.5"/></svg>';

// Small, static previews of each app's main screen (decorative)
// Decoration on the right of the hero (wide screens only): a laptop, a tablet, and a phone, each
// showing a simplified app screen, to show that the apps work on any device. Drawn in HTML/CSS.
const DEVICES = (label) => `
      <figure class="devices" aria-hidden="true">
        <div class="laptop">
          <div class="screen">
            <div class="ui-bar"><i class="ui-logo"></i><i class="ui-pill on"></i><i class="ui-pill"></i><i class="ui-pill"></i></div>
            <div class="ui-split">
              <div class="ui-panel"><b>Input</b><code>C&nbsp;&nbsp;&nbsp;Am7&nbsp;&nbsp;F/G</code><code class="lyric"></code><code>F&nbsp;&nbsp;&nbsp;G7&nbsp;&nbsp;&nbsp;C</code><code class="lyric short"></code><code>Dm7&nbsp;G&nbsp;&nbsp;&nbsp;&nbsp;Em</code><code class="lyric"></code></div>
              <div class="ui-panel"><b>Output <span>+2</span></b><code>D&nbsp;&nbsp;&nbsp;Bm7&nbsp;&nbsp;G/A</code><code class="lyric"></code><code>G&nbsp;&nbsp;&nbsp;A7&nbsp;&nbsp;&nbsp;D</code><code class="lyric short"></code><code>Em7&nbsp;A&nbsp;&nbsp;&nbsp;&nbsp;F#m</code><code class="lyric"></code></div>
            </div>
          </div>
          <div class="base"></div>
        </div>
        <div class="tablet">
          <div class="ui-bar"><i class="ui-logo"></i><i class="ui-pill"></i></div>
          <div class="tab-body">
            <div class="tab-chips"><i class="on">DADGAD</i><i>Open G</i></div>
            <svg viewBox="0 0 100 92"><g stroke="#000" stroke-width="1"><path d="M15 16v66M29 16v66M43 16v66M57 16v66M71 16v66M85 16v66M15 32h70M15 49h70M15 66h70M15 82h70"/></g><path d="M14 16h72" stroke="#000" stroke-width="3.5"/><circle cx="29" cy="57" r="6" fill="#000"/><circle cx="43" cy="40" r="6" fill="#fff" stroke="#000"/><circle cx="71" cy="24" r="6" fill="#fff" stroke="#000"/><g fill="none" stroke="#000"><circle cx="57" cy="8" r="3.5"/><circle cx="85" cy="8" r="3.5"/><path d="M12 5l6 6M18 5l-6 6"/></g></svg>
          </div>
        </div>
        <div class="phone">
          <div class="ph-body">
            <span class="ph-bpm">120</span>
            <span class="ph-tempo">Allegro</span>
            <span class="beats"><i></i><i></i><i></i><i></i></span>
            <span class="ph-start">▶</span>
          </div>
        </div>
        <figcaption>${label}</figcaption>
      </figure>`;

// Vocal Ladder: the same five-note exercise played three times, each a half step higher,
// with the key being played lit in turn, and the keys below
const ladderPreview = () => {
  const steps = [0, 2, 4, 5, 7, 5, 4, 2, 0], keys = ["C4", "C#4", "D4"];
  const groups = keys.map((k, g) => {
    const x0 = 4 + g * 83, base = 82 - g * 12;
    const notes = steps.map((st, i) => `<rect x="${x0 + i * 8.2}" y="${base - st * 5.5}" width="${i === steps.length - 1 ? 13 : 7}" height="9" rx="2.5"/>`).join("");
    return `<g class="pv-key${g}">${notes}</g>`;
  }).join("\n                ");
  return `
            <div class="pv-ladder" aria-hidden="true">
              <svg class="pv-steps" viewBox="0 0 252 96">
                ${groups}
              </svg>
              <div class="pv-controls">${keys.map((k, g) => `<span class="chip pv-k${g}">${k}</span>`).join("")}<span class="chip">→ G4</span></div>
            </div>`;
};

// A picture of each app's main screen; every app in APPS needs one (see card())
const PREVIEW = {
  chordtransposer: `
            <div class="pv-transpose" aria-hidden="true">
              <div class="pv-row"><span class="pv-key">Key</span><span class="chip">C</span><span class="chip">Am7</span><span class="chip">F/G</span></div>
              <div class="pv-shift"><span>+2</span></div>
              <div class="pv-row"><span class="pv-key">Key</span><span class="chip on">D</span><span class="chip on">Bm7</span><span class="chip on">G/A</span></div>
            </div>`,
  setlistmetronome: `
            <div class="pv-metro" aria-hidden="true">
              <div class="pv-bpm">120</div>
              <div class="pv-tempo">♩ = 120 <i>Allegro</i></div>
              <div class="pv-beats"><span>1</span><span>2</span><span>3</span><span>4</span></div>
            </div>`,
  // C major (x32010) in standard tuning
  guitarchordfinder: `
            <div class="pv-finder" aria-hidden="true">
              <svg class="pv-diagram" viewBox="0 0 120 112">
                <g stroke="#000" stroke-width="1"><path d="M20 22v72M36 22v72M52 22v72M68 22v72M84 22v72M100 22v72"/><path d="M20 40h80M20 58h80M20 76h80M20 94h80"/></g>
                <path d="M19 22h82" stroke="#000" stroke-width="4"/>
                <g fill="none" stroke="#000" stroke-width="1.2"><path d="M16 9l8 8M24 9l-8 8"/><circle cx="68" cy="13" r="4.5"/><circle cx="100" cy="13" r="4.5"/></g>
                <circle cx="36" cy="67" r="7.5" fill="#000"/><circle cx="52" cy="49" r="7.5" fill="#fff" stroke="#000" stroke-width="1.2"/><circle cx="84" cy="31" r="7.5" fill="#fff" stroke="#000" stroke-width="1.2"/>
                <g font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" text-anchor="middle"><text x="36" y="70" fill="#fff">R</text><text x="52" y="52">3</text><text x="84" y="34">R</text></g>
              </svg>
              <div class="pv-tunings"><span class="chip on">DADGAD</span><span class="chip">Open G</span><span class="chip">Drop D</span></div>
            </div>`,
  // A photo of a melody, then the same melody (grey) with a harmony part added above it (3rd above, framed) and chords on top
  sheetmusicharmonizer: `
            <div class="pv-player" aria-hidden="true">
              <svg class="pv-sheet" viewBox="0 0 252 104">
                <g transform="rotate(-7 38 52)">
                  <rect x="6" y="14" width="64" height="78" rx="2" fill="#fff" stroke="#000" stroke-width="1.2"/>
                  <g stroke="#a3a3a3" stroke-width=".8"><path d="M14 30h48M14 34h48M14 38h48M14 42h48M14 46h48"/><path d="M14 62h48M14 66h48M14 70h48M14 74h48M14 78h48"/></g>
                  <g fill="#000"><circle cx="22" cy="46" r="2"/><circle cx="30" cy="46" r="2"/><circle cx="38" cy="38" r="2"/><circle cx="46" cy="38" r="2"/><circle cx="54" cy="36" r="2"/><circle cx="22" cy="70" r="2"/><circle cx="32" cy="72" r="2"/><circle cx="42" cy="68" r="2"/><circle cx="52" cy="74" r="2"/></g>
                </g>
                <g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M2 14V4h10M76 4h10v10M2 90v10h10M76 100h10V90"/></g>
                <path d="M94 52h12M101 46l6 6-6 6" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <g font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" text-anchor="middle">
                  <g font-weight="700" fill="#000"><text x="146" y="14">C</text><text x="178" y="14">F</text><text x="210" y="14">C</text><text x="242" y="14">G</text></g>
                  <rect x="116" y="20" width="136" height="26" rx="4" fill="#fff" stroke="#000" stroke-width="1.2"/>
                  <path d="M132 27.0h114M132 29.4h114M132 31.8h114M132 34.2h114M132 36.6h114" stroke="#000" stroke-width="0.9"/>
                  <g fill="#000"><ellipse cx="146" cy="33.0" rx="3.4" ry="2.4" transform="rotate(-20 146 33.0)"/><ellipse cx="162" cy="33.0" rx="3.4" ry="2.4" transform="rotate(-20 162 33.0)"/><ellipse cx="178" cy="28.2" rx="3.4" ry="2.4" transform="rotate(-20 178 28.2)"/><ellipse cx="194" cy="28.2" rx="3.4" ry="2.4" transform="rotate(-20 194 28.2)"/><ellipse cx="210" cy="27.0" rx="3.4" ry="2.4" transform="rotate(-20 210 27.0)"/><ellipse cx="226" cy="27.0" rx="3.4" ry="2.4" transform="rotate(-20 226 27.0)"/><ellipse cx="242" cy="28.2" rx="3.4" ry="2.4" transform="rotate(-20 242 28.2)"/></g>
                  <text x="124" y="36" fill="#000" font-weight="700">+</text>
                  <path d="M132 62.0h114M132 64.4h114M132 66.8h114M132 69.2h114M132 71.6h114" stroke="#bdbdbd" stroke-width="0.7"/>
                  <g fill="#8a8a8a"><ellipse cx="146" cy="71.6" rx="3" ry="2.1" transform="rotate(-20 146 71.6)"/><ellipse cx="162" cy="71.6" rx="3" ry="2.1" transform="rotate(-20 162 71.6)"/><ellipse cx="178" cy="66.8" rx="3" ry="2.1" transform="rotate(-20 178 66.8)"/><ellipse cx="194" cy="66.8" rx="3" ry="2.1" transform="rotate(-20 194 66.8)"/><ellipse cx="210" cy="65.6" rx="3" ry="2.1" transform="rotate(-20 210 65.6)"/><ellipse cx="226" cy="65.6" rx="3" ry="2.1" transform="rotate(-20 226 65.6)"/><ellipse cx="242" cy="66.8" rx="3" ry="2.1" transform="rotate(-20 242 66.8)"/></g>
                </g>
                <rect class="pv-cursor" x="137" y="2" width="3" height="96" rx="1.5"/>
              </svg>
              <div class="pv-controls"><span class="chip on">&#8593;3</span><span class="chip">&#8595;3</span><span class="chip">&#8595;6</span><span class="chip">&#9654;</span></div>
            </div>`,
  // A choral score split into parts: your part (alto) loud, the others soft
  partpracticeplayer: `
            <div class="pv-player" aria-hidden="true">
              <svg class="pv-sheet" viewBox="0 0 252 104">
                <g transform="rotate(-7 38 52)">
                  <rect x="6" y="14" width="64" height="78" rx="2" fill="#fff" stroke="#000" stroke-width="1.2"/>
                  <g stroke="#a3a3a3" stroke-width=".8"><path d="M14 22h48M14 25h48M14 28h48M14 31h48M14 34h48M14 40h48M14 43h48M14 46h48M14 49h48M14 52h48"/><path d="M14 62h48M14 65h48M14 68h48M14 71h48M14 74h48M14 80h48M14 83h48M14 86h48M14 89h48M14 92h48"/><path d="M12 22v30M12 62v30" stroke="#000"/></g>
                  <g fill="#000"><circle cx="22" cy="31" r="1.6"/><circle cx="32" cy="28" r="1.6"/><circle cx="42" cy="28" r="1.6"/><circle cx="52" cy="25" r="1.6"/><circle cx="22" cy="46" r="1.6"/><circle cx="32" cy="49" r="1.6"/><circle cx="42" cy="46" r="1.6"/><circle cx="52" cy="43" r="1.6"/><circle cx="22" cy="68" r="1.6"/><circle cx="32" cy="71" r="1.6"/><circle cx="42" cy="68" r="1.6"/><circle cx="52" cy="65" r="1.6"/><circle cx="22" cy="86" r="1.6"/><circle cx="32" cy="83" r="1.6"/><circle cx="42" cy="86" r="1.6"/><circle cx="52" cy="89" r="1.6"/></g>
                </g>
                <g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M2 14V4h10M76 4h10v10M2 90v10h10M76 100h10V90"/></g>
                <path d="M94 52h12M101 46l6 6-6 6" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <g font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" text-anchor="middle">
                  <path d="M132 8.0h114M132 10.4h114M132 12.8h114M132 15.2h114M132 17.6h114" stroke="#bdbdbd" stroke-width="0.7"/>
                  <g fill="#bdbdbd"><ellipse cx="146" cy="10.4" rx="3" ry="2.1" transform="rotate(-20 146 10.4)"/><ellipse cx="162" cy="10.4" rx="3" ry="2.1" transform="rotate(-20 162 10.4)"/><ellipse cx="178" cy="9.2" rx="3" ry="2.1" transform="rotate(-20 178 9.2)"/><ellipse cx="194" cy="8.0" rx="3" ry="2.1" transform="rotate(-20 194 8.0)"/><ellipse cx="210" cy="8.0" rx="3" ry="2.1" transform="rotate(-20 210 8.0)"/><ellipse cx="226" cy="9.2" rx="3" ry="2.1" transform="rotate(-20 226 9.2)"/><ellipse cx="242" cy="10.4" rx="3" ry="2.1" transform="rotate(-20 242 10.4)"/></g>
                  <text x="124" y="16" fill="#bdbdbd" font-weight="400">S</text>
                  <rect x="116" y="26" width="136" height="24" rx="4" fill="#fff" stroke="#000" stroke-width="1.2"/>
                  <path d="M132 33.0h114M132 35.4h114M132 37.8h114M132 40.2h114M132 42.6h114" stroke="#000" stroke-width="0.9"/>
                  <g fill="#000"><ellipse cx="146" cy="39.0" rx="3.4" ry="2.4" transform="rotate(-20 146 39.0)"/><ellipse cx="162" cy="39.0" rx="3.4" ry="2.4" transform="rotate(-20 162 39.0)"/><ellipse cx="178" cy="37.8" rx="3.4" ry="2.4" transform="rotate(-20 178 37.8)"/><ellipse cx="194" cy="36.6" rx="3.4" ry="2.4" transform="rotate(-20 194 36.6)"/><ellipse cx="210" cy="37.8" rx="3.4" ry="2.4" transform="rotate(-20 210 37.8)"/><ellipse cx="226" cy="39.0" rx="3.4" ry="2.4" transform="rotate(-20 226 39.0)"/><ellipse cx="242" cy="40.2" rx="3.4" ry="2.4" transform="rotate(-20 242 40.2)"/></g>
                  <text x="124" y="41" fill="#000" font-weight="700">A</text>
                  <path d="M132 58.0h114M132 60.4h114M132 62.8h114M132 65.2h114M132 67.6h114" stroke="#bdbdbd" stroke-width="0.7"/>
                  <g fill="#bdbdbd"><ellipse cx="146" cy="61.6" rx="3" ry="2.1" transform="rotate(-20 146 61.6)"/><ellipse cx="162" cy="60.4" rx="3" ry="2.1" transform="rotate(-20 162 60.4)"/><ellipse cx="178" cy="60.4" rx="3" ry="2.1" transform="rotate(-20 178 60.4)"/><ellipse cx="194" cy="60.4" rx="3" ry="2.1" transform="rotate(-20 194 60.4)"/><ellipse cx="210" cy="61.6" rx="3" ry="2.1" transform="rotate(-20 210 61.6)"/><ellipse cx="226" cy="61.6" rx="3" ry="2.1" transform="rotate(-20 226 61.6)"/><ellipse cx="242" cy="61.6" rx="3" ry="2.1" transform="rotate(-20 242 61.6)"/></g>
                  <text x="124" y="66" fill="#bdbdbd" font-weight="400">T</text>
                  <path d="M132 83.0h114M132 85.4h114M132 87.8h114M132 90.2h114M132 92.6h114" stroke="#bdbdbd" stroke-width="0.7"/>
                  <g fill="#bdbdbd"><ellipse cx="146" cy="90.2" rx="3" ry="2.1" transform="rotate(-20 146 90.2)"/><ellipse cx="162" cy="90.2" rx="3" ry="2.1" transform="rotate(-20 162 90.2)"/><ellipse cx="178" cy="89.0" rx="3" ry="2.1" transform="rotate(-20 178 89.0)"/><ellipse cx="194" cy="91.4" rx="3" ry="2.1" transform="rotate(-20 194 91.4)"/><ellipse cx="210" cy="90.2" rx="3" ry="2.1" transform="rotate(-20 210 90.2)"/><ellipse cx="226" cy="90.2" rx="3" ry="2.1" transform="rotate(-20 226 90.2)"/><ellipse cx="242" cy="92.6" rx="3" ry="2.1" transform="rotate(-20 242 92.6)"/></g>
                  <text x="124" y="91" fill="#bdbdbd" font-weight="400">B</text>
                </g>
                <rect class="pv-cursor" x="137" y="2" width="3" height="96" rx="1.5"/>
              </svg>
              <div class="pv-controls"><span class="chip">S</span><span class="chip on">A</span><span class="chip">T</span><span class="chip">B</span><span class="chip">&#9654;</span></div>
            </div>`,
  // A photo of a score is read, then played with a cursor moving along the staff
  sheetmusicplayer: `
            <div class="pv-player" aria-hidden="true">
              <svg class="pv-sheet" viewBox="0 0 252 104">
                <g transform="rotate(-7 38 52)">
                  <rect x="6" y="14" width="64" height="78" rx="2" fill="#fff" stroke="#000" stroke-width="1.2"/>
                  <g stroke="#a3a3a3" stroke-width=".8"><path d="M14 28h48M14 32h48M14 36h48M14 40h48M14 44h48"/><path d="M14 60h48M14 64h48M14 68h48M14 72h48M14 76h48"/></g>
                  <g fill="#000"><circle cx="22" cy="44" r="2"/><circle cx="30" cy="44" r="2"/><circle cx="38" cy="36" r="2"/><circle cx="46" cy="36" r="2"/><circle cx="54" cy="34" r="2"/><circle cx="22" cy="68" r="2"/><circle cx="32" cy="70" r="2"/><circle cx="42" cy="66" r="2"/><circle cx="52" cy="72" r="2"/></g>
                </g>
                <g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M2 14V4h10M76 4h10v10M2 90v10h10M76 100h10V90"/></g>
                <path d="M96 52h16M107 46l6 6-6 6" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <g stroke="#000" stroke-width="1"><path d="M124 32h124M124 40h124M124 48h124M124 56h124M124 64h124"/><path d="M124 32v32M248 32v32" stroke-width="1.4"/><path d="M134 72h12M150 72h12"/></g>
                <g fill="#000">
                  <ellipse cx="140" cy="72" rx="5" ry="3.6" transform="rotate(-20 140 72)"/><ellipse cx="156" cy="72" rx="5" ry="3.6" transform="rotate(-20 156 72)"/>
                  <ellipse cx="172" cy="60" rx="5" ry="3.6" transform="rotate(-20 172 60)"/><ellipse cx="188" cy="60" rx="5" ry="3.6" transform="rotate(-20 188 60)"/>
                  <ellipse cx="204" cy="56" rx="5" ry="3.6" transform="rotate(-20 204 56)"/><ellipse cx="220" cy="56" rx="5" ry="3.6" transform="rotate(-20 220 56)"/>
                  <ellipse cx="237" cy="60" rx="5" ry="3.6" transform="rotate(-20 237 60)" fill="#fff" stroke="#000" stroke-width="1.6"/>
                </g>
                <g stroke="#000" stroke-width="1.2"><path d="M144.6 71V45M160.6 71V45M176.6 59V33M192.6 59V33M208.6 55V29M224.6 55V29M241.6 59V33"/></g>
                <rect class="pv-cursor" x="131" y="22" width="3" height="58" rx="1.5"/>
              </svg>
              <div class="pv-controls"><span class="chip on">&#9654; Play</span><span class="chip">&#9833; = 100</span></div>
            </div>`,
  // A photo of a score, then the staff with the name written under every note
  notenamer: `
            <div class="pv-player" aria-hidden="true">
              <svg class="pv-sheet" viewBox="0 0 252 104">
                <g transform="rotate(-7 38 52)">
                  <rect x="6" y="14" width="64" height="78" rx="2" fill="#fff" stroke="#000" stroke-width="1.2"/>
                  <g stroke="#a3a3a3" stroke-width=".8"><path d="M14 28h48M14 32h48M14 36h48M14 40h48M14 44h48"/><path d="M14 60h48M14 64h48M14 68h48M14 72h48M14 76h48"/></g>
                  <g fill="#000"><circle cx="22" cy="44" r="2"/><circle cx="30" cy="44" r="2"/><circle cx="38" cy="40" r="2"/><circle cx="46" cy="36" r="2"/><circle cx="54" cy="36" r="2"/><circle cx="22" cy="68" r="2"/><circle cx="32" cy="70" r="2"/><circle cx="42" cy="66" r="2"/><circle cx="52" cy="72" r="2"/></g>
                </g>
                <g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M2 14V4h10M76 4h10v10M2 90v10h10M76 100h10V90"/></g>
                <path d="M96 52h16M107 46l6 6-6 6" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <g stroke="#000" stroke-width="1"><path d="M124 24h124M124 32h124M124 40h124M124 48h124M124 56h124"/><path d="M124 24v32M248 24v32" stroke-width="1.4"/></g>
                <g fill="#000"><ellipse cx="140" cy="56" rx="5" ry="3.6" transform="rotate(-20 140 56)"/><ellipse cx="156" cy="56" rx="5" ry="3.6" transform="rotate(-20 156 56)"/><ellipse cx="172" cy="52" rx="5" ry="3.6" transform="rotate(-20 172 52)"/><ellipse cx="188" cy="48" rx="5" ry="3.6" transform="rotate(-20 188 48)"/><ellipse cx="204" cy="48" rx="5" ry="3.6" transform="rotate(-20 204 48)"/><ellipse cx="220" cy="52" rx="5" ry="3.6" transform="rotate(-20 220 52)"/><ellipse cx="236" cy="56" rx="5" ry="3.6" transform="rotate(-20 236 56)"/></g>
                <g stroke="#000" stroke-width="1.2"><path d="M144.6 55V29M160.6 55V29M176.6 51V25M192.6 47V21M208.6 47V21M224.6 51V25M240.6 55V29"/></g>
                <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#000"><text x="140" y="82">E</text><text x="156" y="82">E</text><text x="172" y="82">F</text><text x="188" y="82">G</text><text x="204" y="82">G</text><text x="220" y="82">F</text><text x="236" y="82">E</text></g>
              </svg>
              <div class="pv-controls"><span class="chip on">C D E</span><span class="chip">ドレミ</span><span class="chip">Do Re Mi</span></div>
            </div>`,
  // A photo of a score, then the staff with a recorder fingering chart under every note: the start of "Twinkle, Twinkle"
  // in F, the app's sample (soprano recorder, Baroque; the holes are from the app's fingerings.json)
  sheetmusicfingerings: `
            <div class="pv-player" aria-hidden="true">
              <svg class="pv-sheet" viewBox="0 0 252 104">
                <g transform="rotate(-7 38 52)">
                  <rect x="6" y="14" width="64" height="78" rx="2" fill="#fff" stroke="#000" stroke-width="1.2"/>
                  <g stroke="#a3a3a3" stroke-width=".8"><path d="M14 28h48M14 32h48M14 36h48M14 40h48M14 44h48"/><path d="M14 60h48M14 64h48M14 68h48M14 72h48M14 76h48"/></g>
                  <g fill="#000"><circle cx="22" cy="44" r="2"/><circle cx="30" cy="44" r="2"/><circle cx="38" cy="40" r="2"/><circle cx="46" cy="36" r="2"/><circle cx="54" cy="36" r="2"/><circle cx="22" cy="68" r="2"/><circle cx="32" cy="70" r="2"/><circle cx="42" cy="66" r="2"/><circle cx="52" cy="72" r="2"/></g>
                </g>
                <g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M2 14V4h10M76 4h10v10M2 90v10h10M76 100h10V90"/></g>
                <path d="M96 52h16M107 46l6 6-6 6" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M124 8h124M124 14h124M124 20h124M124 26h124M124 32h124" stroke="#000" stroke-width="1"/><path d="M124 8v24M248 8v24" stroke="#000" stroke-width="1.4"/>
                <g fill="#000"><ellipse cx="140" cy="29" rx="4.4" ry="3.1" transform="rotate(-20 140 29)"/><ellipse cx="156" cy="29" rx="4.4" ry="3.1" transform="rotate(-20 156 29)"/><ellipse cx="172" cy="17" rx="4.4" ry="3.1" transform="rotate(-20 172 17)"/><ellipse cx="188" cy="17" rx="4.4" ry="3.1" transform="rotate(-20 188 17)"/><ellipse cx="204" cy="14" rx="4.4" ry="3.1" transform="rotate(-20 204 14)"/><ellipse cx="220" cy="14" rx="4.4" ry="3.1" transform="rotate(-20 220 14)"/><ellipse cx="236" cy="17" rx="4.4" ry="3.1" transform="rotate(-20 236 17)"/></g>
                <path d="M144 28V9M160 28V9M168 18V37M184 18V37M200 15V34M216 15V34M232 18V37" stroke="#000" stroke-width="1.2"/>
                <g fill="#fff" stroke="#a3a3a3" stroke-width=".8"><rect x="136.6" y="47.6" width="8.4" height="50" rx="4.2"/><rect x="152.6" y="47.6" width="8.4" height="50" rx="4.2"/><rect x="168.6" y="47.6" width="8.4" height="50" rx="4.2"/><rect x="184.6" y="47.6" width="8.4" height="50" rx="4.2"/><rect x="200.6" y="47.6" width="8.4" height="50" rx="4.2"/><rect x="216.6" y="47.6" width="8.4" height="50" rx="4.2"/><rect x="232.6" y="47.6" width="8.4" height="50" rx="4.2"/></g>
                <g fill="#000" stroke="#000" stroke-width=".7"><circle cx="134.4" cy="52" r="1.6"/><circle cx="140.6" cy="52" r="2.3"/><circle cx="140.6" cy="58.6" r="2.3"/><circle cx="140.6" cy="65.2" r="2.3"/><circle cx="140.6" cy="73.4" r="2.3"/><circle cx="139" cy="86.6" r="1.7"/><circle cx="142.8" cy="86.6" r="1.2"/><circle cx="139" cy="93.2" r="1.7"/><circle cx="142.8" cy="93.2" r="1.2"/><circle cx="150.4" cy="52" r="1.6"/><circle cx="156.6" cy="52" r="2.3"/><circle cx="156.6" cy="58.6" r="2.3"/><circle cx="156.6" cy="65.2" r="2.3"/><circle cx="156.6" cy="73.4" r="2.3"/><circle cx="155" cy="86.6" r="1.7"/><circle cx="158.8" cy="86.6" r="1.2"/><circle cx="155" cy="93.2" r="1.7"/><circle cx="158.8" cy="93.2" r="1.2"/><circle cx="166.4" cy="52" r="1.6"/><circle cx="172.6" cy="58.6" r="2.3"/><circle cx="182.4" cy="52" r="1.6"/><circle cx="188.6" cy="58.6" r="2.3"/><circle cx="204.6" cy="58.6" r="2.3"/><circle cx="220.6" cy="58.6" r="2.3"/><circle cx="230.4" cy="52" r="1.6"/><circle cx="236.6" cy="58.6" r="2.3"/></g>
                <g fill="#fff" stroke="#000" stroke-width=".7"><circle cx="140.6" cy="80" r="2.3"/><circle cx="156.6" cy="80" r="2.3"/><circle cx="172.6" cy="52" r="2.3"/><circle cx="172.6" cy="65.2" r="2.3"/><circle cx="172.6" cy="73.4" r="2.3"/><circle cx="172.6" cy="80" r="2.3"/><circle cx="171" cy="86.6" r="1.7"/><circle cx="174.8" cy="86.6" r="1.2"/><circle cx="171" cy="93.2" r="1.7"/><circle cx="174.8" cy="93.2" r="1.2"/><circle cx="188.6" cy="52" r="2.3"/><circle cx="188.6" cy="65.2" r="2.3"/><circle cx="188.6" cy="73.4" r="2.3"/><circle cx="188.6" cy="80" r="2.3"/><circle cx="187" cy="86.6" r="1.7"/><circle cx="190.8" cy="86.6" r="1.2"/><circle cx="187" cy="93.2" r="1.7"/><circle cx="190.8" cy="93.2" r="1.2"/><circle cx="198.4" cy="52" r="1.6"/><circle cx="204.6" cy="52" r="2.3"/><circle cx="204.6" cy="65.2" r="2.3"/><circle cx="204.6" cy="73.4" r="2.3"/><circle cx="204.6" cy="80" r="2.3"/><circle cx="203" cy="86.6" r="1.7"/><circle cx="206.8" cy="86.6" r="1.2"/><circle cx="203" cy="93.2" r="1.7"/><circle cx="206.8" cy="93.2" r="1.2"/><circle cx="214.4" cy="52" r="1.6"/><circle cx="220.6" cy="52" r="2.3"/><circle cx="220.6" cy="65.2" r="2.3"/><circle cx="220.6" cy="73.4" r="2.3"/><circle cx="220.6" cy="80" r="2.3"/><circle cx="219" cy="86.6" r="1.7"/><circle cx="222.8" cy="86.6" r="1.2"/><circle cx="219" cy="93.2" r="1.7"/><circle cx="222.8" cy="93.2" r="1.2"/><circle cx="236.6" cy="52" r="2.3"/><circle cx="236.6" cy="65.2" r="2.3"/><circle cx="236.6" cy="73.4" r="2.3"/><circle cx="236.6" cy="80" r="2.3"/><circle cx="235" cy="86.6" r="1.7"/><circle cx="238.8" cy="86.6" r="1.2"/><circle cx="235" cy="93.2" r="1.7"/><circle cx="238.8" cy="93.2" r="1.2"/></g>
              </svg>
              <div class="pv-controls"><span class="chip on">Recorder</span><span class="chip">Alto sax</span><span class="chip">Tenor sax</span></div>
            </div>`,
  // A note on the staff, the time bar running out, and the right piano key lit
  noteflash: `
            <div class="pv-player" aria-hidden="true">
              <svg class="pv-sheet" viewBox="0 0 252 104">
                <g stroke="#000" stroke-width="1"><path d="M56 6h140M56 13h140M56 20h140M56 27h140M56 34h140"/><path d="M56 6v28M196 6v28" stroke-width="1.4"/></g>
                <ellipse cx="126" cy="16.5" rx="5" ry="3.6" transform="rotate(-20 126 16.5)" fill="#000"/>
                <path d="M121.4 17.5v20" stroke="#000" stroke-width="1.2"/>
                <rect x="56" y="45" width="140" height="4" rx="2" fill="#e5e5e5"/><rect x="56" y="45" width="88" height="4" rx="2" fill="#000"/>
                <g><rect x="56" y="58" width="20" height="42" fill="#b2f2bb" stroke="#000" stroke-width="1.2"/><rect x="76" y="58" width="20" height="42" fill="#fff" stroke="#000" stroke-width="1.2"/><rect x="96" y="58" width="20" height="42" fill="#fff" stroke="#000" stroke-width="1.2"/><rect x="116" y="58" width="20" height="42" fill="#fff" stroke="#000" stroke-width="1.2"/><rect x="136" y="58" width="20" height="42" fill="#fff" stroke="#000" stroke-width="1.2"/><rect x="156" y="58" width="20" height="42" fill="#fff" stroke="#000" stroke-width="1.2"/><rect x="176" y="58" width="20" height="42" fill="#fff" stroke="#000" stroke-width="1.2"/></g>
                <g><rect x="70" y="58" width="12" height="25" fill="#000"/><rect x="90" y="58" width="12" height="25" fill="#000"/><rect x="130" y="58" width="12" height="25" fill="#000"/><rect x="150" y="58" width="12" height="25" fill="#000"/><rect x="170" y="58" width="12" height="25" fill="#000"/></g>
                <path d="M62 92l3 3 6-6" fill="none" stroke="#0b5d1e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <div class="pv-controls"><span class="chip on">Lv1&#8211;10</span><span class="chip">C D E</span><span class="chip">&#12489;&#12524;&#12511;</span></div>
            </div>`,
  // The play screen: a 6×6 board of note tiles (colours as in the app) with a chain traced in scale order
  // (G major: G A B C D E), and the score, time bar and tool buttons beside it
  notechain: `
            <div class="pv-player" aria-hidden="true">
              <svg class="pv-chain" viewBox="0 0 300 168" width="300" height="168">
                <rect width="300" height="168" rx="14" fill="#2c2036"/>
                <rect x="8" y="8" width="152" height="152" rx="10" fill="#1a1220"/>
                <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="800" text-anchor="middle" fill="#1d1320"><rect x="9.5" y="11.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="9.5" y="9.5" width="22.3" height="22.3" rx="5.5" fill="#b197fc"/><text x="20.7" y="24.5">B</text><rect x="34.9" y="11.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="34.9" y="9.5" width="22.3" height="22.3" rx="5.5" fill="#5c7cfa"/><text x="46.0" y="24.5">A</text><rect x="60.2" y="11.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="60.2" y="9.5" width="22.3" height="22.3" rx="5.5" fill="#ff6b6b"/><text x="71.3" y="24.5">C</text><rect x="85.5" y="11.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="85.5" y="9.5" width="22.3" height="22.3" rx="5.5" fill="#ffd43b"/><text x="96.7" y="24.5">E</text><rect x="110.9" y="11.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="110.9" y="9.5" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="122.0" y="24.5">G</text><rect x="136.2" y="11.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="136.2" y="9.5" width="22.3" height="22.3" rx="5.5" fill="#ffd43b" stroke="#fff" stroke-width="2"/><text x="147.3" y="24.5">E</text><rect x="9.5" y="36.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="9.5" y="34.9" width="22.3" height="22.3" rx="5.5" fill="#69db7c"/><text x="20.7" y="49.8" font-size="8.5">F&#9839;</text><rect x="34.9" y="36.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="34.9" y="34.9" width="22.3" height="22.3" rx="5.5" fill="#ffa94d"/><text x="46.0" y="49.8">D</text><rect x="60.2" y="36.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="60.2" y="34.9" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="71.3" y="49.8">G</text><rect x="85.5" y="36.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="85.5" y="34.9" width="22.3" height="22.3" rx="5.5" fill="#b197fc"/><text x="96.7" y="49.8">B</text><rect x="110.9" y="36.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="110.9" y="34.9" width="22.3" height="22.3" rx="5.5" fill="#ffa94d" stroke="#fff" stroke-width="2"/><text x="122.0" y="49.8">D</text><rect x="136.2" y="36.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="136.2" y="34.9" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="147.3" y="49.8">G</text><rect x="9.5" y="61.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="9.5" y="60.2" width="22.3" height="22.3" rx="5.5" fill="#ffa94d"/><text x="20.7" y="75.1">D</text><rect x="34.9" y="61.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="34.9" y="60.2" width="22.3" height="22.3" rx="5.5" fill="#5c7cfa"/><text x="46.0" y="75.1">A</text><rect x="60.2" y="61.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="60.2" y="60.2" width="22.3" height="22.3" rx="5.5" fill="#b197fc" stroke="#fff" stroke-width="2"/><text x="71.3" y="75.1">B</text><rect x="85.5" y="61.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="85.5" y="60.2" width="22.3" height="22.3" rx="5.5" fill="#ff6b6b" stroke="#fff" stroke-width="2"/><text x="96.7" y="75.1">C</text><rect x="110.9" y="61.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="110.9" y="60.2" width="22.3" height="22.3" rx="5.5" fill="#ff6b6b"/><text x="122.0" y="75.1">C</text><rect x="136.2" y="61.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="136.2" y="60.2" width="22.3" height="22.3" rx="5.5" fill="#ff6b6b"/><text x="147.3" y="75.1">C</text><rect x="9.5" y="87.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="9.5" y="85.5" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="20.7" y="100.5">G</text><rect x="34.9" y="87.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="34.9" y="85.5" width="22.3" height="22.3" rx="5.5" fill="#5c7cfa" stroke="#fff" stroke-width="2"/><text x="46.0" y="100.5">A</text><rect x="60.2" y="87.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="60.2" y="85.5" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="71.3" y="100.5">G</text><rect x="85.5" y="87.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="85.5" y="85.5" width="22.3" height="22.3" rx="5.5" fill="#ffa94d"/><text x="96.7" y="100.5">D</text><rect x="110.9" y="87.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="110.9" y="85.5" width="22.3" height="22.3" rx="5.5" fill="#ff6b6b"/><text x="122.0" y="100.5">C</text><rect x="136.2" y="87.0" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="136.2" y="85.5" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="147.3" y="100.5">G</text><rect x="9.5" y="112.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="9.5" y="110.9" width="22.3" height="22.3" rx="5.5" fill="#66d9e8" stroke="#fff" stroke-width="2"/><text x="20.7" y="125.8">G</text><rect x="34.9" y="112.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="34.9" y="110.9" width="22.3" height="22.3" rx="5.5" fill="#ffa94d"/><text x="46.0" y="125.8">D</text><rect x="60.2" y="112.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="60.2" y="110.9" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="71.3" y="125.8">G</text><rect x="85.5" y="112.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="85.5" y="110.9" width="22.3" height="22.3" rx="5.5" fill="#5c7cfa"/><text x="96.7" y="125.8">A</text><rect x="110.9" y="112.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="110.9" y="110.9" width="22.3" height="22.3" rx="5.5" fill="#ffd43b"/><text x="122.0" y="125.8">E</text><rect x="136.2" y="112.4" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="136.2" y="110.9" width="22.3" height="22.3" rx="5.5" fill="#ffd43b"/><text x="147.3" y="125.8">E</text><rect x="9.5" y="137.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="9.5" y="136.2" width="22.3" height="22.3" rx="5.5" fill="#ffa94d"/><text x="20.7" y="151.1">D</text><rect x="34.9" y="137.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="34.9" y="136.2" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="46.0" y="151.1">G</text><rect x="60.2" y="137.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="60.2" y="136.2" width="22.3" height="22.3" rx="5.5" fill="#ffa94d"/><text x="71.3" y="151.1">D</text><rect x="85.5" y="137.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="85.5" y="136.2" width="22.3" height="22.3" rx="5.5" fill="#ffa94d"/><text x="96.7" y="151.1">D</text><rect x="110.9" y="137.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="110.9" y="136.2" width="22.3" height="22.3" rx="5.5" fill="#ff6b6b"/><text x="122.0" y="151.1">C</text><rect x="136.2" y="137.7" width="22.3" height="22.3" rx="5.5" fill="#000" opacity=".35"/><rect x="136.2" y="136.2" width="22.3" height="22.3" rx="5.5" fill="#66d9e8"/><text x="147.3" y="151.1">G</text></g>
                <polyline points="20.7,122.0 46.0,96.7 71.3,71.3 96.7,71.3 122.0,46.0 147.3,20.7" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                <g font-family="ui-sans-serif, system-ui, sans-serif" font-weight="800" fill="#f7e9ff">
                  <text x="176" y="70" font-size="28">1,240</text>
                  <text x="284" y="34" font-size="13" text-anchor="end">42</text>
                </g>
                <rect x="176" y="84" width="108" height="6" rx="3" fill="#1a1220"/>
                <rect x="176" y="84" width="76" height="6" rx="3" fill="#ff7a59"/>
                <g fill="#3a2c46"><rect x="176" y="102" width="52" height="24" rx="7"/><rect x="232" y="102" width="24" height="24" rx="7"/><rect x="260" y="102" width="24" height="24" rx="7"/></g>
                <g fill="none" stroke="#f7e9ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M186 110h4l8 8h4M186 118h4l8-8h4"/><path d="M242 109v10M246 109v10"/><path d="M267 112a5 5 0 1 0 2-3l-1-3m1 3h-3"/></g>
              </svg>
            </div>`,
  // A waveform with an A-B loop, played slower with the pitch unchanged
  looptrainer: `
            <div class="pv-loop" aria-hidden="true">
              <svg class="pv-wave" viewBox="0 0 252 100">
                <rect x="97" y="8" width="70" height="84" fill="#000" fill-opacity=".06"/>
                <path d="M10 47v6 M16 43.5v13 M22 39.5v21 M28 36v28 M34 33.5v33 M40 33v34 M46 35v30 M52 39.5v21 M58 44.5v11 M64 44.5v11 M70 40.5v19 M76 39v22 M82 39v22 M88 40.5v19 M94 42.5v15 M172 44v12 M178 41v18 M184 38.5v23 M190 36.5v27 M196 36v28 M202 38v24 M208 42v16 M214 47v6 M220 41.5v17 M226 37v26 M232 35v30 M238 35v30 M244 37v26" stroke="#a3a3a3" stroke-width="3" stroke-linecap="round"/>
                <path d="M100 44.5v11 M106 46v8 M112 47v6 M118 46.5v7 M124 47v6 M130 47v6 M136 46.5v7 M142 46v8 M148 46v8 M154 46v8 M160 46.5v7 M166 46v8" stroke="#000" stroke-width="3" stroke-linecap="round"/>
                <g fill="#000"><path d="M96 8h2v84h-2z"/><rect x="96" y="8" width="12" height="11"/><path d="M166 8h2v84h-2z"/><rect x="156" y="8" width="12" height="11"/></g>
                <g fill="#fff" font-family="ui-sans-serif, system-ui, sans-serif" font-size="8.5" font-weight="700" text-anchor="middle"><text x="102" y="16.5">A</text><text x="162" y="16.5">B</text></g>
                <rect class="pv-loopcursor" x="98" y="8" width="2" height="84" rx="1"/>
              </svg>
              <div class="pv-controls"><span class="chip on">70%</span><span class="chip">Key +2</span><span class="chip">+2% / loop</span></div>
            </div>`,
  vocalladder: ladderPreview(),
  // A chord chart turned into bass, piano and drum parts, with a recorded vocal on top
  demotrackmaker: `
            <div class="pv-stems" aria-hidden="true">
              <svg class="pv-mixer" viewBox="0 0 252 100">
                <g fill="none" stroke="#d4d4d4" stroke-width="1.2"><rect x="44" y="2" width="48" height="16" rx="4"/><rect x="96" y="2" width="48" height="16" rx="4"/><rect x="148" y="2" width="48" height="16" rx="4"/><rect x="200" y="2" width="48" height="16" rx="4"/></g>
                <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="9" font-weight="700" text-anchor="middle"><text x="68" y="13.5">C</text><text x="120" y="13.5">Am</text><text x="172" y="13.5">F</text><text x="224" y="13.5">G</text></g>
                <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="8.5" font-weight="700"><text x="2" y="35">Bass</text><text x="2" y="55">Piano</text><text x="2" y="75">Drums</text><text x="2" y="95" fill="#a3a3a3">Vocal</text></g>
                <g stroke="#000" stroke-width="3" stroke-linecap="round"><path d="M46 36h9M58 36h9M70 36h9M82 36h8M98 32h9M110 32h9M122 32h9M134 32h8M150 38h9M162 38h9M174 38h9M186 38h8M202 34h9M214 34h9M226 34h9M238 30h8"/></g>
                <g stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M46 48h44M46 52h44M46 56h44M98 50h44M98 54h44M98 58h44M150 47h44M150 51h44M150 55h44M202 49h44M202 53h44M202 57h44"/></g>
                <g fill="#000"><circle cx="47" cy="78" r="2.2"/><circle cx="73" cy="72" r="2.2"/><circle cx="99" cy="78" r="2.2"/><circle cx="125" cy="72" r="2.2"/><circle cx="151" cy="78" r="2.2"/><circle cx="177" cy="72" r="2.2"/><circle cx="203" cy="78" r="2.2"/><circle cx="229" cy="72" r="2.2"/></g>
                <g fill="#737373"><circle cx="60" cy="66" r="1.6"/><circle cx="86" cy="66" r="1.6"/><circle cx="112" cy="66" r="1.6"/><circle cx="138" cy="66" r="1.6"/><circle cx="164" cy="66" r="1.6"/><circle cx="190" cy="66" r="1.6"/><circle cx="216" cy="66" r="1.6"/><circle cx="242" cy="66" r="1.6"/></g>
                <path d="M46 92l4-5 3 9 4-11 3 12 4-8 4 5 3-3 5 1h6M100 92l4-6 3 10 4-12 3 13 4-9 4 6 3-3 5 1h6M154 92l4-5 3 9 4-11 3 12 4-8 4 5 3-3 5 1h6M208 92l4-6 3 10 4-12 3 13 4-9 4 6 3-3 5 1" fill="none" stroke="#a3a3a3" stroke-width="1.4" stroke-linejoin="round"/>
              </svg>
              <div class="pv-controls"><span class="chip on">● REC</span><span class="chip">FX</span><span class="chip">WAV</span><span class="chip">MIDI</span></div>
            </div>`,
  // The original melody (grey bars) with the singer's pitch drawn over it: green on pitch, red where it
  // went flat; a keyboard on the left and the playing position as a black line
  karaoketrainer: `
            <div class="pv-stems" aria-hidden="true">
              <svg class="pv-mixer" viewBox="0 0 252 100">
                <g fill="#fafafa"><rect x="16" y="14" width="236" height="12"/><rect x="16" y="38" width="236" height="12"/><rect x="16" y="74" width="236" height="12"/></g>
                <g fill="#262626"><rect x="0" y="14" width="10" height="12"/><rect x="0" y="38" width="10" height="12"/><rect x="0" y="74" width="10" height="12"/></g>
                <path d="M15.5 0v100" stroke="#d4d4d4" stroke-width="1"/>
                <g stroke="#cfcfcf" stroke-width="7" stroke-linecap="round"><path d="M26 80h30M66 62h30M106 44h34M150 62h28M188 32h30M228 44h20"/></g>
                <g fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M26 80.5h30M66 62.5h30" stroke="#15803d"/><path d="M107 54c6-1 9-5 12-7" stroke="#dc2626"/><path d="M119 47h20" stroke="#b45309"/><path d="M150 62.5h14" stroke="#15803d"/></g>
                <path d="M164 0v100" stroke="#000" stroke-width="1.6"/>
              </svg>
              <div class="pv-controls"><span class="chip on">● Sing</span><span class="chip">Vocal 0%</span><span class="chip">Key −2</span></div>
            </div>`,
  // The piano roll of the app: chord names on top, the vocal melody (grey line) and the harmony notes a 3rd above
  // (black bars), the play position as a black line
  vocalharmonymaker: `
            <div class="pv-stems" aria-hidden="true">
              <svg class="pv-mixer" viewBox="0 0 252 100">
                <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="9" font-weight="700"><text x="4" y="11">Am</text><text x="66" y="11">F</text><text x="128" y="11">C</text><text x="190" y="11">G</text></g>
                <path d="M0 17h252" stroke="#e5e5e5" stroke-width="1"/>
                <g stroke="#000" stroke-width="6" stroke-linecap="butt"><path d="M4 34h40M48 28h12M66 42h44M128 32h36M168 48h16M190 38h56"/></g>
                <g fill="none" stroke="#a3a3a3" stroke-width="2" stroke-linecap="round"><path d="M4 58c5-2 10 2 15 0s10 2 15 0 6 1 10 0M48 52h12M66 66c6-2 12 2 18 0s12 2 18 0 5 1 8 0M128 56c5-2 10 2 15 0s10 2 15 0 4 1 6 0M168 72h16M190 62c6-2 12 2 18 0s12 2 18 0 10 1 20 0"/></g>
                <path d="M112 17v83" stroke="#000" stroke-width="1.6"/>
              </svg>
              <div class="pv-controls"><span class="chip on">3rd above</span><span class="chip">Guide</span><span class="chip">MP3</span></div>
            </div>`,
};

// Tags: a fixed vocabulary, so the same thing always has the same name (in both languages).
// Each app gets every one that fits (one or more) in APPS (`tags`), shown on its card. Pick from two sides:
// what you start from (sheet music / your audio) and what you want to do or who it is for.
// Add a new tag only when it fits two or more apps or names a clear purpose (e.g. live), and keep the list short.
export const TAGS = {
  sheet: { en: "Sheet music", ja: "楽譜" },
  audio: { en: "Audio files", ja: "音源" },
  singing: { en: "Singing", ja: "歌" },
  harmony: { en: "Harmony", ja: "ハモリ" },
  choir: { en: "Choir", ja: "合唱" },
  notenames: { en: "Note names", ja: "ドレミ" },
  game: { en: "Game", ja: "ゲーム" },
  ear: { en: "Learn by ear", ja: "耳コピ" },
  key: { en: "Key change", ja: "キー変更" },
  chords: { en: "Chords", ja: "コード" },
  guitar: { en: "Guitar", ja: "ギター" },
  wind: { en: "Wind instruments", ja: "管楽器" },
  band: { en: "Band", ja: "バンド" },
  live: { en: "Live", ja: "ライブ" },
  recording: { en: "Recording", ja: "録音" },
  songwriting: { en: "Songwriting", ja: "作曲" },
};

// 並び順 = トップページ・ポリシーの一覧の順。人気のアプリを上に、関連するアプリを隣どうしに置く
// （楽譜 → 歌・ボーカル → 音源で練習・制作 → コード・ギター・バンド）。アプリを足すときも、末尾ではなく関連するグループに入れる。
// more: 各アプリの下の 3 つ目のリンク（ランダムに 1 つ紹介。/more-apps.js、more-apps.mjs）に出す一言。何ができるかを短く。
// ko は韓国語のページがあるアプリ（Note Namer・Note Flash）の上で使う（省略すると英語）。koPage: そのアプリに /ko/ があるとき。
export const APPS = [
  {
    slug: "sheetmusicplayer",
    name: "Sheet Music Player",
    tags: ["sheet", "key"],
    more: { en: "Play sheet music from a photo", ja: "楽譜の写真を読み取って再生", ko: "악보 사진을 읽어 재생하기" },
    en: {
      lead: "Photograph a score or open an image or PDF: the notes are read in your browser and played back, with a cursor moving along the staff.",
      points: ["Tempo read from the score, adjustable", "Fix wrong notes in a piano roll", "Phones and computers"],
      guides: [["guide", "How to use"], ["photo-tips", "Photo tips for sheet music"], ["fix-errors", "Fixing reading mistakes"], ["tempo-markings", "Tempo markings and BPM"], ["musicxml", "What is MusicXML?"], ["what-is-omr", "How music recognition works"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "楽譜を写真に撮るか、画像・PDF を開くと、ブラウザの中で音符を読み取って再生。五線の上をカーソルが進みます。",
      points: ["テンポは楽譜から読み取り、変更も可", "間違いはピアノロールで修正", "スマホ・PC 対応"],
      guides: [["guide", "使い方ガイド"], ["photo-tips", "楽譜の撮り方のコツ"], ["fix-errors", "読み取りミスの直し方"], ["tempo-markings", "速度記号と BPM の一覧"], ["musicxml", "MusicXML とは"], ["what-is-omr", "楽譜を読み取る仕組み（OMR）"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "notenamer",
    name: "Note Namer",
    tags: ["sheet", "notenames", "key"],
    more: { en: "Write the note names under your sheet music", ja: "楽譜の音符の下にドレミを書く", ko: "악보의 음표 아래에 계이름 적기", koPage: true },
    en: {
      lead: "Take a photo of sheet music, and the name of every note is written under it: C D E, Do Re Mi, ドレミ, 도레미 and more, with the sharps and flats of the key signature. Print it, or save and share it as images.",
      points: ["10 naming systems, movable Do too", "Print on A4, save or share as images", "Read in your browser, no upload"],
      guides: [["guide", "How to use"], ["note-name-chart", "Note name chart"], ["reading-notes", "Reading notes on the staff"], ["sharps-and-flats", "Sharps, flats, and key signatures"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "楽譜を写真に撮ると、すべての音符の下にドレミ（音名）を書きます。調号の ♯・♭ も反映し、C D E・도레미・移動ドなどにも切り替えられます。A4 で印刷、画像で保存・共有も。",
      points: ["書き方 10 種類（移動ドも）", "A4 で印刷・画像で保存・共有", "ブラウザ内で読み取り・アップロードなし"],
      guides: [["guide", "使い方ガイド"], ["note-name-chart", "音名の対応表"], ["reading-notes", "五線譜の音の読み方"], ["sharps-and-flats", "♯・♭と調号の読み方"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "sheetmusicfingerings",
    name: "Sheet Music Fingerings",
    tags: ["sheet", "notenames", "key", "wind"],
    more: { en: "Add recorder or sax fingerings to a score", ja: "楽譜にリコーダー・サックスの運指図を付ける", ko: "악보에 리코더·색소폰 운지표 넣기" },
    en: {
      lead: "Take a photo of sheet music, and a fingering chart appears under every note, for soprano and alto recorder and for alto and tenor saxophone. Piano and vocal music can be rewritten for the saxophone.",
      points: ["Baroque and German recorder", "Print on A4, save or share as images", "Read in your browser, no upload"],
      guides: [["guide", "How to use"], ["soprano-recorder-fingering-chart", "Soprano recorder fingering chart"], ["alto-recorder-fingering-chart", "Alto recorder fingering chart"], ["saxophone-fingering-chart", "Saxophone fingering chart"], ["transposing-for-saxophone", "Transposing for saxophone"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "楽譜を写真に撮ると、すべての音符の下に運指図を付けます。ソプラノ・アルトリコーダーと、アルト・テナーサックスに対応。ピアノや歌の楽譜をサックス用に書き直すこともできます。",
      points: ["バロック式・ジャーマン式に対応", "A4 で印刷・画像で保存・共有", "ブラウザ内で読み取り・アップロードなし"],
      guides: [["guide", "使い方ガイド"], ["soprano-recorder-fingering-chart", "ソプラノリコーダーの運指表"], ["alto-recorder-fingering-chart", "アルトリコーダーの運指表"], ["saxophone-fingering-chart", "サックスの運指表"], ["transposing-for-saxophone", "サックス用に移調する方法"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "noteflash",
    name: "Note Flash",
    tags: ["sheet", "notenames", "game"],
    more: { en: "A game for reading notes on the staff", ja: "五線譜の音符を読むゲーム", ko: "오선보의 음표를 읽는 게임", koPage: true },
    en: {
      lead: "A note reading game: a note or a chord appears on the staff, and you press the right piano key before time runs out. Ten small steps from the notes around middle C to the bass clef, key signatures and the grand staff.",
      points: ["10 levels, chords, and a HARD mode", "Shows the notes you miss most", "Phones and computers, no sign-up"],
      guides: [["guide", "How to play"], ["read-faster", "Reading notes faster"], ["bass-clef", "Bass clef and ledger lines"], ["key-signatures", "Reading key signatures"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "五線譜に出た音符や和音を、時間切れになる前にピアノの鍵盤で答える譜読みゲーム。真ん中のドのまわりから、ヘ音記号・調号・大譜表まで 10 段階で少しずつ。",
      points: ["10 レベル・和音・HARD モード", "苦手な音がわかる・練習できる", "スマホ・PC 対応、登録不要"],
      guides: [["guide", "遊び方"], ["read-faster", "譜読みを速くするコツ"], ["bass-clef", "ヘ音記号と加線の音の覚え方"], ["key-signatures", "調号をすばやく読むコツ"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "notechain",
    name: "Note Chain",
    tags: ["notenames", "game"],
    more: { en: "A puzzle of linking notes in scale order", ja: "ドレミの順につなげる音楽パズル", ko: "계이름 순서로 잇는 음악 퍼즐" },
    en: {
      lead: "A music puzzle game: trace neighbouring note tiles in scale order (C D E or Do Re Mi, up or down) to clear them, against a 60-second clock. Pick any of the 15 major keys and beat your best score; on harder levels, fake notes without the key's sharp or flat are mixed in.",
      points: ["15 major keys, 3 difficulties", "See and hear each key's scale", "Phones and computers, no sign-up"],
      guides: [["guide", "How to play"], ["major-scales", "The 15 major scales"], ["circle-of-fifths", "The circle of fifths"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "音名のタイルをドレミの順になぞって消す音楽パズル。15 の長調から選んで、60 秒で自己ベストを目指します。難易度を上げると、調号の ♯・♭ がつかないニセモノが混ざります。",
      points: ["15 の長調・3 段階の難易度", "調ごとの音階を見て・聞ける", "スマホ・PC 対応、登録不要"],
      guides: [["guide", "遊び方"], ["major-scales", "15の長調の音階"], ["circle-of-fifths", "五度圏"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "partpracticeplayer",
    name: "Part Practice Player",
    tags: ["sheet", "choir", "singing", "key"],
    more: { en: "Practice your choir part from the score", ja: "合唱の楽譜で自分のパートを練習", ko: "합창 악보로 내 파트 연습하기" },
    en: {
      lead: "Choir part practice: photograph a choral score, choose your part, and hear it louder than the others — or alone, or everything but yours. Two voices on one staff are split, and the piano becomes the accompaniment.",
      points: ["Mine louder / only / all but mine", "Slow it down, loop measures, transpose", "Phones and computers; MP3 for your choir"],
      guides: [["guide", "How to use"], ["learn-your-part", "How to learn your choir part"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "合唱の楽譜を撮るだけで音取り音源に。自分のパートを選ぶと大きく、ほかを小さく鳴らします（自分のみ・自分以外も）。1 段の 2 声部も分け、ピアノは伴奏としてあり・なしを切り替えられます。",
      points: ["自分を強調・自分のみ・自分以外", "テンポ変更・ループ・移調", "スマホ・PC 対応、MP3 で仲間に共有"],
      guides: [["guide", "使い方ガイド"], ["learn-your-part", "合唱の音取りのやり方"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "sheetmusicharmonizer",
    name: "Sheet Music Harmonizer",
    tags: ["sheet", "harmony", "chords", "key"],
    more: { en: "Add a harmony to a melody on sheet music", ja: "楽譜のメロディにハモリを付ける", ko: "악보의 멜로디에 화음 넣기" },
    en: {
      lead: "Add harmony to sheet music: take a photo of a score, and the app finds the melody, works out the chords, and writes a harmony part a 3rd above, a 3rd below, or a 6th below. Change the chords, transpose, play, and save it as MusicXML, MIDI, MP3, or PDF.",
      points: ["Harmony a 3rd above, a 3rd below, or a 6th below", "Chords from the score, the piano, or the melody; editable", "Read in your browser, no upload"],
      guides: [["guide", "How to use"], ["harmony-practice", "How to practice singing harmony"], ["chords", "How the chords are found, and how to fix them"], ["how-it-works", "How the harmony is written"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "楽譜の写真からハモリを自動で作ります。メロディを見つけてコードを推定し、3度上・3度下・6度下のハモリを楽譜に書き加えます。コードの修正・移調・再生、MusicXML・MIDI・MP3・PDF で保存も。",
      points: ["ハモリは 3度上・3度下・6度下", "コードは楽譜・伴奏・メロディから推定、修正可", "ブラウザ内で処理・アップロードなし"],
      guides: [["guide", "使い方ガイド"], ["harmony-practice", "ハモリの練習のしかた"], ["chords", "コードの推定と直し方"], ["how-it-works", "ハモリを作るしくみ"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "vocalharmonymaker",
    name: "Vocal Harmony Maker",
    tags: ["audio", "harmony", "singing", "key"],
    more: { en: "Add a harmony to the vocals of a song", ja: "曲のボーカルにハモリを付ける", ko: "노래의 보컬에 화음 넣기" },
    en: {
      lead: "Add a harmony to the vocals of a song. AI separates the vocals in your browser, the app finds the chords, and adds a harmony a 3rd or a 5th above or below, sung in the singer's own voice, with a guide tone to practice along.",
      points: ["Upper / lower, 3rd / 5th", "Edit the chords, change the key", "Audio and video files; MP3 save"],
      guides: [["guide", "How to use"], ["harmony", "Practicing harmonies"], ["chords-and-key", "Chords, tempo, and key change"], ["how-it-works", "How the harmony is made"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "曲のボーカルにハモリを付けます。AI でボーカルをブラウザの中で分離し、コードを推定して、3 度・5 度の上ハモ・下ハモを歌っている人の声のまま作成。練習用のガイド音つきです。",
      points: ["上ハモ・下ハモ、3 度・5 度", "コードの修正・キー変更", "音声・動画ファイル、MP3 で保存"],
      guides: [["guide", "使い方ガイド"], ["harmony", "ハモリの練習"], ["chords-and-key", "コード・テンポの推定とキーの変更"], ["how-it-works", "ボーカルからハモリを作る仕組み"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "karaoketrainer",
    name: "Karaoke Trainer",
    tags: ["audio", "singing", "key", "recording"],
    more: { en: "Sing along and check your pitch", ja: "歌って自分の音程をチェック", ko: "노래하며 내 음정 확인하기" },
    en: {
      lead: "Load a song you have and turn the vocals down with AI. When you sing, your pitch is drawn over the original melody, so you can see at a glance where you went sharp or flat. It can also measure your comfortable vocal range, and change the key.",
      points: ["Vocal 0–100%", "Listen back to your take with the song", "Key suggestion for your range (optional)"],
      guides: [["guide", "How to use"], ["find-your-key", "Finding your key"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "手持ちの曲を読み込むと、AI でボーカルを小さくでき、歌うと原曲のメロディに自分の音程が重なって表示されます。どこで高すぎた・低すぎたかが一目でわかります。歌いやすい音域を計測する機能もあり、キー変更にも対応。",
      points: ["ボーカル 0〜100%", "歌った録音を曲と重ねて聴き直し", "音域からおすすめキー（任意）"],
      guides: [["guide", "使い方ガイド"], ["find-your-key", "歌いやすいキーの見つけ方"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "vocalladder",
    name: "Vocal Ladder",
    tags: ["singing", "choir"],
    more: { en: "Piano accompaniment for vocal warm-ups", ja: "発声練習のピアノ伴奏を自動で", ko: "발성 연습용 피아노 반주" },
    en: {
      lead: "A piano accompanist for vocal warm-ups: it plays an exercise such as Do-Re-Mi-Fa-Sol-Fa-Mi-Re-Do and moves it up a half step at a time, from the key you start on to the key you end on.",
      points: ["Built-in and your own patterns", "Practice sets that play straight through", "Share sets as a file"],
      guides: [["guide", "How to use"], ["patterns", "Writing your own patterns"], ["warmup-scales", "Warm-up scales and your range"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "発声練習のピアノ伴奏を自動で。ドレミファソファミレドなどの練習を、開始のキーから終了のキーまで半音ずつ上げながら弾きます。",
      points: ["基本のパターンとオリジナル", "練習セットを続けて再生", "セットをファイルで共有"],
      guides: [["guide", "使い方ガイド"], ["patterns", "練習パターンの書き方"], ["warmup-scales", "発声練習の音階と音域の決め方"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "looptrainer",
    name: "Loop Trainer",
    tags: ["audio", "ear", "key"],
    more: { en: "Slow down a song and loop any section", ja: "曲のテンポを落としてループ練習", ko: "곡의 템포를 늦춰 반복 연습하기" },
    en: {
      lead: "Change the key and the tempo of a song you have freely, and loop any section. Slowing down keeps the pitch, so it is made for learning by ear.",
      points: ["50–150% speed, key ±6", "Loops snap to the detected beat", "Speeds up a little on every loop"],
      guides: [["guide", "How to use"], ["learn-by-ear", "Learning by ear"], ["speed-up-practice", "Speeding up step by step"], ["change-key", "Changing the key"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "手持ちの音源のキーとテンポを自由に変えて、好きな区間をループ再生。スロー再生でも音程は変わらないので、耳コピ・フレーズ練習に。",
      points: ["速度 50〜150%・キー ±6", "検出した拍にループが吸着", "1 周ごとに少しずつ速く"],
      guides: [["guide", "使い方ガイド"], ["learn-by-ear", "耳コピのやり方"], ["speed-up-practice", "少しずつ速くする練習法"], ["change-key", "キー変更の使い方"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "demotrackmaker",
    name: "Demo Track Maker",
    tags: ["songwriting", "chords", "guitar", "recording"],
    more: { en: "Make a backing track from chords", ja: "コード進行から伴奏を作成", ko: "코드 진행으로 반주 만들기" },
    en: {
      lead: "Type a chord progression and get bass, piano and drums that vary like a real band, then record your voice or guitar on top to make a demo of your song. Effects, and export to WAV, MP3, MIDI or a project file.",
      points: ["Backing from chords, edit any note", "Record and line up takes", "WAV / MP3 / MIDI export"],
      guides: [["guide", "How to use"], ["make-a-demo", "Making a song demo"], ["chord-symbols", "Chord symbols"], ["backing-patterns", "Backing patterns by genre"], ["recording-tips", "Recording tips"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "コード進行を入れると、人が弾くように変化するベース・ピアノ・ドラムの伴奏を自動で作成。その上に歌やギターを重ねて録音し、デモ音源を作れます。エフェクト、WAV・MP3・MIDI・プロジェクトへの書き出しも。",
      points: ["コードから伴奏、1 音ずつ編集", "録音とテイクの位置合わせ", "WAV・MP3・MIDI に書き出し"],
      guides: [["guide", "使い方ガイド"], ["make-a-demo", "デモ音源の作り方"], ["chord-symbols", "コードネームの読み方"], ["backing-patterns", "ジャンル別・伴奏パターン"], ["recording-tips", "宅録のコツ"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "chordtransposer",
    name: "Chord Transposer",
    tags: ["chords", "key", "guitar"],
    more: { en: "Transpose a chord chart to any key", ja: "コード譜を好きなキーに移調", ko: "코드 악보를 원하는 키로 조옮김" },
    en: {
      lead: "Transpose chord charts by any number of semitones. Paste text, or open TXT, PDF, and image files with built-in OCR.",
      points: ["Sharps / flats notation switch", "Reads scanned PDFs and photos", "Preview, print, and save"],
      guides: [["guide", "How to use"], ["transposition-basics", "Transposing chords: the basics"], ["capo-chart", "Capo chart"], ["key-chart", "Chords in every key"], ["sharps-and-flats", "Sharps or flats?"], ["chordpro", "The ChordPro format"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "コード譜を半音単位で移調。貼り付けたテキストのほか、TXT・PDF・画像ファイルも OCR で読み込めます。",
      points: ["# / ♭ 表記の切り替え", "スキャン PDF や写真も読み込み", "プレビュー・印刷・保存"],
      guides: [["guide", "使い方ガイド"], ["transposition-basics", "移調・転調の基礎"], ["capo-chart", "カポ位置の早見表"], ["key-chart", "キー別のコード表"], ["sharps-and-flats", "# と ♭ の使い分け"], ["chordpro", "ChordPro 形式の解説"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "guitarchordfinder",
    name: "Guitar Chord Finder",
    tags: ["guitar", "chords"],
    more: { en: "Find guitar chord shapes in any tuning", ja: "ギターコードの押さえ方を探す", ko: "기타 코드 잡는 법 찾기" },
    en: {
      lead: "Chord shapes for DADGAD, Open G, Drop D, and any custom tuning, in low, middle, and high positions.",
      points: ["Tap a shape to hear it", "Name a chord from the frets", "Custom tunings"],
      guides: [["guide", "How to use"], ["alternate-tunings", "Alternate tunings explained"], ["dadgad-chords", "DADGAD chords"], ["open-g-chords", "Open G chords"], ["open-d-and-drop-d-chords", "Drop D and Open D chords"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "DADGAD・オープン G・ドロップ D など、変則チューニングのコードの押さえ方をロー・ミドル・ハイの 3 ポジションで。",
      points: ["タップで音を確認", "押さえた形からコード名を判定", "自由なチューニングにも対応"],
      guides: [["guide", "使い方ガイド"], ["alternate-tunings", "変則チューニング入門"], ["dadgad-chords", "DADGAD のコード"], ["open-g-chords", "オープン G のコード"], ["open-d-and-drop-d-chords", "ドロップ D・オープン D のコード"], ["faq", "よくある質問"]],
    },
  },
  {
    slug: "setlistmetronome",
    name: "Setlist Metronome",
    tags: ["band", "live"],
    more: { en: "A metronome that remembers each song’s tempo", ja: "曲ごとのテンポを覚えるメトロノーム", ko: "곡마다 템포를 기억하는 메트로놈" },
    en: {
      lead: "A metronome that remembers the tempo, time signature, rhythm, and sound of every song in your setlist.",
      points: ["Switch songs with one tap", "8ths, 16ths, triplets, shuffle", "Accents and five sounds"],
      guides: [["guide", "How to use"], ["time-signatures", "Time signatures explained"], ["shuffle-and-swing", "Shuffle and swing"], ["faq", "FAQ"]],
    },
    ja: {
      lead: "セットリストの曲ごとに、テンポ・拍子・リズム・音色を覚えておけるメトロノーム。",
      points: ["ワンタップで曲を切り替え", "8 分・16 分・3 連・シャッフル", "アクセントと 5 種類の音色"],
      guides: [["guide", "使い方ガイド"], ["time-signatures", "拍子の基本"], ["shuffle-and-swing", "シャッフルとハネのリズム"], ["faq", "よくある質問"]],
    },
  },
];

export const appPath = (lang, slug) => `/${slug}/${lang === "ja" ? "ja/" : ""}`;

export const UI = {
  en: {
    locale: "en_US",
    title: "ktkwmr – Web apps of musicians, by musicians, for musicians",
    description: "Free web apps for musicians, made by a musician: tools for chord charts, tempo, guitar chords, and more. They run in your browser and need no sign-up.",
    other: { lang: "ja", label: "日本語", href: "/ja/" },
    heading: "Web apps of musicians,<br />by musicians,<br />for musicians.",
    lead: "Tools a player actually wanted, made one at a time. They open instantly in your browser and never ask you to sign up.",
    cta: "See the apps",
    devices: "Works on PC, tablet, and phone",
    appsTitle: "Apps",
    open: "Open app",
    guidesLabel: "Guides",
    tagsLabel: "Tags",
    whyTitle: "Every app, the same promises",
    why: [
      ["Free, no sign-up", "No accounts, no paywalls. Open the page and start playing."],
      ["Stays on your device", "Your charts and setlists are processed and saved in your browser, never uploaded."],
      ["English and Japanese", "Every app and guide is written in both languages, chosen from your browser."],
    ],
    purposeTitle: "Find an app by what you want to do",
    purposeLead: "Start from what you have (sheet music, a recording) or what you want to practice.",
    guidesLead: "How to use each app, and the basics behind it: reading scores, tempo markings, keys, harmony.",
    allGuides: "See all guides",
    footer: "© 2026 ktkwmr",
    about: "About",
    guidesNav: "Guides",
    updates: "Updates",
    pathsTitle: "Where to start",
    pathsLead: "How the apps fit together, by what you play or sing.",
    picksTitle: "Guides to read first",
    privacy: "Privacy policy",
    contact: "Contact",
    cookies: "Cookie settings",
    feedback: "Feedback",
    nav: "Site",
  },
  ja: {
    locale: "ja_JP",
    title: "ktkwmr – ミュージシャンの、ミュージシャンによる、ミュージシャンのための Web アプリ",
    description: "ミュージシャンが作った、ミュージシャンのための無料 Web アプリ。コード譜・テンポ・ギターのコードなど、演奏に役立つ道具をブラウザだけで。登録不要です。",
    other: { lang: "en", label: "English", href: "/?lang=en" },
    heading: "ミュージシャンの<br />ミュージシャンによる<br />ミュージシャンのための<br />Web アプリ",
    lead: "歌う人・弾く人が本当に欲しかった道具を作っています。ブラウザですぐ開けて、登録は必要ありません。",
    cta: "アプリを見る",
    devices: "PC・タブレット・スマホに対応",
    appsTitle: "アプリ",
    open: "アプリを開く",
    guidesLabel: "ガイド",
    tagsLabel: "タグ",
    whyTitle: "どのアプリにも共通すること",
    why: [
      ["無料・登録不要", "アカウントも課金もありません。開いたらすぐに使えます。"],
      ["データは端末の中だけ", "コード譜やセットリストはブラウザ内で処理・保存され、サーバーには送られません。"],
      ["日本語と英語", "アプリもガイドも両方の言語で。ブラウザの言語で自動で切り替わります。"],
    ],
    purposeTitle: "やりたいことからアプリを探す",
    purposeLead: "手元にあるもの（楽譜・音源）や、練習したいことから選べます。",
    guidesLead: "アプリの使い方と、楽譜の読み方・速度記号・キー・ハモリなどの基本。",
    allGuides: "ガイドの一覧へ",
    footer: "© 2026 ktkwmr",
    about: "運営者情報",
    guidesNav: "ガイド",
    updates: "更新履歴",
    pathsTitle: "はじめての方へ",
    pathsLead: "歌う・弾く場面ごとに、アプリを使う順番をまとめました。",
    picksTitle: "まず読んでほしいガイド",
    privacy: "プライバシーポリシー",
    contact: "お問い合わせ",
    cookies: "Cookie の設定",
    feedback: "ご意見・ご質問",
    nav: "サイト",
  },
};

export const CSS = `
    :root {
      color-scheme: light;
      --ink: #000; --paper: #fff; --muted: #525252; --subtle: #737373; --line: #e5e5e5; --line-strong: #d4d4d4;
      --hover-fill: #f5f5f5; --canvas: #f5f5f5; --press: #404040; --press-hover: #262626;
      --paper-shadow: 0 1px 3px rgba(0,0,0,.08), 0 6px 20px rgba(0,0,0,.08);
      --radius: 8px;
      --mono: "Cascadia Mono", "Consolas", "SF Mono", Menlo, "DejaVu Sans Mono", "MS Gothic", monospace;
      --sans: "Segoe UI Variable Text", "Segoe UI", "Yu Gothic UI", "Meiryo UI", "Meiryo", system-ui, -apple-system, "Hiragino Sans", "Noto Sans JP", sans-serif;
      --gl: max(20px, env(safe-area-inset-left, 0px)); --gr: max(20px, env(safe-area-inset-right, 0px));
    }
    * { box-sizing: border-box; }
    html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
    body { margin: 0; background: var(--canvas); color: var(--ink); font-family: var(--sans); font-size: 15px; line-height: 1.7; -webkit-font-smoothing: antialiased; }
    a { color: inherit; text-underline-offset: 3px; }
    a:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; border-radius: 4px; }
    .wrap { max-width: 1160px; margin: 0 auto; padding: 0 var(--gr) 0 var(--gl); }

    /* Toolbar: white bar like the apps */
    .site-head { position: sticky; top: 0; z-index: 2; background: var(--paper); border-bottom: 1px solid var(--line); }
    .site-head .wrap { display: flex; align-items: center; gap: 16px; height: 56px; }
    .brand { display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 700; text-decoration: none; letter-spacing: .01em; }
    .mark { width: 28px; height: 28px; flex: none; }
    .head-links { display: flex; align-items: center; gap: 4px; margin-left: auto; font-size: 14px; }
    .head-links a { display: inline-flex; align-items: center; height: 34px; padding: 0 12px; border-radius: var(--radius); text-decoration: none; color: var(--muted); }
    .head-links a:hover { background: var(--hover-fill); color: var(--ink); }

    /* Hero */
    .hero { display: grid; grid-template-columns: minmax(0, 1fr) 440px; gap: 56px; align-items: center; padding: 64px 0 48px; }

    /* Devices: laptop at the back, tablet front-left, phone front-right */
    .devices { position: relative; height: 360px; margin: 0; }
    .devices figcaption { position: absolute; left: 0; right: 0; bottom: -6px; text-align: center; font-family: var(--mono); font-size: 12px; letter-spacing: .06em; color: var(--subtle); }
    .laptop { position: absolute; top: 0; right: 26px; width: 380px; filter: drop-shadow(0 10px 24px rgba(0,0,0,.12)); }
    .laptop .screen { aspect-ratio: 16 / 10; border: 9px solid #111; border-bottom-width: 12px; border-radius: 14px 14px 0 0; background: var(--canvas); overflow: hidden; }
    .laptop .base { position: relative; height: 12px; margin: 0 -26px; background: linear-gradient(#e5e5e5, #c4c4c4); border-radius: 2px 2px 12px 12px; }
    .laptop .base::before { content: ""; position: absolute; left: 50%; top: 0; width: 60px; height: 5px; margin-left: -30px; background: #a3a3a3; border-radius: 0 0 6px 6px; }
    .ui-bar { display: flex; align-items: center; gap: 4px; height: 18px; padding: 0 7px; background: var(--paper); border-bottom: 1px solid var(--line); }
    .ui-logo { width: 9px; height: 9px; margin-right: 4px; border-radius: 2.5px; background: var(--ink); }
    .ui-pill { width: 22px; height: 8px; border: 1px solid var(--line-strong); border-radius: 3px; }
    .ui-pill.on { background: var(--ink); border-color: var(--ink); }
    .ui-split { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; padding: 8px; height: calc(100% - 18px); }
    .ui-panel { display: flex; flex-direction: column; gap: 4px; padding: 0 8px 8px; background: var(--paper); border: 1px solid var(--line); border-radius: 4px; overflow: hidden; }
    .ui-panel b { display: flex; justify-content: space-between; margin: 0 -8px 4px; padding: 4px 8px; border-bottom: 1px solid var(--line); font-family: var(--sans); font-size: 8px; }
    .ui-panel b span { padding: 0 4px; background: var(--ink); color: var(--paper); border-radius: 3px; font-family: var(--mono); }
    .ui-panel code { font-family: var(--mono); font-size: 9px; font-weight: 700; line-height: 1.2; white-space: nowrap; }
    .ui-panel code.lyric { height: 4px; margin-bottom: 4px; width: 88%; background: var(--line); border-radius: 2px; }
    .ui-panel code.lyric.short { width: 62%; }
    .tablet { position: absolute; left: 0; bottom: 22px; width: 156px; height: 206px; border: 8px solid #111; border-radius: 16px; background: var(--paper); overflow: hidden; box-shadow: 0 14px 30px rgba(0,0,0,.18); }
    .tab-body { padding: 10px 12px; }
    .tab-chips { display: flex; gap: 4px; margin-bottom: 10px; }
    .tab-chips i { padding: 2px 5px; border: 1px solid var(--line-strong); border-radius: 3px; font-family: var(--mono); font-size: 8px; font-style: normal; font-weight: 700; }
    .tab-chips i.on { background: var(--ink); border-color: var(--ink); color: var(--paper); }
    .tablet svg { display: block; width: 100%; }
    .phone { position: absolute; right: 6px; bottom: 22px; width: 96px; height: 190px; padding: 6px; border-radius: 20px; background: #111; box-shadow: 0 14px 30px rgba(0,0,0,.22); }
    .phone::before { content: ""; position: absolute; top: 10px; left: 50%; width: 26px; height: 6px; margin-left: -13px; border-radius: 4px; background: #111; z-index: 1; }
    .ph-body { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; height: 100%; background: var(--paper); border-radius: 15px; }
    .ph-bpm { font-family: var(--mono); font-size: 28px; font-weight: 700; line-height: 1; }
    .ph-tempo { font-size: 8px; font-style: italic; font-weight: 600; }
    .ph-start { display: grid; place-items: center; width: 62px; height: 18px; margin-top: 6px; border-radius: 4px; background: var(--ink); color: var(--paper); font-size: 8px; }
    .beats { display: flex; gap: 4px; }
    .beats i { width: 9px; height: 9px; border: 1.5px solid var(--ink); border-radius: 50%; animation: beat 2s steps(1) infinite; }
    .beats i:nth-child(2) { animation-delay: -1.5s; }
    .beats i:nth-child(3) { animation-delay: -1s; }
    .beats i:nth-child(4) { animation-delay: -.5s; }
    h1 { margin: 0 0 20px; text-wrap: balance; font-size: clamp(34px, 5.2vw, 56px); line-height: 1.12; letter-spacing: -0.03em; font-weight: 700; }
    html[lang="ja"] h1 { line-height: 1.32; letter-spacing: 0; font-size: clamp(28px, 4.2vw, 46px); }
    .lead { max-width: 600px; text-wrap: pretty; margin: 0 0 28px; color: var(--muted); font-size: 17px; line-height: 1.75; }
    .hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }

    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 42px; padding: 0 20px; border-radius: var(--radius); border: 1px solid var(--ink); background: var(--ink); color: var(--paper); font-size: 14px; font-weight: 600; text-decoration: none; white-space: nowrap; transition: background .15s, transform .1s; }
    .btn:hover { background: var(--press-hover); }
    .btn.ghost { background: var(--paper); color: var(--ink); border-color: var(--line-strong); }
    .btn.ghost:hover { background: var(--hover-fill); }
    .btn:active { transform: scale(.96); }
    .btn svg { width: 16px; height: 16px; }

    .panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--line); font-size: 14px; font-weight: 600; }
    .panel-head .path { font-family: var(--mono); font-size: 12px; font-weight: 400; color: var(--subtle); }

    /* App cards */
    .section-head { display: flex; align-items: baseline; gap: 12px; margin: 0 0 16px; }
    h2 { margin: 0; font-size: 22px; letter-spacing: -0.01em; }
    .section-head .count { font-family: var(--mono); font-size: 13px; color: var(--subtle); }
    /* Any number of cards: as many columns as fit */
    .apps { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 20px; margin: 0 0 72px; padding: 0; list-style: none; }
    .card { display: flex; flex-direction: column; background: var(--paper); border: 1px solid var(--line); border-radius: 12px; box-shadow: var(--paper-shadow); overflow: hidden; transition: box-shadow .2s, transform .2s; }
    .card:hover { transform: translateY(-3px); box-shadow: 0 2px 6px rgba(0,0,0,.08), 0 16px 36px rgba(0,0,0,.10); }
    .card .panel-head { justify-content: flex-start; }
    .app-icon { width: 28px; height: 28px; flex: none; }
    .preview { display: grid; place-items: center; height: 188px; background: var(--canvas); background-image: radial-gradient(#dcdcdc 1px, transparent 1px); background-size: 16px 16px; border-bottom: 1px solid var(--line); text-decoration: none; }
    .card-body { display: flex; flex-direction: column; flex: 1; padding: 20px 20px 22px; }
    .card h3 { margin: 0 0 6px; font-size: 19px; letter-spacing: -0.01em; }
    .card h3 a { text-decoration: none; }
    .card h3 a:hover { text-decoration: underline; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 2px 0 12px; padding: 0; list-style: none; }
    .tags li { padding: 1px 8px; border-radius: 4px; background: var(--canvas); border: 1px solid var(--line); font-size: 12px; color: var(--muted); }
    .card .desc { margin: 0 0 14px; text-wrap: pretty; color: var(--muted); font-size: 14px; }
    .points { margin: 0 0 20px; padding: 0; list-style: none; font-size: 14px; }
    .points li { display: flex; gap: 10px; align-items: baseline; padding: 3px 0; }
    .points li::before { content: ""; flex: none; width: 6px; height: 6px; border-radius: 1.5px; background: var(--ink); transform: translateY(-2px); }
    .card .btn { margin-top: auto; width: 100%; }
    details.guides { margin-top: 14px; border-top: 1px solid var(--line); padding-top: 10px; font-size: 13px; }
    details.guides summary { display: flex; align-items: center; gap: 8px; cursor: pointer; list-style: none; color: var(--muted); padding: 4px 0; }
    details.guides summary::-webkit-details-marker { display: none; }
    details.guides summary::after { content: ""; margin-left: auto; width: 7px; height: 7px; border-right: 1.5px solid currentColor; border-bottom: 1.5px solid currentColor; transform: rotate(45deg) translateY(-2px); transition: transform .15s; }
    details.guides[open] summary::after { transform: rotate(225deg) translateY(-1px); }
    details.guides summary:hover { color: var(--ink); }
    details.guides summary .n { font-family: var(--mono); color: var(--subtle); }
    details.guides ul { margin: 4px 0 0; padding: 0; list-style: none; }
    details.guides li a { display: block; padding: 4px 0; text-decoration: none; }
    details.guides li a:hover { text-decoration: underline; }

    /* Previews (static, decorative) */
    .chip { display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border: 1px solid var(--line-strong); border-radius: 6px; background: var(--paper); font-family: var(--mono); font-size: 13px; font-weight: 700; }
    .chip.on { background: var(--ink); border-color: var(--ink); color: var(--paper); }
    .pv-transpose { display: grid; gap: 8px; justify-items: center; }
    .pv-row { display: flex; align-items: center; gap: 6px; }
    .pv-key { margin-right: 4px; font-family: var(--mono); font-size: 11px; color: var(--subtle); }
    .pv-shift { display: flex; align-items: center; gap: 8px; font-family: var(--mono); font-size: 12px; font-weight: 700; color: var(--muted); }
    .pv-shift::before, .pv-shift::after { content: ""; width: 1px; height: 10px; background: var(--line-strong); }
    .pv-shift span { padding: 1px 8px; border-radius: 999px; background: var(--paper); border: 1px solid var(--line-strong); }
    .pv-metro { display: grid; justify-items: center; }
    .pv-bpm { font-family: var(--mono); font-size: 54px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; }
    .pv-tempo { margin: 6px 0 12px; font-family: var(--mono); font-size: 11px; color: var(--muted); }
    .pv-tempo i { font-family: var(--sans); font-weight: 600; color: var(--ink); }
    .pv-beats { display: flex; gap: 8px; }
    .pv-beats span { display: grid; place-items: center; width: 30px; height: 30px; border: 1.5px solid var(--ink); border-radius: 50%; background: var(--paper); font-size: 12px; font-weight: 700; animation: beat 2s steps(1) infinite; }
    .pv-beats span:nth-child(2) { animation-delay: -1.5s; }
    .pv-beats span:nth-child(3) { animation-delay: -1s; }
    .pv-beats span:nth-child(4) { animation-delay: -.5s; }
    @keyframes beat { 0% { background: var(--ink); color: var(--paper); } 25% { background: var(--paper); color: var(--ink); } }
    .pv-finder { display: flex; align-items: center; gap: 14px; }
    .pv-diagram { width: 128px; height: auto; }
    .pv-finder svg text { fill: currentColor; }
    .pv-tunings { display: grid; gap: 6px; }
    .pv-player { display: grid; justify-items: center; gap: 12px; }
    .pv-chain { width: 300px; max-width: 100%; height: auto; }
    .pv-sheet { width: 252px; max-width: 100%; height: auto; overflow: visible; }
    .pv-cursor { fill: var(--ink); opacity: .55; animation: play 4s linear infinite; }
    @keyframes play { 0% { transform: translateX(0); } 90%, 100% { transform: translateX(104px); } }
    .pv-controls { display: flex; gap: 6px; }
    .pv-loop { display: grid; justify-items: center; gap: 12px; }
    .pv-wave { width: 252px; max-width: 100%; height: auto; }
    .pv-loopcursor { fill: var(--ink); opacity: .55; animation: loop 3s linear infinite; }
    @keyframes loop { 0% { transform: translateX(0); } 100% { transform: translateX(66px); } }
    .pv-ladder { display: grid; justify-items: center; gap: 12px; }
    .pv-stems { display: grid; justify-items: center; gap: 12px; }
    .pv-mixer { width: 252px; max-width: 100%; height: auto; }
    .pv-mixer text { fill: currentColor; }
    .pv-mixer text[fill] { fill: #a3a3a3; }
    .pv-steps { width: 252px; max-width: 100%; height: auto; }
    .pv-steps g { fill: var(--paper); stroke: var(--ink); stroke-width: 1.4; animation: ladder 3.6s steps(1) infinite; }
    .pv-ladder .chip { animation: ladderchip 3.6s steps(1) infinite; }
    .pv-ladder .chip:last-child { animation: none; }
    /* Each key lights for a third of the cycle, its chip with it */
    .pv-steps .pv-key1, .pv-ladder .chip.pv-k1 { animation-delay: -2.4s; }
    .pv-steps .pv-key2, .pv-ladder .chip.pv-k2 { animation-delay: -1.2s; }
    @keyframes ladder { 0% { fill: var(--ink); } 33.3%, 100% { fill: var(--paper); } }
    @keyframes ladderchip { 0% { background: var(--ink); border-color: var(--ink); color: var(--paper); } 33.3%, 100% { background: var(--paper); border-color: var(--line-strong); color: var(--ink); } }

    /* Shared promises */
    .why { margin: 0 0 72px; background: var(--paper); border: 1px solid var(--line); border-radius: 12px; box-shadow: var(--paper-shadow); }
    .why .panel-head { padding: 14px 20px; }
    .why ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; }
    .why li { padding: 20px 20px 24px; border-left: 1px solid var(--line); }
    .why li:first-child { border-left: 0; }
    .why .num { display: block; margin-bottom: 10px; font-family: var(--mono); font-size: 12px; color: var(--subtle); }
    .why h3 { margin: 0 0 6px; font-size: 15px; }
    .why p { margin: 0; color: var(--muted); font-size: 13.5px; line-height: 1.7; }

    /* Where to start, and the guides to read first */
    .paths { margin: 0 0 56px; }
    .path-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 12px; }
    .path-list > div { padding: 16px 18px; background: var(--paper); border: 1px solid var(--line); border-radius: 10px; }
    .path-list h3 { margin: 0 0 6px; font-size: 16px; }
    .path-list p { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.8; }
    .path-list p a { color: var(--ink); }
    .path-list .from { margin-top: 6px; color: var(--subtle); font-size: 12px; }
    .paths .more { margin: 16px 0 0; }

    /* Find by purpose */
    .purpose { margin: 0 0 28px; }
    .section-lead { margin: -8px 0 16px; color: var(--muted); }
    .purpose-list { columns: 4 240px; column-gap: 12px; margin: 0; }
    .purpose-list > div { break-inside: avoid; margin: 0 0 12px; padding: 14px 16px; background: var(--paper); border: 1px solid var(--line); border-radius: 10px; }
    .purpose-list dt { margin: 0 0 6px; font-weight: 700; font-size: 14px; }
    .purpose-list dd { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 0; font-size: 14px; }
    .purpose-list dd a { text-decoration: none; color: var(--muted); }
    .purpose-list dd a:hover { color: var(--ink); text-decoration: underline; }


    /* Footer */
    .site-foot { background: var(--paper); border-top: 1px solid var(--line); font-size: 14px; color: var(--muted); }
    .site-foot .wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; padding-top: 24px; padding-bottom: calc(28px + env(safe-area-inset-bottom)); }
    .site-foot .brand { color: var(--ink); font-size: 14px; }
    .site-foot .mark { width: 22px; height: 22px; }
    .site-foot nav { display: flex; flex-wrap: wrap; gap: 4px 20px; margin-left: auto; }
    .site-foot a { text-decoration: none; }
    .site-foot nav a:hover { color: var(--ink); text-decoration: underline; }

    @media (max-width: 960px) {
      .hero { display: block; padding: 48px 0 36px; }
      .devices { display: none; }
    }
    @media (max-width: 560px) {
      body { font-size: 15px; }
      .hero { padding-top: 36px; }
      .lead { font-size: 16px; }
      .why ul { grid-template-columns: 1fr; }
      .why li { border-left: 0; border-top: 1px solid var(--line); }
      .why li:first-child { border-top: 0; }
      .site-foot nav { margin-left: 0; }
      .head-links .hide-narrow { display: none; }
      .head-links a { padding: 0 8px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .pv-beats span { animation: none; }
      .pv-cursor { animation: none; transform: translateX(32px); }
      .pv-loopcursor { animation: none; transform: translateX(30px); }
      .pv-steps g, .pv-ladder .chip { animation: none; }
      .pv-steps .pv-key0 { fill: var(--ink); }
      .pv-ladder .pv-k0 { background: var(--ink); border-color: var(--ink); color: var(--paper); }
      .pv-beats span:first-child { background: var(--ink); color: var(--paper); }
      .beats i { animation: none; }
      .beats i:first-child { background: var(--ink); }
      .card, .card:hover { transform: none; }
      .btn:active { transform: none; background: var(--press); }
    }`;

function card(lang, app) {
  // Every card shows what its app does; the app icon alone does not (it is already in the card's header)
  if (/[a-z][A-Z]/.test(app.name)) throw new Error(`scripts/pages/home.mjs: write the name of "${app.slug}" as separate words ("Note Chain", not "NoteChain").`);
  if (!PREVIEW[app.slug]) throw new Error(`scripts/pages/home.mjs: no PREVIEW for "${app.slug}". Add a small picture of the app's main screen.`);
  const tags = app.tags || [];
  if (!tags.length) throw new Error(`scripts/pages/home.mjs: "${app.slug}" has no tags. Give it one or more from TAGS.`);
  for (const id of tags) if (!TAGS[id]) throw new Error(`scripts/pages/home.mjs: unknown tag "${id}" for "${app.slug}". Use one in TAGS, or add it there.`);
  const t = app[lang];
  const ui = UI[lang];
  const href = appPath(lang, app.slug);
  const guides = (t.guides = t.guides || [])
    .map(([slug, label]) => `                <li><a href="${href}${slug}/">${escapeHtml(label)}</a></li>`)
    .join("\n");
  return `        <li class="card">
          <div class="panel-head">${icon(app.slug)}<span>${app.name}</span></div>
          <a class="preview" href="${href}" tabindex="-1" aria-hidden="true">${PREVIEW[app.slug]}
          </a>
          <div class="card-body">
            <h3><a href="${href}">${app.name}</a></h3>
            <ul class="tags" aria-label="${ui.tagsLabel}">${tags.map((id) => `<li>${escapeHtml(TAGS[id][lang])}</li>`).join("")}</ul>
            <p class="desc">${escapeHtml(t.lead)}</p>
            <ul class="points">
${t.points.map((p) => `              <li>${escapeHtml(p)}</li>`).join("\n")}
            </ul>
            <a class="btn" href="${href}" aria-label="${escapeHtml(`${ui.open}: ${app.name}`)}">${ui.open}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
${
  t.guides.length
    ? `            <details class="guides">
              <summary>${ui.guidesLabel} <span class="n">${t.guides.length}</span></summary>
              <ul>
${guides}
              </ul>
            </details>
`
    : ""
}          </div>
        </li>`;
}

// Tags in the order of TAGS, only those some app has
export const usedTags = () => Object.keys(TAGS).filter((id) => APPS.some((a) => a.tags.includes(id)));

// "Where to start": how the apps work together, for four kinds of musicians. {slug} becomes a link to the app,
// {slug/guide|label} a link to one of its guides. An unknown app or guide stops the build.
const PATHS = [
  {
    en: ["Choir and chorus", "Photograph the score in {partpracticeplayer} and listen with your part louder. Once you know it, switch to “all but mine” and hold your part against the others. {vocalladder} plays the piano for your warm-up first."],
    ja: ["合唱・コーラス", "{partpracticeplayer}で楽譜を撮り、自分のパートを大きくして聴きます。覚えたら「自分以外」に切り替えて、ほかのパートにつられずに歌えるか試します。練習前の発声には{vocalladder}を。"],
  },
  {
    en: ["Singing with a guitar", "Measure your range in {karaoketrainer} to see which key suits you ({karaoketrainer/find-your-key|how to find your key}). Move the chord chart to that key in {chordtransposer}, check the {chordtransposer/capo-chart|capo chart}, and look up shapes you do not know in {guitarchordfinder}."],
    ja: ["ギター弾き語り", "{karaoketrainer}で音域を測ると、曲ごとに歌いやすいキーがわかります（{karaoketrainer/find-your-key|自分で決める方法}）。そのキーに{chordtransposer}でコード譜を移調し、{chordtransposer/capo-chart|カポ位置の早見表}でカポを決めます。知らない押さえ方は{guitarchordfinder}で。"],
  },
  {
    en: ["Playing in a band", "Loop the hard bars slowly in {looptrainer} and let it speed up a little each time. If the recording is in another tuning, change its key to match your instrument. Keep each song's tempo in {setlistmetronome} for rehearsals and shows."],
    ja: ["バンド", "{looptrainer}で難しい小節をゆっくりループし、1 周ごとに少しずつ速くします。録音のチューニングが違うときは、キーを自分の楽器に合わせます。曲ごとのテンポは{setlistmetronome}に入れて、リハーサルと本番で使います。"],
  },
  {
    en: ["Writing songs", "Type a chord progression into {demotrackmaker} to get bass, piano, and drums, then sing over it. The guide on {demotrackmaker/make-a-demo|making a song demo} goes from the key and tempo to a file you can share."],
    ja: ["作曲", "{demotrackmaker}にコード進行を入れると、ベース・ピアノ・ドラムの伴奏ができ、その上に歌を録音できます。キーとテンポの決め方から共有までは{demotrackmaker/make-a-demo|デモ音源の作り方}にまとめています。"],
  },
];
// Guides shown on the top page
const PICKS = [
  { app: "sheetmusicplayer", slug: "photo-tips", en: "The same score, read from six kinds of photos and compared note by note.", ja: "同じ楽譜を 6 通りの写真で読み取り、音符がどれだけ合っていたかを比べました。" },
  { app: "partpracticeplayer", slug: "learn-your-part", en: "Four steps from listening to your part to holding it against the others.", ja: "自分のパートを聴くところから、ほかのパートの中で保つところまでの 4 ステップ。" },
  { app: "vocalharmonymaker", slug: "harmony", en: "Which harmony suits your voice, and how to stop being pulled to the melody.", ja: "上ハモ・下ハモの選び方と、主旋律につられないための練習法。" },
  { app: "demotrackmaker", slug: "make-a-demo", en: "Key, tempo, backing, a guide vocal, and the mix, in order.", ja: "キーとテンポ、伴奏、仮歌、仕上げまでを順番に。" },
];
function appBySlug(slug) {
  const a = APPS.find((x) => x.slug === slug);
  if (!a) throw new Error(`home.mjs: no app "${slug}" in APPS`);
  return a;
}
function guideLabel(lang, slug, guide) {
  const g = appBySlug(slug)[lang].guides.find(([s]) => s === guide);
  if (!g) throw new Error(`home.mjs: ${slug} has no guide "${guide}"`);
  return g[1];
}
const linkApps = (lang, text) =>
  text.replace(/\{([a-z]+)(?:\/([a-z-]+)\|([^}]+))?\}/g, (_, slug, guide, label) => {
    if (guide) guideLabel(lang, slug, guide);
    return `<a href="${appPath(lang, slug)}${guide ? guide + "/" : ""}">${escapeHtml(label || appBySlug(slug).name)}</a>`;
  });

export function renderHome(lang) {
  const ui = UI[lang];
  const url = ORIGIN + HOME_PATH[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ktkwmr",
    url,
    description: ui.description,
    inLanguage: lang,
    publisher: { "@type": "Person", name: "ktkwmr", url: ORIGIN + ABOUT_PATH[lang], email: CONTACT_EMAIL },
    hasPart: APPS.map((a) => ({
      "@type": "WebApplication",
      name: a.name,
      url: ORIGIN + appPath(lang, a.slug),
      description: a[lang].lead,
      keywords: a.tags.map((id) => TAGS[id][lang]).join(", "),
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    })),
  };

  return `<!DOCTYPE html>
<!-- Generated by scripts/build.mjs from scripts/pages/home.mjs. Do not edit. -->
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="theme-color" content="#ffffff" />
  <link rel="icon" type="image/svg+xml" href="/icon.svg" />
  <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
  <title>${escapeHtml(ui.title)}</title>
  <meta name="description" content="${escapeHtml(ui.description)}" />
  <!-- Google AdSense: verifies the site ktkwmr.com for the account. No ads are shown on this page (only the ad code loads ads, and it is only in some apps) -->
  <meta name="google-adsense-account" content="ca-pub-5703073140543525" />
  <link rel="canonical" href="${url}" />
  <link rel="alternate" hreflang="en" href="${ORIGIN}${HOME_PATH.en}" />
  <link rel="alternate" hreflang="ja" href="${ORIGIN}${HOME_PATH.ja}" />
  <link rel="alternate" hreflang="x-default" href="${ORIGIN}${HOME_PATH.en}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ktkwmr" />
  <meta property="og:title" content="${escapeHtml(ui.title)}" />
  <meta property="og:description" content="${escapeHtml(ui.description)}" />
  <meta property="og:locale" content="${ui.locale}" />
  <meta property="og:locale:alternate" content="${UI[ui.other.lang].locale}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${ORIGIN}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2).replace(/</g, "\\u003c").replace(/^/gm, "  ")}
  </script>${
    lang === "en"
      ? `
  <script>
    // Same rule as the apps: a browser whose first language is Japanese gets the Japanese page, unless ?lang=en
    (function () {
      var q = new URLSearchParams(location.search).get("lang");
      var first = (navigator.languages && navigator.languages[0]) || navigator.language || "";
      if (q === "ja" || (q !== "en" && /^ja\\b/i.test(first))) location.replace("/ja/");
    })();
  </script>`
      : ""
  }
  <style>${CSS}
  </style>
${USAGE_TAGS}
</head>
<body>
${siteHeader(lang, ui.other.href, HOME_PATH[lang])}
  <main class="wrap">
    <section class="hero">
      <div>
      <h1>${ui.heading}</h1>
      <p class="lead">${ui.lead}</p>
      <div class="hero-actions">
        <a class="btn" href="#apps">${ui.cta}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      </div>
      </div>${DEVICES(ui.devices)}
    </section>

    <section class="paths" aria-labelledby="paths-title">
      <div class="section-head"><h2 id="paths-title">${ui.pathsTitle}</h2></div>
      <p class="section-lead">${ui.pathsLead}</p>
      <div class="path-list">
${PATHS.map((p) => `        <div><h3>${escapeHtml(p[lang][0])}</h3><p>${linkApps(lang, p[lang][1])}</p></div>`).join("\n")}
      </div>
    </section>

    <section aria-labelledby="apps">
      <div class="section-head"><h2 id="apps">${ui.appsTitle}</h2><span class="count">${String(APPS.length).padStart(2, "0")}</span></div>
      <ul class="apps">
${APPS.map((a) => card(lang, a)).join("\n")}
      </ul>
    </section>

    <section class="purpose" aria-labelledby="purpose-title">
      <div class="section-head"><h2 id="purpose-title">${ui.purposeTitle}</h2></div>
      <p class="section-lead">${ui.purposeLead}</p>
      <dl class="purpose-list">
${usedTags()
  .map(
    (id) => `        <div><dt>${escapeHtml(TAGS[id][lang])}</dt><dd>${APPS.filter((a) => a.tags.includes(id))
      .map((a) => `<a href="${appPath(lang, a.slug)}">${escapeHtml(a.name)}</a>`)
      .join("")}</dd></div>`
  )
  .join("\n")}
      </dl>
    </section>

    <section class="paths" aria-labelledby="guides-title">
      <div class="section-head"><h2 id="guides-title">${ui.picksTitle}</h2></div>
      <p class="section-lead">${ui.guidesLead}</p>
      <div class="path-list">
${PICKS.map((g) => `        <div><h3><a href="${appPath(lang, g.app)}${g.slug}/">${escapeHtml(guideLabel(lang, g.app, g.slug))}</a></h3><p>${escapeHtml(g[lang])}</p><p class="from">${escapeHtml(appBySlug(g.app).name)}</p></div>`).join("\n")}
      </div>
      <p class="more"><a class="btn ghost" href="${GUIDES_PATH[lang]}">${ui.allGuides}</a></p>
    </section>

    <section class="why" aria-labelledby="why-title">
      <div class="panel-head"><h2 id="why-title" style="font-size:15px">${ui.whyTitle}</h2></div>
      <ul>
${ui.why.map(([h, p], i) => `        <li><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${h}</h3><p>${p}</p></li>`).join("\n")}
      </ul>
    </section>
  </main>
${siteFooter(lang, HOME_PATH[lang])}
</body>
</html>
`;
}
