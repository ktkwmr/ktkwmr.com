// The privacy policy for the whole domain (https://ktkwmr.com/privacy/ and /ja/privacy/): the top page, and what every
// app shares (Cloudflare, Web Analytics, and Google Analytics through Cloudflare Zaraz with the cookie banner).
// Section 6 has what is particular to each app (#<slug>), from app-notes.mjs; /<slug>/privacy/ redirects there.
// The cookie banner of Zaraz links to this page. Update PRIVACY_MODIFIED when the content changes (here or in app-notes.mjs).
import { ORIGIN, escapeHtml } from "./util.mjs";
import { APPS, PRIVACY_PATH, appPath } from "./home.mjs";
import { NOTES } from "./app-notes.mjs";
import { renderDoc } from "./layout.mjs";

export const PRIVACY_MODIFIED = "2026-12-30";

const CLOUDFLARE = "https://www.cloudflare.com/privacypolicy/";
const GOOGLE = "https://policies.google.com/privacy";
const GOOGLE_PARTNERS = "https://policies.google.com/technologies/partner-sites";

const ADS = "https://policies.google.com/technologies/ads";

const W = {
  en: { camera: "Camera", storage: "Saved in your browser", send: "Extra information sent outside", events: "Recorded in Google Analytics, only if you agree", noAnalytics: "This app's own pages do not show the cookie banner, use Google Analytics, or show ads.", ads: "The app screen may show ads from Google AdSense (see section 4).", noAds: "This app does not show ads.", and: ", " },
  ja: { camera: "カメラ", storage: "ブラウザに保存するデータ", send: "このアプリだけの外部への送信", events: "同意した場合に Google アナリティクスで記録すること", noAnalytics: "このアプリのページでは、Cookie のバナー・Google アナリティクス・広告を使いません。", ads: "アプリの画面に Google AdSense の広告を表示することがあります（4. を参照）。", noAds: "このアプリに広告はありません。", and: "・" },
};
const adApps = (lang) => APPS.filter((a) => NOTES[a.slug].ads).map((a) => escapeHtml(a.name)).join(W[lang].and);
const ul = (items) => `<ul>\n${items.map((x) => `  <li>${x}</li>`).join("\n")}\n</ul>`;
const para = (items) => items.map((x) => `<p>${x}</p>`).join("\n");
const eachApp = (lang) =>
  APPS.map((a) => {
    const n = NOTES[a.slug], t = n && n[lang], w = W[lang];
    if (!t) throw new Error(`app-notes.mjs: nothing for "${a.slug}" (${lang})`);
    return `<h3 id="${a.slug}"><a href="${appPath(lang, a.slug)}">${escapeHtml(a.name)}</a></h3>
${para(t.app)}
${t.camera ? `<h4>${w.camera}</h4>\n${para(t.camera)}\n` : ""}<h4>${w.storage}</h4>
${ul(t.storage)}
${t.del ? para(t.del) + "\n" : ""}${t.send ? `<h4>${w.send}</h4>\n${ul(t.send)}\n` : ""}${t.events ? `<h4>${w.events}</h4>\n${ul(t.events)}\n` : ""}<p>${n.analytics ? (n.ads ? w.ads : w.noAds) : w.noAnalytics}</p>`;
  }).join("\n\n");

const T = {
  en: {
    title: "Privacy policy – ktkwmr",
    heading: "Privacy policy",
    description: "How the apps on ktkwmr.com handle information: your files stay on your device, Cloudflare hosting and page views without cookies, and Google Analytics only if you agree in the cookie banner.",
    body: () => `
<p class="lead">This policy covers https://ktkwmr.com/ and every app on ktkwmr.com. Sections 1 to 5 apply to all of them; section 6 says what each app does with the files you open, what it saves, and what it records. In short: the music, charts, and recordings you use in the apps stay on your device.</p>

<h2 id="operator">1. Operator</h2>
<p>ktkwmr (an individual; see <a href="/about/">About</a>). Questions: <a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> or <a href="https://github.com/ktkwmr/ktkwmr.com/issues" rel="noopener">GitHub Issues</a>.</p>

<h2 id="files">2. Your files</h2>
<p>The apps work inside your browser. The files you open, what you type, and what you record are processed on your device and are not uploaded. There are no accounts, and we do not ask for your name, email address, or other personal information.</p>
<p>What each app saves in your browser (settings, recent songs) stays on your device and is not sent to us; it is listed in section 6. To delete it, clear the data of this site (site data, cookies, and storage for ktkwmr.com) in your browser settings.</p>

<h2 id="external">3. Information sent outside</h2>
<p>Your browser sends information to the following services. Together with “Extra information sent outside” in section 6, this list serves as the notice of external transmission required under Japan's Telecommunications Business Act.</p>
<div class="table-wrap">
  <table>
    <thead><tr><th scope="col">Service</th><th scope="col">When</th><th scope="col">Information sent</th><th scope="col">Purpose</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a> (Cloudflare, Inc.)</th><td>Every page and file request</td><td>IP address, browser information (user agent), requested URL, date and time</td><td>Hosting the site, security, and access logs for operation</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a> (Cloudflare, Inc.)</th><td>Every page view</td><td>IP address, browser information, the URL of the page, referrer, page load time. No cookies are used.</td><td>Counting page views</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Zaraz</a> (Cloudflare, Inc.)</th><td>Every page view, and when you use an app (such as tapping a button)</td><td>IP address, browser information, the URL of the page, referrer, and the usage events in section 5</td><td>Showing the cookie banner, and passing usage events on to Google Analytics only if you agree</td></tr>
      <tr><th scope="row"><a href="${GOOGLE}" rel="noopener">Google Analytics</a> (Google LLC)</th><td>Only if you choose “Accept all” in the cookie banner. Sent from Cloudflare's servers, not from your browser</td><td>A random ID for your browser, the URL of the page, referrer, browser information, approximate location from a shortened IP address, and the usage events in section 5</td><td>Understanding how the site is used, to improve it</td></tr>
      <tr><th scope="row"><a href="${ADS}" rel="noopener">Google AdSense</a> (Google LLC)</th><td>When you open the app screen of ${adApps("en")} (not the guides or other pages)</td><td>Cookies and other identifiers, IP address, browser information (user agent), the URL of the page, referrer, and which ads were shown and clicked</td><td>Showing ads (which may be based on your visits to this and other sites), measuring them, and preventing fraud</td></tr>
    </tbody>
  </table>
</div>
<p>Some apps also download libraries from another host (jsDelivr); section 6 says which. Your files are not sent with them.</p>

<h2 id="cookies">4. Cookies</h2>
<p>The site uses cookies for analytics (and, in some apps, for ads; see below):</p>
<ul>
  <li><b>Your choice in the cookie banner</b> (set by Cloudflare Zaraz when you choose), so the banner is not shown again. One choice applies to every app on ktkwmr.com.</li>
  <li><b>A random ID for Google Analytics</b>, only if you choose “Accept all”, to count returning visits. It does not contain your name or other personal details.</li>
</ul>
<p>You can change your choice at any time from “Cookie settings” at the bottom of each page. That choice is for analytics.</p>
<p id="ads"><b>Advertising:</b> the app screens of ${adApps("en")} (not the guides or other pages) load code from <b>Google AdSense</b> and may show ads. Google and its partners may set cookies for this. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this site or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet. You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com/" rel="noopener">Google's Ads Settings</a>, or opt out of some third-party vendors' use of cookies for personalized advertising at <a href="https://www.aboutads.info/" rel="noopener">www.aboutads.info</a>. See also <a href="${ADS}" rel="noopener">how Google uses cookies in advertising</a>. In the EEA, the UK, and Switzerland, Google's consent message asks for your choice before personalized ads are shown. Your sheet music is never sent to ad vendors.</p>

<h2 id="analytics">5. Analytics</h2>
<p>Page views are counted with <b>Cloudflare Web Analytics</b>, without cookies and without tracking visitors across sites.</p>
<p>Only if you agree in the cookie banner, <b>Google Analytics</b> (through <b>Cloudflare Zaraz</b>) also records how the apps and guides are used, so we can improve them: the pages viewed and for how long, where you came from, the buttons and links tapped and the settings changed (by name, and for settings their value), how long sound was played, and the kind, length, number, and result of what an app did (such as “an MP3 file of 4 minutes, separated in 40 seconds”). Section 6 lists what each app records.</p>
<p>File names, titles, the names you give to things, what you type, and the music, charts, and recordings themselves are never sent. The data goes to Google from Cloudflare's servers (your browser does not connect to Google), with the end of your IP address removed. Google signals and advertising features are turned off, and the data is kept for 14 months. See <a href="${GOOGLE_PARTNERS}" rel="noopener">how Google uses information from sites that use its services</a>. If you choose “Reject all”, or do not choose, nothing is sent to Google Analytics.</p>

<h2 id="apps">6. Each app</h2>
<p>${APPS.map((a) => `<a href="#${a.slug}">${escapeHtml(a.name)}</a>`).join(" · ")}</p>
${eachApp("en")}

<h2 id="third-party">7. Sharing with third parties</h2>
<p>We do not collect personal information that identifies you, and we do not sell or provide it to third parties, except where required by law.</p>

<h2 id="changes">8. Changes</h2>
<p>We may update this policy when the site changes. The updated policy applies from the time it is posted here.</p>
<p>Effective: November 28, 2026 (last updated: December 30, 2026)</p>
`,
  },
  ja: {
    title: "プライバシーポリシー – ktkwmr",
    heading: "プライバシーポリシー",
    description: "ktkwmr.com のアプリでの情報の取り扱い。ファイルは端末の外に出ないこと、Cloudflare での配信と Cookie を使わない閲覧数の集計、Cookie のバナーで同意した場合のみの Google アナリティクスについて。",
    body: () => `
<p class="lead">このポリシーは、https://ktkwmr.com/と、ktkwmr.com のすべてのアプリを対象としています。1.〜5. は全アプリに共通で、開いたファイルの扱い・保存するデータ・記録する内容はアプリごとに 6. に書いています。要点は、アプリで使う曲・コード譜・録音は端末の外に出ないことです。</p>

<h2 id="operator">1. 運営者</h2>
<p>ktkwmr（個人。<a href="/ja/about/">運営者情報</a>）。お問い合わせはメール（<a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a>）か <a href="https://github.com/ktkwmr/ktkwmr.com/issues" rel="noopener">GitHub Issues</a> へ。</p>

<h2 id="files">2. あなたのファイル</h2>
<p>アプリはブラウザの中で動きます。開いたファイル、入力した内容、録音した音は端末の中で処理し、アップロードしません。アカウント登録はなく、氏名やメールアドレスなどの個人情報をお聞きすることもありません。</p>
<p>アプリがブラウザに保存するもの（設定・最近の曲など）は端末の中にだけあり、運営者には送られません。内容は 6. に書いています。消したいときは、ブラウザの設定でこのサイト（ktkwmr.com）のデータ（サイトデータ・Cookie・ストレージ）を削除してください。</p>

<h2 id="external">3. 外部への送信</h2>
<p>お使いのブラウザから次のサービスに情報が送信されます。6. の「このアプリだけの外部への送信」と合わせて、電気通信事業法の外部送信規律に基づく公表を兼ねています。</p>
<div class="table-wrap">
  <table>
    <thead><tr><th scope="col">送信先</th><th scope="col">タイミング</th><th scope="col">送信される情報</th><th scope="col">利用目的</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a>（Cloudflare, Inc.）</th><td>すべてのページ・ファイルの読み込み時</td><td>IP アドレス、ブラウザの情報（ユーザーエージェント）、アクセスした URL、日時</td><td>サイトの配信、セキュリティの確保、運用のためのアクセスログ</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a>（Cloudflare, Inc.）</th><td>ページを開いたとき</td><td>IP アドレス、ブラウザの情報、閲覧したページの URL、参照元、ページの表示速度。Cookie は使いません。</td><td>ページの閲覧数の集計</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Zaraz</a>（Cloudflare, Inc.）</th><td>ページを開いたとき、アプリを操作したとき（ボタンを押したときなど）</td><td>IP アドレス、ブラウザの情報、閲覧したページの URL、参照元、5. に書いた操作の情報</td><td>Cookie のバナーの表示と、同意した場合に限り Google アナリティクスへ操作の情報を渡すこと</td></tr>
      <tr><th scope="row"><a href="${GOOGLE}" rel="noopener">Google アナリティクス</a>（Google LLC）</th><td>Cookie のバナーで「すべて同意」を選んだ場合のみ。お使いのブラウザからではなく Cloudflare のサーバーから送信</td><td>ブラウザごとのランダムな ID、閲覧したページの URL、参照元、ブラウザの情報、末尾を削った IP アドレスから推定するおおよその地域、5. に書いた操作の情報</td><td>サイトの使われ方を知り、改善すること</td></tr>
      <tr><th scope="row"><a href="${ADS}" rel="noopener">Google AdSense</a>（Google LLC）</th><td>${adApps("ja")} のアプリの画面を開いたとき（ガイドなどのページでは送信しません）</td><td>Cookie などの識別子、IP アドレス、ブラウザの情報（ユーザーエージェント）、閲覧したページの URL、参照元、表示・クリックされた広告の情報</td><td>広告の表示（本サイトやほかのサイトへのアクセス情報に基づくものを含む）、効果の測定、不正の防止</td></tr>
    </tbody>
  </table>
</div>
<p>アプリによっては、ライブラリをほかのホスト（jsDelivr）からダウンロードします。どのアプリかは 6. に書いています。ファイルの内容は送りません。</p>

<h2 id="cookies">4. Cookie</h2>
<p>アクセス解析のために Cookie を使います（一部のアプリでは広告にも。下記）。</p>
<ul>
  <li><b>Cookie のバナーでの選択：</b>選んだときに Cloudflare Zaraz が保存し、バナーを再び出さないようにします。1 回の選択が ktkwmr.com のすべてのアプリに効きます。</li>
  <li><b>Google アナリティクス用のランダムな ID：</b>「すべて同意」を選んだ場合のみ。再訪を数えるためのもので、氏名などの個人の情報は含みません。</li>
</ul>
<p>選択は、各ページの下にある「Cookie の設定」からいつでも変えられます。この選択はアクセス解析についてのものです。</p>
<p id="ads"><b>広告：</b>${adApps("ja")} のアプリの画面（ガイドなどのページを除く）では、<b>Google AdSense</b> のコードを読み込み、広告を表示することがあります。これに伴い、Google とそのパートナーが広告用の Cookie を保存することがあります。Google などの第三者配信事業者は Cookie を使用して、ユーザーが本サイトやほかのサイトに過去にアクセスした際の情報に基づいて広告を配信します。Google が広告 Cookie を使用することにより、Google やそのパートナーは、本サイトやインターネット上のほかのサイトへのアクセス情報に基づいて、適切な広告を表示できます。パーソナライズ広告は <a href="https://adssettings.google.com/" rel="noopener">Google の広告設定</a>で無効にできます。また、<a href="https://www.aboutads.info/" rel="noopener">www.aboutads.info</a> で、第三者配信事業者による Cookie のパーソナライズ広告への使用を無効にできます。<a href="${ADS}" rel="noopener">Google による広告での Cookie の使用</a>もご覧ください。EEA・英国・スイスでは、パーソナライズ広告を表示する前に Google の同意メッセージで選択を求めます。楽譜の内容が広告配信事業者に送られることはありません。</p>

<h2 id="analytics">5. アクセス解析</h2>
<p>ページの閲覧数は <b>Cloudflare Web Analytics</b> で、Cookie を使わず、サイトをまたいだ追跡もせずに数えています。</p>
<p>また、Cookie のバナーで同意した場合に限り、アプリと記事の使われ方を知って改善するため、<b>Cloudflare Zaraz</b> を通じて <b>Google アナリティクス</b>で次の情報を記録します：見たページと開いていた時間、どこから来たか、押したボタンやリンク・変えた設定（名前と、設定はその値）、音を鳴らした時間、アプリがしたことの種類・長さ・数・結果（「4 分の MP3 ファイルを 40 秒で分離」など）。アプリごとに記録する内容は 6. に書いています。</p>
<p>ファイル名・タイトル・あなたが付けた名前・入力した文字、曲・コード譜・録音そのものは送りません。データは Cloudflare のサーバーから IP アドレスの末尾を削って Google に送り、お使いのブラウザが Google に直接つながることはありません。Google シグナルと広告の機能は使わず、データの保持期間は 14 か月です。Google によるデータの使われ方は<a href="${GOOGLE_PARTNERS}" rel="noopener">Google のサービスを使用するサイトやアプリから収集した情報の Google による使用</a>をご覧ください。「すべて拒否」を選んだ場合や、選ばなかった場合は、Google アナリティクスには何も送られません。</p>

<h2 id="apps">6. 各アプリ</h2>
<p>${APPS.map((a) => `<a href="#${a.slug}">${escapeHtml(a.name)}</a>`).join(" · ")}</p>
${eachApp("ja")}

<h2 id="third-party">7. 第三者への提供</h2>
<p>本サイトは、個人を特定できる情報を収集していません。法令に基づく場合を除き、個人情報を第三者に販売・提供することはありません。</p>

<h2 id="changes">8. 改定</h2>
<p>サイトの変更に合わせて、本ポリシーを改定することがあります。改定後のポリシーは、このページに掲載した時点から適用されます。</p>
<p>制定日：2026 年 11 月 28 日（最終改定日：2026 年 12 月 30 日）</p>
`,
  },
};

export function renderPrivacy(lang) {
  const p = T[lang];
  return renderDoc({ lang, paths: PRIVACY_PATH, title: p.title, description: p.description, heading: p.heading, body: p.body(), css: "\n    .doc h4 { margin: 14px 0 4px; font-size: 14px; }\n", source: "privacy.mjs" });
}
