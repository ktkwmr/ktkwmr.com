// What changed on the site (https://ktkwmr.com/updates/ and /ja/updates/), newest first.
// Only changes a visitor can notice, taken from the merged pull requests. Add to the top; the date is the day it went live.
// `app`: a slug in APPS (home.mjs), or null for the site itself.
import { ORIGIN, escapeHtml } from "./util.mjs";
import { APPS, UPDATES_PATH, HOME_PATH, ABOUT_PATH, CONTACT_EMAIL, appPath } from "./home.mjs";
import { renderDoc } from "./layout.mjs";

export const UPDATES = [
  { date: "2026-12-30", app: "sheetmusicfingerings", en: "New app: puts a recorder or saxophone fingering chart under every note of a score.", ja: "新しいアプリ。楽譜のすべての音符の下に、リコーダー・サックスの運指図を付けます。" },
  { date: "2026-12-26", app: null, en: "One About page and one privacy policy now cover every app. Guides that overlapped were merged, and Stem Splitter was taken down.", ja: "アプリごとに分かれていた運営者情報とプライバシーポリシーを 1 つにまとめました。内容の重なるガイドを統合し、Stem Splitter の公開を終了しました。" },
  { date: "2026-12-22", app: "notechain", en: "Only touching tiles with the same note are cleared together, and new tiles lean toward the notes you cleared.", ja: "となりの同じ音のタイルだけが一緒に消えるようにし、補充されるタイルを消えた音に寄せました。" },
  { date: "2026-12-21", app: "sheetmusicplayer", en: "Choral scores: fixed eighth notes pushed across the bar line, and wrong octaves at the start of a line.", ja: "合唱譜の読み取りで、小節線を越えた 8 分音符と、段の頭のオクターブの読み違いを直しました。" },
  { date: "2026-12-18", app: "notechain", en: "Added a practice mode with no clock and no score.", ja: "時間も得点もない練習モードを追加しました。" },
  { date: "2026-12-17", app: "sheetmusicplayer", en: "Triplets read as plain quarter notes are corrected. Fixed scores that could not be shown on an iPhone.", ja: "ふつうの 4 分音符と読まれた 3 連符を直すようにしました。iPhone で楽譜を表示できないことがある不具合を直しました。" },
  { date: "2026-12-13", app: "notechain", en: "New app: a puzzle of tracing note names in scale order.", ja: "新しいアプリ。音名のタイルをドレミの順になぞって消すパズルです。" },
  { date: "2026-12-12", app: "noteflash", en: "New app: a game for reading notes on the staff.", ja: "新しいアプリ。五線譜の音符を読むゲームです。" },
  { date: "2026-12-07", app: "notenamer", en: "Added a Korean version.", ja: "韓国語版を追加しました。" },
  { date: "2026-12-06", app: "karaoketrainer", en: "Lyrics on the timeline (beta): recognize them or paste them in.", ja: "歌詞をタイムラインに表示できるようにしました（ベータ版。認識と貼り付け）。" },
  { date: "2026-12-05", app: "sheetmusicharmonizer", en: "New app: adds a harmony part to a photo of a score.", ja: "新しいアプリ。楽譜の写真からハモリを作ります。" },
  { date: "2026-12-01", app: "partpracticeplayer", en: "New app: turns a choral score into practice audio with your part louder.", ja: "新しいアプリ。合唱の楽譜を、自分のパートを強調した音取り音源にします。" },
  { date: "2026-11-27", app: "vocalharmonymaker", en: "New app: adds a harmony to the vocals of a song, in the singer's own voice.", ja: "新しいアプリ。曲のボーカルに、歌っている人の声でハモリを付けます。" },
  { date: "2026-11-23", app: "sheetmusicplayer", en: "Repeat signs and 1st / 2nd endings are followed, and can be added in Edit.", ja: "繰り返し記号と 1 番・2 番かっこをたどって再生し、編集画面でも付けられるようにしました。" },
  { date: "2026-11-23", app: "karaoketrainer", en: "Added a tempo change (50–150%). Vibrato no longer counts as off pitch.", ja: "テンポの変更（50〜150%）を追加しました。ビブラートで揺れても外れにならないよう、判定を直しました。" },
  { date: "2026-11-22", app: "karaoketrainer", en: "New app: shows your pitch over the original melody.", ja: "新しいアプリ。原曲のメロディに自分の音程を重ねて表示します。" },
  { date: "2026-11-10", app: "notenamer", en: "New app: writes the note names under every note of a score.", ja: "新しいアプリ。楽譜のすべての音符の下に音名を書きます。" },
  { date: "2026-11-07", app: "sheetmusicplayer", en: "Read several files as one score, and reopen recent scores.", ja: "複数のファイルを 1 つの楽譜として読み取れるようにし、最近の楽譜を開き直せるようにしました。" },
  { date: "2026-11-04", app: "sheetmusicplayer", en: "Works in Safari on iPhone (iOS 27.2) and Chrome on Android.", ja: "iPhone の Safari（iOS 27.2）と Android の Chrome で動くようにしました。" },
  { date: "2026-11-02", app: "demotrackmaker", en: "New app: a backing track from a chord progression, with recording on top.", ja: "新しいアプリ。コード進行から伴奏を作り、歌や楽器を重ねて録音できます。" },
  { date: "2026-10-25", app: "vocalladder", en: "New app: a piano accompanist for vocal warm-ups.", ja: "新しいアプリ。発声練習のピアノ伴奏を自動で弾きます。" },
  { date: "2026-10-24", app: "looptrainer", en: "New app: loops any section of a recording at any speed and key.", ja: "新しいアプリ。音源のキーとテンポを変えて、好きな区間をループ再生します。" },
  { date: "2026-10-21", app: "sheetmusicplayer", en: "New app: plays sheet music from a photo.", ja: "新しいアプリ。楽譜の写真を読み取って再生します。" },
  { date: "2026-10-20", app: "setlistmetronome", en: "New app: a metronome that remembers every song in a setlist.", ja: "新しいアプリ。セットリストの曲ごとにテンポを覚えるメトロノームです。" },
  { date: "2026-10-18", app: "guitarchordfinder", en: "New app: chord shapes for alternate tunings.", ja: "新しいアプリ。変則チューニングのコードの押さえ方を探せます。" },
  { date: "2026-10-03", app: "chordtransposer", en: "The first app on this site: transposes chord charts.", ja: "このサイトの最初のアプリ。コード譜を移調します。" },
];
export const UPDATES_MODIFIED = UPDATES[0].date;

const T = {
  en: { title: "Updates – ktkwmr.com", heading: "Updates", description: "What changed in the apps and guides on ktkwmr.com: new apps, new features, and fixes, by date.", lead: "New apps, new features, and fixes people asked for or ran into. Small fixes are left out.", site: "Site", ask: `Found a problem, or missing something? <a href="mailto:${CONTACT_EMAIL}">Write to me</a>. See also <a href="${ABOUT_PATH.en}">About</a>.` },
  ja: { title: "更新履歴 – ktkwmr.com", heading: "更新履歴", description: "ktkwmr.com のアプリとガイドの更新履歴。新しいアプリ、機能の追加、不具合の修正を日付順に。", lead: "新しいアプリ、機能の追加、不具合の修正をまとめています。細かい修正は省いています。", site: "サイト全体", ask: `不具合や「こういう機能がほしい」があれば、<a href="mailto:${CONTACT_EMAIL}">メール</a>で教えてください。<a href="${ABOUT_PATH.ja}">運営者情報</a>もご覧ください。` },
};
const fmt = (lang, d) => {
  const [y, m, day] = d.split("-").map(Number);
  return lang === "ja" ? `${y}年${m}月${day}日` : `${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m - 1]} ${day}, ${y}`;
};

export function renderUpdates(lang) {
  const p = T[lang];
  const name = (slug) => {
    if (!slug) return p.site;
    const a = APPS.find((x) => x.slug === slug);
    if (!a) throw new Error(`updates.mjs: no app "${slug}" in APPS`);
    return `<a href="${appPath(lang, slug)}">${escapeHtml(a.name)}</a>`;
  };
  const body = `
<p class="lead">${p.lead}</p>
<dl class="updates">
${UPDATES.map((u) => `  <div><dt><time datetime="${u.date}">${fmt(lang, u.date)}</time> <b>${name(u.app)}</b></dt><dd>${escapeHtml(u[lang])}</dd></div>`).join("\n")}
</dl>
<p>${p.ask}</p>
`;
  const css = `
    .doc .updates > div { padding: 12px 0; border-top: 1px solid var(--line); }
    .doc .updates time { color: var(--subtle); font-size: 13px; margin-right: 8px; }
    .doc .updates dd { margin: 2px 0 0; }
`;
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: p.title, url: ORIGIN + UPDATES_PATH[lang], inLanguage: lang, dateModified: UPDATES_MODIFIED, isPartOf: { "@type": "WebSite", name: "ktkwmr", url: ORIGIN + HOME_PATH[lang] } };
  return renderDoc({ lang, paths: UPDATES_PATH, title: p.title, description: p.description, heading: p.heading, body, css, jsonLd, source: "updates.mjs" });
}
