// About this site (https://ktkwmr.com/about/ and /ja/about/): who runs ktkwmr.com, why, how the apps and guides are
// made, contact, disclaimer, copyright, and the full update history (UPDATES in home.mjs).
// Counts and the list of apps come from APPS, so this page needs no change when an app is added.
// Update the date at the end (最終更新 / Last updated) when the text changes.
import { ORIGIN, escapeHtml } from "./util.mjs";
import { APPS, UPDATES, ABOUT_PATH, GUIDES_PATH, PRIVACY_PATH, HOME_PATH, CONTACT_EMAIL, appPath, updateItem } from "./home.mjs";
import { renderDoc } from "./layout.mjs";

const ISSUES = "https://github.com/ktkwmr/ktkwmr.com/issues";
const GITHUB = "https://github.com/ktkwmr";
const UPDATED = "2026-12-08";

const appList = (lang) =>
  `<ul>
${APPS.map((a) => `  <li><a href="${appPath(lang, a.slug)}">${escapeHtml(a.name)}</a>: ${escapeHtml(a[lang].lead)}</li>`).join("\n")}
</ul>`;

const history = (lang) =>
  `<ul class="updates">
${UPDATES.map((u) => `  ${updateItem(lang, u)}`).join("\n")}
</ul>`;

const T = {
  en: {
    title: "About ktkwmr.com",
    heading: "About ktkwmr.com",
    description: "ktkwmr.com is run by ktkwmr, an engineer who sings, plays guitar, and writes songs. Free browser apps for practicing and making music.",
    body: () => `
<p class="lead">Web apps for people who sing and play: practicing your part from sheet music, adding harmony, changing the key of a song, and more.</p>

<h2 id="operator">Who runs this site</h2>
<p>ktkwmr.com is run by ktkwmr, an engineer who sings, plays guitar, and writes songs. I build these apps to turn the “I wish I had this” of people around me (myself, the musicians I play with, my family) into something real, a little every day.</p>
<ul>
  <li>Contact: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
  <li>Source code: <a href="${GITHUB}" rel="noopener">github.com/ktkwmr</a></li>
</ul>

<h2 id="principles">The apps</h2>
<p>All apps are free and need no sign-up. The scores, recordings, and chord charts you open are processed in your browser and are not sent to a server. Some apps download a library or an AI model the first time, but never your files. Every app and guide is in English and Japanese.</p>
<p>Some apps show Google AdSense ads on the app screen. The guides, this page, and the top page have no ads. See the <a href="${PRIVACY_PATH.en}">privacy policy</a> for details.</p>
${appList("en")}

<h2 id="how">How they are made</h2>
<p>What to build comes from my own practice and from the people who use the apps. I write the apps with the help of an AI coding assistant, and try each change on a phone and a computer before it goes live.</p>
<p>Screenshots in the <a href="${GUIDES_PATH.en}">guides</a> are taken from the real apps, and tables of keys and tempos are generated from the same data the apps use. General facts are checked against specifications and official documentation. Musical examples are my own or in the public domain. If you find a mistake, please let me know.</p>

<h2 id="contact">Contact</h2>
<p>Questions, bug reports, and requests are welcome by email (<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>) or on <a href="${ISSUES}" rel="noopener">GitHub Issues</a>. Replies may take a few days.</p>

<h2 id="disclaimer">Disclaimer</h2>
<p>Reading scores, finding chords, separating parts, and detecting pitch are done automatically and can be wrong. Check the results before you rely on them on stage. The apps and guides are provided as they are, and may change or end without notice.</p>

<h2 id="copyright">Copyright</h2>
<p>The text, images, and design of this site are © 2026 ktkwmr. The apps' source code is open source; libraries and AI models keep their own licenses, listed in each app. Please open only music you have the right to use.</p>

<h2 id="history">History</h2>
${history("en")}

<p class="updated">Last updated: ${UPDATED}</p>
`,
  },
  ja: {
    title: "運営者情報 – ktkwmr.com",
    heading: "運営者情報",
    description: "ktkwmr.com は、歌とギターと作曲をやるエンジニア ktkwmr が運営する、歌う人・弾く人のための無料の Web アプリのサイトです。",
    body: () => `
<p class="lead">歌う人・弾く人のための Web アプリのサイトです。楽譜から自分のパートを練習する、ハモリを付ける、曲のキーを変える、といった場面で使えます。</p>

<h2 id="operator">運営者</h2>
<p>ktkwmr.com は、歌とギターと作曲をやるエンジニア ktkwmr が運営しています。自分が欲しいもの、音楽仲間が欲しいもの、家族が欲しいものなど、身近な人の「こういうのが欲しかった」を具現化したいと思い、日々作成しています。</p>
<ul>
  <li>お問い合わせ：<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
  <li>ソースコード：<a href="${GITHUB}" rel="noopener">github.com/ktkwmr</a></li>
</ul>

<h2 id="principles">アプリについて</h2>
<p>どのアプリも無料で、登録は要りません。開いた楽譜・音源・コード譜はブラウザの中で処理し、サーバーには送りません。最初にライブラリや AI モデルをダウンロードするアプリもありますが、ファイルを送ることはありません。アプリもガイドも日本語と英語で用意しています。</p>
<p>一部のアプリでは、アプリの画面に Google AdSense の広告を表示しています。ガイド・このページ・トップページに広告はありません。詳しくは<a href="${PRIVACY_PATH.ja}">プライバシーポリシー</a>をご覧ください。</p>
${appList("ja")}

<h2 id="how">作り方</h2>
<p>何を作るかは、自分の練習や、使ってくれる人の声から決めています。開発には AI のコーディング支援を使い、変更はスマホと PC で試してから公開しています。</p>
<p><a href="${GUIDES_PATH.ja}">ガイド</a>の画面写真は実際のアプリから撮り、キーやテンポの表はアプリと同じデータから作っています。一般的な知識は仕様書や公式の資料で確かめ、譜例は自作か著作権の切れた曲だけを使っています。間違いに気づいたら教えてください。</p>

<h2 id="contact">お問い合わせ</h2>
<p>質問・不具合の報告・要望は、メール（<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>）か <a href="${ISSUES}" rel="noopener">GitHub Issues</a> へどうぞ。返信に数日かかることがあります。</p>

<h2 id="disclaimer">免責事項</h2>
<p>楽譜の読み取り・コードの推定・パートの分離・音程の検出は自動で行うため、間違うことがあります。本番で使う前に確かめてください。アプリとガイドは現状のまま提供し、予告なく変更・終了することがあります。</p>

<h2 id="copyright">著作権</h2>
<p>このサイトの文章・画像・デザインの著作権は ktkwmr にあります（© 2026 ktkwmr）。アプリのソースコードはオープンソースで、使っているライブラリや AI モデルはそれぞれのライセンスに従います（各アプリに一覧があります）。読み込む曲や楽譜は、使う権利のあるものをお使いください。</p>

<h2 id="history">更新履歴</h2>
${history("ja")}

<p class="updated">最終更新：${UPDATED.replace(/-/g, "/")}</p>
`,
  },
};

const ABOUT_CSS = `
    .doc .updates { padding: 0; list-style: none; font-size: 14px; }
    .doc .updates li { display: flex; gap: 14px; padding: 6px 0; border-top: 1px solid var(--line); }
    .doc .updates time { flex: none; font-family: var(--mono); font-size: 12px; color: var(--subtle); padding-top: 3px; }
`;

export function renderAbout(lang) {
  const p = T[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: p.title,
    url: ORIGIN + ABOUT_PATH[lang],
    inLanguage: lang,
    dateModified: UPDATED,
    isPartOf: { "@type": "WebSite", name: "ktkwmr", url: ORIGIN + HOME_PATH[lang] },
    mainEntity: { "@type": "Person", name: "ktkwmr", email: CONTACT_EMAIL, url: ORIGIN + ABOUT_PATH[lang], sameAs: [GITHUB] },
  };
  return renderDoc({ lang, paths: ABOUT_PATH, title: p.title, description: p.description, heading: p.heading, body: p.body(), css: ABOUT_CSS, jsonLd, source: "about.mjs" });
}
