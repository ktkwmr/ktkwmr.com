// About this site (https://ktkwmr.com/about/ and /ja/about/): who runs ktkwmr.com, why, how the apps and guides are
// made, contact, disclaimer, and copyright.
// Counts and the list of apps come from APPS, so this page needs no change when an app is added.
// Update the date at the end (最終更新 / Last updated) when the text changes.
import { ORIGIN, escapeHtml } from "./util.mjs";
import { APPS, ABOUT_PATH, GUIDES_PATH, PRIVACY_PATH, HOME_PATH, UPDATES_PATH, CONTACT_EMAIL, appPath } from "./home.mjs";
import { NOTES } from "./app-notes.mjs";
import { renderDoc } from "./layout.mjs";

const ISSUES = "https://github.com/ktkwmr/ktkwmr.com/issues";
const GITHUB = "https://github.com/ktkwmr";
const UPDATED = "2026-12-30";
export const ABOUT_MODIFIED = UPDATED;

const appList = (lang) =>
  `<ul>
${APPS.map((a) => `  <li><a href="${appPath(lang, a.slug)}">${escapeHtml(a.name)}</a>: ${escapeHtml(a[lang].lead)}</li>`).join("\n")}
</ul>`;

// Notes and credits of each app (#app-<slug>), from app-notes.mjs
const appNotes = (lang) =>
  APPS.map((a) => {
    const n = NOTES[a.slug] && NOTES[a.slug][lang];
    if (!n) throw new Error(`app-notes.mjs: nothing for "${a.slug}" (${lang})`);
    return `<h3 id="app-${a.slug}">${escapeHtml(a.name)}</h3>
<ul>
${[...(n.notes || []), ...n.credits].map((x) => `  <li>${x}</li>`).join("\n")}
</ul>`;
  }).join("\n");

const T = {
  en: {
    title: "About ktkwmr.com",
    heading: "About ktkwmr.com",
    description: "ktkwmr.com is run by ktkwmr, an engineer who sings, plays guitar, and writes songs. Free browser apps for practicing and making music.",
    body: () => `
<p class="lead">Web apps for people who sing and play: practicing your part from sheet music, adding harmony, changing the key of a song, and more.</p>

<h2 id="operator">Who runs this site</h2>
<p>ktkwmr.com is run by ktkwmr, a software engineer who sings, plays guitar, and writes songs.</p>
<p>I picked up the guitar in high school and started playing on the street. At university I led the guitar club. These days I work as a software engineer, and my wife and I play live as a duo from time to time.</p>
<ul>
  <li>Contact: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
  <li>Source code: <a href="${GITHUB}" rel="noopener">github.com/ktkwmr</a></li>
</ul>

<h2 id="why">Why I started</h2>
<p>When I practiced guitar or singing, I could not find many tools that fit the way I use them. So I thought: why not make them myself? I want to keep making tools, and not only for practice, that bring music closer and make it more fun.</p>

<h2 id="principles">The apps</h2>
<p>All apps are free and need no sign-up. The scores, recordings, and chord charts you open are processed in your browser and are not sent to a server. Some apps download a library or an AI model the first time, but never your files. Every app and guide is in English and Japanese.</p>
<p>Some apps may show Google AdSense ads on the app screen. The guides, this page, and the top page have no ads. See the <a href="${PRIVACY_PATH.en}">privacy policy</a> for details.</p>
${appList("en")}

<h2 id="how">How they are made</h2>
<p>What to build comes from my own practice and from the people who use the apps. I write the apps with the help of an AI coding assistant, and try each change on a phone and a computer before it goes live. What changed is listed in <a href="${UPDATES_PATH.en}">Updates</a>.</p>
<p>Screenshots in the <a href="${GUIDES_PATH.en}">guides</a> are taken from the real apps, and tables of keys and tempos are generated from the same data the apps use. I write them from my own musical knowledge with the help of AI; if you find a mistake, please let me know.</p>

<h2 id="contact">Contact</h2>
<p>Questions, bug reports, and requests are welcome by email (<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>) or on <a href="${ISSUES}" rel="noopener">GitHub Issues</a>. Replies may take a few days.</p>
<p>If something goes wrong in an app, please tell me what you did, the kind of file, your device, and your browser. GitHub Issues are public: do not include personal information, and do not attach scores or recordings you do not have the rights to.</p>

<h2 id="disclaimer">Disclaimer</h2>
<p>Reading scores, finding chords, separating parts, and detecting pitch are done automatically and can be wrong. Check the results before you rely on them on stage. The apps and guides are provided as they are, and may change or end without notice. We are not responsible for any loss or damage resulting from the use of this site, or for the content of other websites it links to.</p>

<h2 id="copyright">Copyright</h2>
<p>The text, images, and design of this site are © 2026 ktkwmr. The apps' source code is open source; libraries and AI models keep their own licenses, listed in each app. Please open only music you have the right to use.</p>

<h2 id="app-notes">Notes and credits for each app</h2>
${appNotes("en")}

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
<p>ktkwmr.com は、歌とギターと作曲をやるソフトウェアエンジニア ktkwmr が運営しています。</p>
<p>高校時代にギターを始め、ストリートライブをするようになりました。大学ではギターサークルの代表を務めました。社会人になってからは、ソフトウェアエンジニアとして仕事をしながら、妻とユニットを組んで不定期にライブを開催しています。</p>
<ul>
  <li>お問い合わせ：<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
  <li>ソースコード：<a href="${GITHUB}" rel="noopener">github.com/ktkwmr</a></li>
</ul>

<h2 id="why">作り始めたきっかけ</h2>
<p>楽器や歌を練習するとき、自分の使い方に合ったツールがあまりなく、「だったら作ってしまおう！」と思ったのがきっかけです。練習ツールだけでなく、音楽がもっと身近に、もっと楽しくなるようなツールを作っていきたいと思っています。</p>

<h2 id="principles">アプリについて</h2>
<p>どのアプリも無料で、登録は要りません。開いた楽譜・音源・コード譜はブラウザの中で処理し、サーバーには送りません。最初にライブラリや AI モデルをダウンロードするアプリもありますが、ファイルを送ることはありません。アプリもガイドも日本語と英語で用意しています。</p>
<p>一部のアプリでは、アプリの画面に Google AdSense の広告を表示することがあります。ガイド・このページ・トップページに広告はありません。詳しくは<a href="${PRIVACY_PATH.ja}">プライバシーポリシー</a>をご覧ください。</p>
${appList("ja")}

<h2 id="how">作り方</h2>
<p>何を作るかは、自分の練習や、使ってくれる人の声から決めています。開発には AI のコーディング支援を使い、変更はスマホと PC で試してから公開しています。変えたことは<a href="${UPDATES_PATH.ja}">更新履歴</a>にまとめています。</p>
<p><a href="${GUIDES_PATH.ja}">ガイド</a>の画面写真は実際のアプリから撮り、キーやテンポの表はアプリと同じデータから作っています。自身の音楽の知識と AI のサポートで作成していますが、間違いに気づいたら教えてください。</p>

<h2 id="contact">お問い合わせ</h2>
<p>質問・不具合の報告・要望は、メール（<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>）か <a href="${ISSUES}" rel="noopener">GitHub Issues</a> へどうぞ。返信に数日かかることがあります。</p>
<p>アプリの動きがおかしいときは、したこと、ファイルの種類、端末とブラウザを教えてください。GitHub Issues の内容は公開されます。個人情報は書かず、権利を持っていない楽譜や音源は添付しないでください。</p>

<h2 id="disclaimer">免責事項</h2>
<p>楽譜の読み取り・コードの推定・パートの分離・音程の検出は自動で行うため、間違うことがあります。本番で使う前に確かめてください。アプリとガイドは現状のまま提供し、予告なく変更・終了することがあります。本サイトの利用によって生じた損害と、本サイトからリンクしている外部サイトの内容について、運営者は責任を負いません。</p>

<h2 id="copyright">著作権</h2>
<p>このサイトの文章・画像・デザインの著作権は ktkwmr にあります（© 2026 ktkwmr）。アプリのソースコードはオープンソースで、使っているライブラリや AI モデルはそれぞれのライセンスに従います（各アプリに一覧があります）。読み込む曲や楽譜は、使う権利のあるものをお使いください。</p>

<h2 id="app-notes">アプリごとの注意とライセンス</h2>
${appNotes("ja")}

<p class="updated">最終更新：${UPDATED.replace(/-/g, "/")}</p>
`,
  },
};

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
  return renderDoc({ lang, paths: ABOUT_PATH, title: p.title, description: p.description, heading: p.heading, body: p.body(), jsonLd, source: "about.mjs" });
}
