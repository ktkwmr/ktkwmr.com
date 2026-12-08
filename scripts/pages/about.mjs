// About this site (https://ktkwmr.com/about/ and /ja/about/): who runs ktkwmr.com, why, how the apps and guides are
// made, contact, disclaimer, copyright, and the full update history (UPDATES in home.mjs).
// Counts and the list of apps come from APPS, so this page needs no change when an app is added.
// Update the date at the end (最終更新 / Last updated) when the text changes.
import { ORIGIN, escapeHtml } from "./util.mjs";
import { APPS, UPDATES, ABOUT_PATH, GUIDES_PATH, PRIVACY_PATH, HOME_PATH, CONTACT_EMAIL, appPath, guideCount, updateItem } from "./home.mjs";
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
    title: "About ktkwmr.com – who makes these apps and how",
    heading: "About ktkwmr.com",
    description: "ktkwmr.com is a set of free browser apps for people who sing and play, made by an individual developer. Who runs it, how the apps and guides are made, and how to get in touch.",
    body: () => `
<p class="lead">ktkwmr.com is a collection of free web apps for people who sing and play music: practicing a part from sheet music, making harmony lines, changing the key of a song, warming up, and keeping tempo on stage. There are ${APPS.length} apps and ${guideCount()} guides, all in English and Japanese.</p>

<h2 id="operator">Who runs this site</h2>
<p>ktkwmr.com is made and run by <b>ktkwmr</b>, an individual developer who sings and plays. It is not a company and has no other staff. Every app began as a tool I wanted for my own practice or for the people I play with: something that existing apps made slow, expensive, or tied to an account.</p>
<ul>
  <li>Operator: ktkwmr (individual)</li>
  <li>Site: <a href="${ORIGIN}/">${ORIGIN}/</a></li>
  <li>Contact: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
  <li>Source code: <a href="${GITHUB}" rel="noopener">github.com/ktkwmr</a></li>
</ul>

<h2 id="principles">What every app has in common</h2>
<ul>
  <li><b>Free, with no account.</b> Open the page and start. Nothing is locked behind a sign-up or payment.</li>
  <li><b>Your files stay on your device.</b> Scores, recordings, and chord charts are processed inside your browser and are not uploaded. Some apps download a library or an AI model the first time; the files you open are never sent with it.</li>
  <li><b>Works offline.</b> After the first visit, you can add an app to your home screen and use it without a connection, for example in a rehearsal room.</li>
  <li><b>English and Japanese.</b> Every app and guide is written in both languages.</li>
</ul>
<p>To keep the apps free, some of them show Google AdSense ads on the app screen. The guides, this page, and the top page have no ads. See the <a href="${PRIVACY_PATH.en}">privacy policy</a> for what is collected and how to opt out.</p>

<h2 id="apps">The apps</h2>
${appList("en")}

<h2 id="how">How the apps and guides are made</h2>
<p>I decide what each app should do from my own practice and from feedback, and build it with the help of an AI coding assistant. Before a change goes live, it is checked on a preview of the site on a phone and a computer, and checked again after it is published.</p>
<p>Each app has <a href="${GUIDES_PATH.en}">guides</a>: how to use it, and the music knowledge behind it (how tempo markings map to BPM, how a capo changes the key, how music recognition works, and so on). The guides follow these rules:</p>
<ul>
  <li>Screenshots are taken from the real app, and are retaken when the app changes.</li>
  <li>Tables and numbers (keys, tempos, note names) are generated from the same data the app uses, so they cannot disagree with it.</li>
  <li>General facts are checked against primary sources such as specifications and official documentation. Where sources disagree, the guide says so.</li>
  <li>Musical examples are my own or in the public domain.</li>
  <li>Every article is read by me on a preview before it is published.</li>
</ul>
<p>If you find a mistake, please tell me by <a href="mailto:${CONTACT_EMAIL}">email</a> or on <a href="${ISSUES}" rel="noopener">GitHub Issues</a>. Corrections are made in both languages and noted in the history below when they change what an app does.</p>

<h2 id="contact">Contact</h2>
<p>Questions, bug reports, and requests for new features are welcome. Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>, or open an issue on <a href="${ISSUES}" rel="noopener">GitHub</a> (each app also has its own repository). Replies may take a few days.</p>

<h2 id="disclaimer">Disclaimer</h2>
<p>The apps read sheet music, detect chords, separate instruments, and estimate pitch automatically. These results can contain mistakes, so please check them before you rely on them, for example in a performance. The apps and guides are provided as they are, and I am not responsible for any loss caused by using them. Apps may change or end without notice.</p>

<h2 id="copyright">Copyright</h2>
<p>The text, images, and design of this site are © 2026 ktkwmr. The source code of the apps is published under the MIT License. Libraries and AI models used by the apps keep their own licenses, listed in each app's “About” dialog. Please use only music you have the right to use; the files you open stay on your device and are not published by the apps.</p>

<h2 id="history">History</h2>
${history("en")}

<p class="updated">Last updated: ${UPDATED}</p>
`,
  },
  ja: {
    title: "運営者情報 – ktkwmr.com",
    heading: "運営者情報",
    description: "ktkwmr.com は、歌う人・弾く人のための無料のブラウザアプリを個人で作っているサイトです。運営者、アプリとガイドの作り方、お問い合わせ先。",
    body: () => `
<p class="lead">ktkwmr.com は、歌う人・弾く人のための無料の Web アプリ集です。楽譜からパートを練習する、ハモリを作る、曲のキーを変える、発声練習をする、ステージでテンポを保つ、といった場面の道具をそろえています。アプリは ${APPS.length} 個、ガイド記事は ${guideCount()} 本で、すべて日本語と英語で読めます。</p>

<h2 id="operator">運営者</h2>
<p>ktkwmr.com は、歌と楽器をやる個人の開発者 <b>ktkwmr</b> が作り、運営しています。会社ではなく、ほかにスタッフはいません。どのアプリも、自分の練習や一緒に演奏する仲間のために欲しかった道具から始まりました。既存のアプリでは手間がかかる、高い、アカウントが必要、と感じたものです。</p>
<ul>
  <li>運営者：ktkwmr（個人）</li>
  <li>サイト：<a href="${ORIGIN}/ja/">${ORIGIN}/ja/</a></li>
  <li>お問い合わせ：<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
  <li>ソースコード：<a href="${GITHUB}" rel="noopener">github.com/ktkwmr</a></li>
</ul>

<h2 id="principles">どのアプリにも共通すること</h2>
<ul>
  <li><b>無料・登録不要。</b>開いたらすぐに使えます。登録や課金をしないと使えない機能はありません。</li>
  <li><b>ファイルは端末の中だけ。</b>楽譜・音源・コード譜はブラウザの中で処理し、アップロードしません。アプリによっては最初にライブラリや AI モデルをダウンロードしますが、開いたファイルを送ることはありません。</li>
  <li><b>オフラインで動く。</b>一度開けばホーム画面に追加でき、通信がなくても使えます（スタジオの中などでも）。</li>
  <li><b>日本語と英語。</b>アプリもガイドも両方の言語で書いています。</li>
</ul>
<p>無料で続けるため、一部のアプリではアプリの画面に Google AdSense の広告を表示しています。ガイド記事・このページ・トップページには広告はありません。集める情報と止め方は<a href="${PRIVACY_PATH.ja}">プライバシーポリシー</a>をご覧ください。</p>

<h2 id="apps">アプリ</h2>
${appList("ja")}

<h2 id="how">アプリとガイドの作り方</h2>
<p>何を作るか・どう動くべきかは、自分の練習といただいたご意見から決め、AI のコーディング支援を使って作っています。変更は公開前にサイトのプレビューをスマホと PC で確かめ、公開後にも本番で確かめています。</p>
<p>各アプリには<a href="${GUIDES_PATH.ja}">ガイド記事</a>があります。使い方と、その背景にある音楽の知識（速度記号と BPM の関係、カポでキーがどう変わるか、楽譜を読み取る仕組みなど）です。記事は次の決まりで書いています。</p>
<ul>
  <li>画面写真は実際のアプリから撮り、アプリが変わったら撮り直します。</li>
  <li>表や数値（キー・テンポ・音名など）は、アプリと同じデータから生成し、アプリと食い違わないようにしています。</li>
  <li>一般的な知識は、仕様書や公式の資料などの一次資料で確かめます。資料によって違う場合は、そう書きます。</li>
  <li>譜例は自作か、著作権の切れたものだけを使います。</li>
  <li>どの記事も、公開前にプレビューで運営者が読んでいます。</li>
</ul>
<p>間違いを見つけたら、<a href="mailto:${CONTACT_EMAIL}">メール</a>か <a href="${ISSUES}" rel="noopener">GitHub Issues</a> で教えてください。日英の両方を直し、アプリの動きが変わるものは下の更新履歴に書きます。</p>

<h2 id="contact">お問い合わせ</h2>
<p>ご質問・不具合の報告・機能の要望を歓迎します。メール（<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>）か、<a href="${ISSUES}" rel="noopener">GitHub の Issues</a>（アプリごとのリポジトリにもあります）へどうぞ。お返事には数日かかることがあります。</p>

<h2 id="disclaimer">免責事項</h2>
<p>アプリは、楽譜の読み取り・コードの推定・パートの分離・音程の推定などを自動で行います。結果には誤りが含まれることがあるため、本番の演奏などで使う前に確かめてください。アプリとガイドは現状のまま提供しており、利用によって生じた損害について運営者は責任を負いません。アプリは予告なく変更・終了することがあります。</p>

<h2 id="copyright">著作権</h2>
<p>このサイトの文章・画像・デザインの著作権は ktkwmr にあります（© 2026 ktkwmr）。アプリのソースコードは MIT ライセンスで公開しています。アプリが使うライブラリや AI モデルはそれぞれのライセンスに従い、各アプリの「このアプリについて」に一覧があります。読み込む曲・楽譜は、使う権利のあるものをお使いください。開いたファイルは端末の中だけにあり、アプリが公開することはありません。</p>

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
