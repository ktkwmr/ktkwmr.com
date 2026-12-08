// All guides of all apps on one page (https://ktkwmr.com/guides/ and /ja/guides/), grouped by app in the order of APPS.
// The list comes from each app's `guides` in APPS (home.mjs), so this page needs no change of its own.
import { ORIGIN, escapeHtml } from "./util.mjs";
import { APPS, TAGS, GUIDES_PATH, HOME_PATH, appPath, guideCount } from "./home.mjs";
import { renderDoc } from "./layout.mjs";

const T = {
  en: {
    title: "Guides – using the apps on ktkwmr.com, and the music behind them",
    heading: "Guides",
    description: "Every guide on ktkwmr.com in one list: how to use each app, and articles on reading scores, tempo markings, keys, harmony, and practice.",
    lead: (apps, n) => `${n} guides for ${apps} apps. Each app has a “How to use” guide and an FAQ; most also explain the music behind the app, such as how tempo markings map to BPM or how a capo changes the key. Every guide is also available in Japanese.`,
    open: "Open the app",
  },
  ja: {
    title: "ガイド一覧 – ktkwmr.com のアプリの使い方と音楽の知識",
    heading: "ガイド一覧",
    description: "ktkwmr.com のガイド記事の一覧。各アプリの使い方と、楽譜の読み方・速度記号・キー・ハモリ・練習のしかたなどの記事。",
    lead: (apps, n) => `${apps} 個のアプリのガイド記事 ${n} 本。各アプリに「使い方」とよくある質問があり、多くのアプリには、速度記号と BPM の関係やカポでキーがどう変わるかなど、アプリの背景にある音楽の知識の記事もあります。どの記事も英語でも読めます。`,
    open: "アプリを開く",
  },
};

const GUIDES_CSS = `
    .doc .app-guides { margin: 0 0 8px; }
    .doc .app-guides h2 { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
    .doc .app-guides h2 a { text-decoration: none; }
    .doc .app-guides h2 a:hover { text-decoration: underline; }
    .doc .app-guides .tags { margin: 0 0 6px; }
    .doc .app-guides .desc { color: var(--muted); font-size: 14px; }
    .doc .app-guides ul.list { padding-left: 1.2em; }
    .doc .app-guides .open { font-size: 14px; }
`;

export function renderGuides(lang) {
  const p = T[lang];
  const apps = APPS.filter((a) => (a[lang].guides || []).length);
  const body = `
<p class="lead">${p.lead(apps.length, guideCount())}</p>
${apps
  .map((a) => {
    const href = appPath(lang, a.slug);
    return `<section class="app-guides" aria-labelledby="g-${a.slug}">
  <h2 id="g-${a.slug}"><a href="${href}">${escapeHtml(a.name)}</a></h2>
  <ul class="tags">${a.tags.map((id) => `<li>${escapeHtml(TAGS[id][lang])}</li>`).join("")}</ul>
  <p class="desc">${escapeHtml(a[lang].lead)}</p>
  <ul class="list">
${a[lang].guides.map(([slug, label]) => `    <li><a href="${href}${slug}/">${escapeHtml(label)}</a></li>`).join("\n")}
  </ul>
  <p class="open"><a href="${href}">${p.open}: ${escapeHtml(a.name)} →</a></p>
</section>`;
  })
  .join("\n")}
`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: p.title,
    url: ORIGIN + GUIDES_PATH[lang],
    inLanguage: lang,
    isPartOf: { "@type": "WebSite", name: "ktkwmr", url: ORIGIN + HOME_PATH[lang] },
    hasPart: apps.flatMap((a) => a[lang].guides.map(([slug, label]) => ({ "@type": "Article", name: label, url: ORIGIN + appPath(lang, a.slug) + slug + "/" }))),
  };
  return renderDoc({ lang, paths: GUIDES_PATH, title: p.title, description: p.description, heading: p.heading, body, css: GUIDES_CSS, jsonLd, source: "guides.mjs" });
}
