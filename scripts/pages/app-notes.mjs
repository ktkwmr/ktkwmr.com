// What is particular to each app: how it handles your files, what it saves in the browser, extra services it contacts,
// what it records in Google Analytics (only with consent), and its notes and credits.
// privacy.mjs shows app / camera / storage / del / send / events under #<slug>; about.mjs shows notes / credits.
// These used to be separate pages in every app (/<slug>/privacy/ and /<slug>/about/), which now redirect here.
// When an app changes what it saves, sends, or records, change it here, and the date in privacy.mjs.
//   ads: true        the app screen shows Google AdSense ads
//   analytics: true  the app loads the cookie banner and, with consent, Google Analytics
// The values are HTML.
export const NOTES = {
  "chordtransposer": {
    "en": {
      "app": [
        "Chord charts you type or paste and files you open (text, PDF, and images) are processed only in your browser. They are never uploaded to our server or to anyone else."
      ],
      "storage": [
        "<b>Your work and settings:</b> the chord chart you are working on, the transpose and #/♭ settings, the text size, and the name of the file you opened, so you can continue next time.",
        "<b>App files:</b> the pages and files of this site you have opened, so the app loads faster next time.",
        "<b>OCR language data:</b> the Japanese and English data for reading text from images, after you first open an image or a scanned PDF."
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms\" rel=\"noopener\">jsDelivr</a> (cdn.jsdelivr.net): when you open a PDF or an image. Information sent: IP address, browser information, requested URL, date and time. <b>Your file is not sent.</b> Purpose: downloading the PDF.js and Tesseract.js libraries and the OCR language data."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Transpose: +2”);",
        "the kind and result of the files opened (such as “PDF, opened in 3 seconds”, or the kind of error), and whether a chord chart was pasted, previewed, printed, or saved;"
      ],
      "notes": [
        "We try to make the app and the articles accurate, but we do not guarantee that transposition results, text read from PDFs or images, or the information in the articles are correct or complete. Please check the result before you perform or share it."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/ChordTransposer/blob/main/LICENSE\" rel=\"noopener\">MIT License</a>. Libraries used by the app are listed under Settings → About in the app.",
        "The example songs in the articles (<i>Amazing Grace</i> and 「故郷」) are in the public domain. The chords added to them are simple examples written for this site.",
        "Chord charts you open or type in the app are processed only on your device. Respect the copyright of the songs you use."
      ]
    },
    "ja": {
      "app": [
        "入力・貼り付けたコード譜や、開いたファイル（テキスト・PDF・画像）は、ブラウザの中だけで処理されます。運営者のサーバーやほかの誰かに送られることはありません。"
      ],
      "storage": [
        "<b>編集中の内容と設定：</b>次に開いたときに続きから使えるよう、編集中のコード譜、移調と #/♭ の設定、文字サイズ、開いたファイルの名前を保存します。",
        "<b>アプリのファイル：</b>次に速く開けるよう、開いた本サイトのページやファイルを保存します。",
        "<b>OCR 用の言語データ：</b>画像やスキャンした PDF を初めて開いたときに、文字を読み取るための日本語・英語のデータを保存します。"
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms\" rel=\"noopener\">jsDelivr</a>（cdn.jsdelivr.net）：PDF や画像を開いたとき。送信される情報は IP アドレス、ブラウザの情報、アクセスした URL、日時。<b>ファイルの内容は送られません。</b>目的はPDF.js・Tesseract.js のライブラリと OCR 用の言語データのダウンロード。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「転調：+2」など）",
        "開いたファイルの種類と結果（「PDF を 3 秒で読み込み」、エラーの種類など）と、コード譜を貼り付けた・プレビューした・印刷した・保存したこと"
      ],
      "notes": [
        "アプリと記事の内容はできるだけ正確になるよう努めていますが、移調の結果、PDF や画像から読み取った文字、記事の情報が正確・完全であることを保証するものではありません。演奏や共有の前に、結果を確認してください。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/ChordTransposer/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で公開しています。アプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。",
        "記事で例に使っている曲（<i>Amazing Grace</i> と「故郷」）は、著作権の保護期間が終了しています。付けているコードは、本サイトで説明用に簡単に付けたものです。",
        "アプリで開いたり入力したりしたコード譜は、お使いの端末の中だけで処理されます。曲の著作権には十分ご注意ください。"
      ]
    },
    "ads": false,
    "analytics": true
  },
  "demotrackmaker": {
    "en": {
      "app": [
        "The chords you type, the backing made from them, the sound you record with the microphone, the audio files you open, and the effects and mix are all processed only in your browser. None of them, and none of their names, are sent to our server or to anyone else. The microphone is used only while a track is armed for recording, after your browser asks for your permission. Exporting a project, a mixdown (WAV or MP3), a track, or MIDI only saves a file on your device."
      ],
      "storage": [
        "<b>Your project:</b> the project name, tempo, chords, backing settings and edits, effects, and the audio of each track (IndexedDB), so you can continue after reloading.",
        "<b>The last mixdown format:</b> WAV or MP3 and the MP3 quality (localStorage).",
        "<b>App files:</b> the pages and files of this site, and the MP3 encoder once it has been used, so the app opens quickly (Cache Storage)."
      ],
      "del": [
        "To delete your project, use “Clear all” in the app. To delete everything, clear this site's data (site data and storage for ktkwmr.com) in your browser settings. If you want to keep a project, export it as a zip file first."
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net\" rel=\"noopener\">jsDelivr</a> (a CDN run by Prospect One and its partners): only when you choose MP3 for a mixdown (until the encoder is saved in your browser). Information sent: IP address, browser information (user agent), the URL of the library file, the page that requested it (referrer), date and time. Your audio is not sent. Purpose: downloading lamejs, the library that converts the mixdown to MP3 on your device."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Key: +2” or “Backing pattern: 8-beat rock”);",
        "when you play, pause, and record, with the number of tracks and bars, the tempo, whether the backing is on, and the length of the take (such as “3 tracks, 16 bars, 120 BPM, recorded 12.5 seconds”);",
        "which files were exported or imported (project, mixdown, MIDI, track; WAV or MP3 and its quality), their length, and whether it worked;"
      ],
      "notes": [
        "Demo Track Maker is a sketchpad for song demos, practice backing tracks, and arrangement ideas. It is not meant to replace a recording studio or a DAW (digital audio workstation): for detailed editing and mixing, export the tracks as WAV or the backing as MIDI and continue in a DAW.",
        "The backing is generated automatically from patterns, with synthesized sounds. We do not guarantee that it suits your song, or that the information on this site is correct or complete.",
        "Recording timing depends on the device and the audio interface. Use “Recording latency” in the app's settings to line up the takes.",
        "Your project is kept in your browser. It can be lost if the browser's data is cleared. Export the projects you want to keep as zip files.",
        "Record and publish only songs you wrote or have the rights to use. You are responsible for how you use the files you make."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/DemoTrackMaker/blob/main/LICENSE\" rel=\"noopener\">MIT License</a>. The library used by the app (lamejs, for MP3, based on <a href=\"https://lame.sourceforge.io/\" rel=\"noopener\">LAME</a>) is listed under Settings → About in the app.",
        "The backing patterns and sounds are made by the app; you may use the backing you make in your own songs and demos."
      ]
    },
    "ja": {
      "app": [
        "入力したコード、そこから作る伴奏、マイクで録音した音、読み込んだ音声ファイル、エフェクトやミックスは、すべてブラウザの中だけで処理します。これらとその名前が、運営者のサーバーやほかの誰かに送られることはありません。マイクは、トラックを録音待機にしたときに、ブラウザが許可を求めてから使います。プロジェクト・ミックスダウン（WAV・MP3）・トラック・MIDI の書き出しは、端末にファイルを保存するだけです。"
      ],
      "storage": [
        "<b>プロジェクト：</b>再読み込みしても続きができるよう、プロジェクト名・テンポ・コード・伴奏の設定と編集・エフェクト・各トラックの音声を保存します（IndexedDB）。",
        "<b>前回のミックスダウンの形式：</b>WAV か MP3 か、MP3 の音質（localStorage）。",
        "<b>アプリのファイル：</b>すぐに開けるよう、本サイトのページやファイルと、一度使った MP3 変換の部品を保存します（Cache Storage）。"
      ],
      "del": [
        "プロジェクトを消すには、アプリの「すべてクリア」を使ってください。すべて消すには、ブラウザの設定でこのサイト（ktkwmr.com）のデータ（サイトデータ・ストレージ）を削除してください。残しておきたいプロジェクトは、先に zip に書き出してください。"
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net\" rel=\"noopener\">jsDelivr</a>（Prospect One とそのパートナーが運営する CDN）：ミックスダウンで MP3 を選んだときだけ（部品がブラウザに保存されるまで）。送信される情報は IP アドレス、ブラウザの情報（ユーザーエージェント）、ライブラリのファイルの URL、読み込んだページ（参照元）、日時。音声は送りません。目的はミックスダウンを端末の中で MP3 に変換するライブラリ lamejs のダウンロード。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「キー：+2」「伴奏のパターン：8 ビートのロック」など）",
        "再生・一時停止・録音したことと、トラックと小節の数、テンポ、伴奏のオン・オフ、録音の長さ（「3 トラック・16 小節・120 BPM・12.5 秒録音」など）",
        "書き出した・読み込んだファイルの種類（プロジェクト・ミックスダウン・MIDI・トラック、WAV か MP3 と音質）、長さ、うまくいったかどうか"
      ],
      "notes": [
        "Demo Track Maker は、曲のデモ・練習用の伴奏・アレンジのアイデアを手早く形にするための道具です。録音スタジオや DAW（音楽制作ソフト）の代わりではありません。細かい編集やミックスは、トラックを WAV、伴奏を MIDI に書き出して DAW で行ってください。",
        "伴奏はパターンと合成した音で自動的に作るものです。曲に合うことや、本サイトの情報が正確・完全であることを保証するものではありません。",
        "録音のタイミングは端末やオーディオインターフェースによって変わります。アプリの設定の「録音のずれ補正」で合わせてください。",
        "プロジェクトはブラウザの中に保存しています。ブラウザのデータを消すと失われることがあります。残したいプロジェクトは zip に書き出してください。",
        "録音・公開するのは、自分で作った曲か、使う権利のある曲だけにしてください。作ったファイルの使い方は利用者の責任となります。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/DemoTrackMaker/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で公開しています。アプリが使用しているライブラリ（MP3 変換の lamejs。<a href=\"https://lame.sourceforge.io/\" rel=\"noopener\">LAME</a> がもと）は、アプリの「設定 → このアプリについて」に掲載しています。",
        "伴奏のパターンと音はアプリが作るもので、作った伴奏はご自身の曲やデモに使えます。"
      ]
    },
    "ads": false,
    "analytics": true
  },
  "guitarchordfinder": {
    "en": {
      "app": [
        "The tunings, chords, and shapes you choose are processed, and the sounds are made, only in your browser. They are never sent to our server or to anyone else."
      ],
      "storage": [
        "<b>Your settings:</b> the tuning, chord, slash-chord bass, playback mode, the selected tab, and the shape on the fretboard, so you can continue next time.",
        "<b>App files:</b> the pages and files of this site you have opened, so the app opens quickly."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “String 6: D” or “Root: G”);",
        "the tuning and chord you looked up or identified (such as “D A D G A D, Gsus4, 12 shapes”), and which shapes were played;"
      ],
      "notes": [
        "We try to make the app accurate, but we do not guarantee that the chord shapes, chord names, or sounds it shows are correct, complete, or the best way to play. Please check them on your instrument."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/GuitarChordFinder/blob/main/LICENSE\" rel=\"noopener\">MIT License</a>. Libraries used by the app are listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "選んだチューニング・コード・押さえ方の処理と音の再生は、ブラウザの中だけで行います。運営者のサーバーやほかの誰かに送られることはありません。"
      ],
      "storage": [
        "<b>設定：</b>次に開いたときに続きから使えるよう、チューニング、コード、分数コードのベース、再生のしかた、表示中のタブ、指板の押さえ方を保存します。",
        "<b>アプリのファイル：</b>すぐに開けるよう、開いた本サイトのページやファイルを保存します。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「6 弦：D」「ルート：G」など）",
        "探した・判定したチューニングとコード（「D A D G A D・Gsus4・12 通り」など）と、鳴らした押さえ方"
      ],
      "notes": [
        "アプリの内容はできるだけ正確になるよう努めていますが、表示する押さえ方・コード名・音が正確・完全であること、最適な弾き方であることを保証するものではありません。実際の楽器で確かめてください。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/GuitarChordFinder/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で公開しています。アプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": false,
    "analytics": true
  },
  "karaoketrainer": {
    "en": {
      "app": [
        "The audio or video file you choose is read (for a video, only its sound), separated into the vocals and the accompaniment by the AI model, analyzed (the melody line of the vocals), moved to another key when you ask, and played only in your browser. The file, the separated audio, the melody line, and the file name are never sent to our server or to anyone else.",
        "<b>Microphone:</b> the app uses the microphone only while you sing (“Sing”), measure your vocal range, or measure the delay, and only after your browser asks for your permission. Your voice is analyzed (its pitch) and recorded only in your browser; the recording and the results are never sent anywhere. Your last take of each song is kept on your device with the song (singing again replaces it; “Delete my voice” deletes it). “Save my voice only (WAV)” and “Save with the song (MP3)” only save a file on your device. A file saved with the song contains the song: use it only for your own practice, and do not post, share, or distribute it."
      ],
      "storage": [
        "<b>The AI model:</b> the model files (about 75 MB) downloaded the first time you load a song, so they are not downloaded again.",
        "<b>Songs you loaded:</b> the separated vocals and accompaniment, the melody line, the file name, and the length of the last songs you loaded (up to 8), so they open at once next time. Your original file is not copied.",
        "<b>The lyrics model:</b> only if you use “Recognize the lyrics”, the speech recognition model (Whisper, about 250 MB to 1.7 GB depending on the model you choose) and its library, so they are not downloaded again.",
        "<b>Lyrics:</b> only if you recognize or paste lyrics, the lyrics of the song with their timing and your fixes, kept with the song on this device. They are never sent or shared.",
        "<b>Your last take of each song:</b> kept with the song each time you stop singing, replacing the one before. “Delete the recording” (next to “Sing”) deletes it.",
        "<b>Your vocal range:</b> only if you measure it (the lowest and highest notes).",
        "<b>Settings:</b> the vocal and accompaniment levels, how strict the judging is, the delay correction, the microphone options, and whether to show the headphones notice. While a song is being separated, a short note of the progress is kept, so that if the page closes unexpectedly the app can tell you where it stopped.",
        "<b>App files:</b> the pages and files of this site and the ONNX Runtime library (and Transformers.js, if you used the lyrics recognition), so the app opens quickly."
      ],
      "del": [
        "To delete them, use ⚙ → “Delete saved songs”, ⚙ → “Delete the AI model”, and “Delete” in “My vocal range” in the app, or clear this site's data (site data, cookies, and storage for ktkwmr.com) in your browser settings."
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net\" rel=\"noopener\">jsDelivr</a> (a CDN run by Prospect One and its partners): when you load a new song, or use “Recognize the lyrics” for the first time (until the library is saved in your browser). Information sent: IP address, browser information (user agent), the URL of the library file, the page that requested it (referrer), date and time. Nothing about your song or your voice is sent. Purpose: downloading ONNX Runtime Web, the library that runs the AI model; Transformers.js (with its own ONNX Runtime Web), which runs the lyrics recognition, when you use it; and (when you save your singing with the song as MP3) lamejs, which makes the MP3."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Key: −2” or “Tempo: 90%”);",
        "how long music was played;",
        "the kind and length of the song file opened (such as “MP3, 4.2 minutes”), and how the separation went (how long it took, which processing was used, or the kind of error), and the same for the lyrics recognition (never the lyrics themselves);",
        "for each take you sing: how long your voice was heard, the key and tempo, and the judging strictness setting;",
        "whether a song was saved as MP3, and with which parts;"
      ],
      "notes": [
        "The separation is done by an AI model and is not perfect: some of the accompaniment can stay in the vocals and the other way round. The melody line and the judging of your pitch are made automatically and can be wrong, for example with backing vocals, harmonies, or spoken parts. They are a guide for practice, not a score or an evaluation of your singing. We do not guarantee the results or that the information on this site is correct or complete.",
        "Separation needs memory and processing. On some devices it can be slow or fail, and the device can get warm.",
        "Use song files you bought or recorded, for your own practice. Publishing or distributing separated audio of other people's songs may infringe copyright. You are responsible for how you use the files."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/KaraokeTrainer/blob/main/LICENSE\" rel=\"noopener\">MIT License</a>. The libraries used by the app are listed under Settings → About in the app.",
        "The AI model is Spleeter (2 stems) by Deezer, whose code and trained models are published under the MIT License, converted to ONNX by the sherpa-onnx project (Apache License 2.0). This site serves the model files itself. The licenses of the model and the libraries are listed under ⚙ → About in the app."
      ]
    },
    "ja": {
      "app": [
        "選んだ音声・動画ファイルの読み込み（動画は音声だけ）、AI モデルによるボーカルと伴奏への分離、解析（ボーカルのメロディの線）、キーの変更、再生は、ブラウザの中だけで行います。ファイル、分離した音声、メロディの線、ファイル名が、運営者のサーバーやほかの誰かに送られることはありません。",
        "<b>マイク：</b>マイクは、歌うとき（「歌う」）、音域を測るとき、遅延を測るときだけ、ブラウザが許可を求めたあとに使います。あなたの声の解析（音程）と録音はブラウザの中だけで行い、録音や結果をどこかに送ることはありません。各曲の直前の1回分の録音は、曲と一緒に端末に保存します（もう一度歌うと置き換わり、「自分の声を削除」で消せます）。「自分の声だけ保存（WAV）」と「曲と一緒に保存（MP3）」も、端末にファイルを保存するだけです。曲と一緒に保存したファイルには曲が入っているので、自分の練習用だけに使い、投稿・共有・配布はしないでください。"
      ],
      "storage": [
        "<b>AI モデル：</b>次から再びダウンロードしなくて済むよう、初めて曲を読み込んだときにダウンロードしたモデルのファイル（約 75 MB）を保存します。",
        "<b>読み込んだ曲：</b>次からすぐに開けるよう、最近読み込んだ曲（8 曲まで）の分離したボーカルと伴奏、メロディの線、ファイル名、長さを保存します。元のファイルはコピーしません。",
        "<b>歌詞のモデル：</b>「歌詞を認識」を使った場合だけ、次から再びダウンロードしなくて済むよう、音声認識のモデル（Whisper。選んだモデルにより約 250 MB〜1.7 GB）とそのライブラリを保存します。",
        "<b>歌詞：</b>歌詞を認識したり貼り付けたりした場合だけ、その曲の歌詞とタイミング、あなたの修正を、曲と一緒にこの端末に保存します。送信・共有はしません。",
        "<b>各曲の直前の録音：</b>歌い終わるたびに曲と一緒に保存し、前の録音と置き換えます。「歌う」の横の「録音を削除」で消せます。",
        "<b>マイ音域：</b>測った場合だけ（一番低い音と一番高い音）。",
        "<b>設定：</b>ボーカルと伴奏の音量、判定の厳しさ、遅延の補正、マイクの設定、ヘッドホンの案内を表示するかどうか。分離の途中は、予期せずページが閉じたときにどこで止まったかを伝えられるよう、進み具合を短く記録します。",
        "<b>アプリのファイル：</b>すぐに開けるよう、本サイトのページやファイルと ONNX Runtime のライブラリ（歌詞の認識を使った場合は Transformers.js も）を保存します。"
      ],
      "del": [
        "消したいときは、アプリの ⚙ →「保存した曲を削除」、⚙ →「AI モデルを削除」、「マイ音域」の「削除」を使うか、ブラウザの設定でこのサイト（ktkwmr.com）のデータ（サイトデータ・Cookie・ストレージ）を削除してください。"
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net\" rel=\"noopener\">jsDelivr</a>（Prospect One とそのパートナーが運営する CDN）：新しい曲を読み込むとき、「歌詞を認識」を初めて使うとき（ライブラリがブラウザに保存されるまで）。送信される情報は IP アドレス、ブラウザの情報（ユーザーエージェント）、ライブラリのファイルの URL、読み込んだページ（参照元）、日時。曲や声の情報は送りません。目的はAI モデルを動かすライブラリ ONNX Runtime Web、（歌詞の認識を使うときは）歌詞の認識を動かす Transformers.js（専用の ONNX Runtime Web を含む）、（歌を曲と一緒に MP3 で保存するときは）MP3 を作る lamejs のダウンロード。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「キー：−2」「テンポ：90%」など）",
        "再生した時間",
        "開いた曲のファイルの種類と長さ（「MP3・4.2 分」など）、分離の結果（かかった時間、使った処理、エラーの種類）、歌詞の認識の結果（同じく。歌詞そのものは送りません）",
        "歌うごとに、声が取れた時間、キーとテンポ、判定の厳しさの設定",
        "MP3 で保存したかと、入れたパート"
      ],
      "notes": [
        "分離は AI モデルが行うもので、完全ではありません。ボーカルに伴奏の一部が残ったり、その逆が起きたりします。メロディの線や音程の判定も自動で作るもので、コーラスやハモリ、セリフの部分などでは間違うことがあります。練習の目安であり、点数や歌の評価ではありません。結果や、本サイトの情報が正確・完全であることを保証するものではありません。",
        "分離にはメモリと処理が必要です。端末によっては時間がかかったり失敗したりし、端末が熱くなることがあります。",
        "購入した曲や自分で録音した曲のファイルを、自分の練習に使ってください。ほかの人の曲を分離した音声を公開・配布すると、著作権の侵害になることがあります。ファイルの使い方は利用者の責任となります。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/KaraokeTrainer/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で公開しています。アプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。",
        "AI モデルは Deezer の Spleeter（2 分割）です。コードと学習済みモデルは MIT ライセンスで公開されており、sherpa-onnx プロジェクト（Apache License 2.0）が ONNX 形式に変換したものを、本サイトから配信しています。モデルとライブラリのライセンスは、アプリの ⚙ →「このアプリについて」に掲載しています。"
      ]
    },
    "ads": false,
    "analytics": true
  },
  "looptrainer": {
    "en": {
      "app": [
        "Audio files you open are read, decoded, slowed down, and played only in your browser. They are never uploaded to our server or to anyone else, and the loops and settings you choose are not sent either."
      ],
      "storage": [
        "<b>Settings for each song:</b> the file name and size of each audio file you open (to recognize it next time), the loop points, saved loops and their names, speed, key, count-in tempo, and the last playback position, so you can continue next time. The audio itself is not saved.",
        "<b>Practice preferences:</b> the volume, the speed-up, count-in, and snapping settings, and whether the install hint has been shown or closed.",
        "<b>App files:</b> the pages and files of this site you have opened, and the SoundTouchJS library, so the app opens quickly."
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net\" rel=\"noopener\">jsDelivr</a> (the jsDelivr open-source CDN and the CDN providers it uses): when you open an audio file for the first time (later it is loaded from your browser's storage). Information sent: IP address, browser information (user agent), the requested file (the SoundTouchJS library), date and time. Nothing about your audio is sent. Purpose: delivering the library that changes the speed and key."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Speed: 80” or “Key: −2”);",
        "the kind of audio file opened (such as “MP3, 4.2 minutes”), whether it worked, whether the beats were found and the tempo;",
        "when the song is played and paused, with the speed, key, and whether a loop, count-in, or speed-up was on, how long it played, and the length and number of saved loops;"
      ],
      "notes": [
        "We try to make the app accurate, but we do not guarantee that its playback, sound quality, timing, or the information on this site are correct or complete. Slowing down or changing the key changes the sound a little, and timing can vary with your device, browser, and Bluetooth headphones or speakers.",
        "Use the app only with audio you have the right to use. You are responsible for the files you open."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/LoopTrainer/blob/main/LICENSE\" rel=\"noopener\">MIT License</a>. The audio processing uses <a href=\"https://github.com/cutterbl/SoundTouchJS\" rel=\"noopener\">SoundTouchJS</a> (LGPL-2.1), loaded unmodified from jsDelivr as a separate file. Its license is shown under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "開いた音源ファイルの読み込み・デコード・速度やキーの変更・再生は、ブラウザの中だけで行います。運営者のサーバーやほかの誰かにアップロードされることはなく、選んだループや設定も送信されません。"
      ],
      "storage": [
        "<b>曲ごとの設定：</b>次に開いたときに続きから使えるよう、開いた音源ファイルのファイル名とサイズ（同じ曲と分かるようにするため）、ループの範囲、保存したループとその名前、速度、キー、カウントインのテンポ、最後の再生位置を保存します。音源そのものは保存しません。",
        "<b>練習の設定：</b>音量、1周ごとに速くする設定、カウントインと吸着の設定、インストールの案内を表示したか・閉じたかを保存します。",
        "<b>アプリのファイル：</b>すぐに開けるよう、開いた本サイトのページやファイルと SoundTouchJS ライブラリを保存します。"
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net\" rel=\"noopener\">jsDelivr</a>（オープンソースの CDN「jsDelivr」と、jsDelivr が利用する CDN 事業者）：はじめて音源ファイルを開いたとき（2 回目以降はブラウザに保存したものを使います）。送信される情報は IP アドレス、ブラウザの情報（ユーザーエージェント）、読み込むファイル（SoundTouchJS ライブラリ）、日時。音源に関する情報は送られません。目的は速度とキーを変えるライブラリの配信。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「速さ：80」「キー：−2」など）",
        "開いた音源ファイルの種類（「MP3・4.2 分」など）、開けたかどうか、拍が見つかったかとテンポ",
        "再生・一時停止したことと、そのときの速さ・キー・ループ・カウントイン・だんだん速くの有無、再生した時間、保存した区間の長さと数"
      ],
      "notes": [
        "アプリの内容はできるだけ正確になるよう努めていますが、再生・音質・タイミング・本サイトの情報が正確・完全であることを保証するものではありません。速度やキーを変えると音は多少変わります。タイミングは端末・ブラウザ・Bluetooth のイヤホンやスピーカーによって変わることがあります。",
        "アプリは、利用する権利のある音源でお使いください。開いたファイルについては利用者の責任となります。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/LoopTrainer/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で公開しています。音声処理には <a href=\"https://github.com/cutterbl/SoundTouchJS\" rel=\"noopener\">SoundTouchJS</a>（LGPL-2.1）を使用しており、jsDelivr から改変せずに別ファイルとして読み込んでいます。そのライセンスはアプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": false,
    "analytics": true
  },
  "notechain": {
    "en": {
      "app": [
        "The board, your moves, scores, and sounds are all made and judged in your browser. They are never sent to our server or to anyone else."
      ],
      "storage": [
        "<b>Settings:</b> how note names are written (C D E, Do Re Mi, and others), colors, sound on or off, and the difficulty you chose.",
        "<b>Records:</b> the best score and the number of games for each key and difficulty, the last key you played, and whether you have finished the tutorial.",
        "<b>App files:</b> the pages of this site you have opened, so the app starts quickly and works offline."
      ],
      "del": [
        "“Reset all records” in Settings removes the records. To delete everything, clear this site's data (site data, cookies, and storage for ktkwmr.com) in your browser settings."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/NoteChain/blob/main/LICENSE\" rel=\"noopener\">MIT License</a> on <a href=\"https://github.com/ktkwmr/NoteChain\" rel=\"noopener\">GitHub</a>.",
        "The treble clef, note heads, sharps, and flats on the staff are drawn with outlines from the <a href=\"https://github.com/steinbergmedia/bravura\" rel=\"noopener\">Bravura</a> music font by Steinberg Media Technologies, licensed under the SIL Open Font License 1.1. The full license is under Menu → About in the app."
      ]
    },
    "ja": {
      "app": [
        "盤面・なぞった手・得点・音は、すべてブラウザの中で作り、判定します。運営者のサーバーやほかの誰にも送りません。"
      ],
      "storage": [
        "<b>設定:</b> 音名の表記（ドレミ、CDE など）、色分け、音のオン・オフ、選んだ難易度。",
        "<b>記録:</b> 調と難易度ごとのベストスコアと遊んだ回数、最後に遊んだ調、チュートリアルを終えたかどうか。",
        "<b>アプリのファイル:</b> 開いたことのある本サイトのページ（すばやく起動し、オフラインでも使えるようにするため）。"
      ],
      "del": [
        "記録は設定の「記録をすべて消す」で消せます。すべてを消すには、ブラウザの設定で本サイト（ktkwmr.com）のデータ（サイトデータ・Cookie・ストレージ）を消してください。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/NoteChain/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で <a href=\"https://github.com/ktkwmr/NoteChain\" rel=\"noopener\">GitHub</a> に公開しています。",
        "五線譜のト音記号・符頭・♯・♭は、Steinberg Media Technologies の楽譜フォント <a href=\"https://github.com/steinbergmedia/bravura\" rel=\"noopener\">Bravura</a>（SIL Open Font License 1.1）の字形で描いています。ライセンスの全文はアプリの「メニュー → このアプリについて」にあります。"
      ]
    },
    "ads": false,
    "analytics": false
  },
  "noteflash": {
    "en": {
      "app": [
        "The questions, your answers, scores, and sounds are all made and judged in your browser. They are never sent to our server or to anyone else."
      ],
      "storage": [
        "<b>Settings:</b> key labels, hints, colors, volume, and sound effects.",
        "<b>Records:</b> the best score and rank of each stage and how often you missed or were slow on each note (used for \"Practice weak notes\").",
        "<b>App files:</b> the pages of this site you have opened, so the app starts quickly and works offline."
      ],
      "del": [
        "“Reset all records” in Settings removes the records. To delete everything, clear this site's data (site data, cookies, and storage for ktkwmr.com) in your browser settings."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/NoteFlash/blob/main/LICENSE\" rel=\"noopener\">MIT License</a> on <a href=\"https://github.com/ktkwmr/NoteFlash\" rel=\"noopener\">GitHub</a>.",
        "The clefs, note heads, and accidentals are drawn with outlines from the <a href=\"https://github.com/steinbergmedia/bravura\" rel=\"noopener\">Bravura</a> music font by Steinberg Media Technologies, licensed under the SIL Open Font License 1.1. The full list is under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "問題・答え・得点・音は、すべてブラウザの中で作り、判定します。運営者のサーバーやほかの誰にも送りません。"
      ],
      "storage": [
        "<b>設定:</b> 鍵盤の表示、ヒント、色、音量、効果音。",
        "<b>記録:</b> ステージごとの最高得点・ランク、音ごとのまちがえ・遅れの回数（「苦手な音を練習」に使います）。",
        "<b>アプリのファイル:</b> 開いたことのある本サイトのページ（すばやく起動し、オフラインでも使えるようにするため）。"
      ],
      "del": [
        "記録は設定の「記録をすべてリセット」で消せます。すべてを消すには、ブラウザの設定で本サイト（ktkwmr.com）のデータ（サイトデータ・Cookie・ストレージ）を消してください。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/NoteFlash/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で <a href=\"https://github.com/ktkwmr/NoteFlash\" rel=\"noopener\">GitHub</a> に公開しています。",
        "音部記号・符頭・臨時記号は、Steinberg Media Technologies の楽譜フォント <a href=\"https://github.com/steinbergmedia/bravura\" rel=\"noopener\">Bravura</a>（SIL Open Font License 1.1）の字形で描いています。一覧はアプリの「設定 → このアプリについて」にあります。"
      ]
    },
    "ads": false,
    "analytics": false
  },
  "notenamer": {
    "en": {
      "app": [
        "The photos, images, and PDFs you open are read (optical music recognition and tempo marking recognition) only in your browser, with a reading engine that is downloaded from this site and runs on your device. The files, the notes read from them, and the sound are never sent to our server or to anyone else."
      ],
      "camera": [
        "When you take a photo in the app, your browser asks for permission to use the camera. The camera image is shown only on your screen, and the photo you take is read in the same way as a file you open. It is not saved and not sent anywhere. The camera is turned off when you take the photo or close the camera window."
      ],
      "storage": [
        "<b>Recent scores:</b> for up to the last 10 scores you opened, the notes that were read (as MusicXML text), the title, the file name, the tempo, and the transposition, so you can open them again. The photo, image, or PDF itself is not saved. “Clear history” removes them.",
        "<b>App files and the reading engine:</b> the pages of this site you have opened and the reading engine (about 130 MB), so the app starts quickly."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Note names: Do Re Mi” or “Transpose: +2”);",
        "how long music was played;",
        "the kind, number, and result of the files read (such as “PDF, 2 files, 3 pages, read in 40 seconds”, or the kind of error), the note name system used, and which were printed, saved, or shared (print, image, MusicXML) and how many pages;"
      ],
      "notes": [
        "The app reads sheet music automatically. We do not guarantee that the notes, rhythms, tempo, or anything else it reads, or the information on this site, are correct or complete. Check the result before you rely on it.",
        "Use only sheet music you are allowed to use. The app does not send it anywhere, but you are responsible for how you use the results (for example the saved MusicXML)."
      ],
      "credits": [
        "The app reads sheet music with <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>, an open-source optical music recognition program licensed under the GNU Affero General Public License v3 (AGPL-3.0). The app's source code is published under the same <a href=\"https://github.com/ktkwmr/NoteNamer/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> on <a href=\"https://github.com/ktkwmr/NoteNamer\" rel=\"noopener\">GitHub</a>.",
        "Other libraries used by the app are listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "開いた写真・画像・PDFの読み取り（楽譜認識とテンポ表記の認識）は、本サイトからダウンロードしてお使いの端末で動く読み取りエンジンによって、ブラウザの中だけで行います。ファイル、読み取った音符、再生する音が、運営者のサーバーやほかの誰かに送られることはありません。"
      ],
      "camera": [
        "アプリで写真を撮るとき、ブラウザがカメラの使用許可を求めます。カメラの映像はお使いの画面に表示するだけで、撮った写真は開いたファイルと同じように端末の中で読み取ります。写真を保存したり、どこかに送ったりすることはありません。撮影したとき、またはカメラの画面を閉じたときにカメラを止めます。"
      ],
      "storage": [
        "<b>最近開いた楽譜：</b>もう一度開けるよう、最近開いた楽譜を最大 10 曲まで、読み取った音符（MusicXML のテキスト）・タイトル・ファイル名・テンポ・移調の設定を保存します。写真・画像・PDF そのものは保存しません。「履歴を消去」で消せます。",
        "<b>アプリのファイルと読み取りエンジン：</b>すぐに起動できるよう、開いた本サイトのページと読み取りエンジン（約 130MB）を保存します。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「音名：ドレミ」「移調：+2」など）",
        "再生した時間",
        "読み取ったファイルの種類・数・結果（「PDF 2 個・3 ページを 40 秒で読み取り」、エラーの種類など）、音名の書き方、印刷・保存・共有した形（印刷・画像・MusicXML）とページ数"
      ],
      "notes": [
        "アプリは楽譜を自動で読み取ります。読み取った音符・リズム・テンポなどや、本サイトの情報が正確・完全であることを保証するものではありません。結果は確かめてからお使いください。",
        "楽譜は、使用が認められているものだけをお使いください。アプリが楽譜をどこかに送ることはありませんが、読み取り結果（保存した MusicXML など）の利用についてはご自身の責任となります。"
      ],
      "credits": [
        "楽譜の読み取りには、オープンソースの光学楽譜認識プログラム <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>（GNU Affero General Public License v3、AGPL-3.0）を使用しています。アプリのソースコードも同じ <a href=\"https://github.com/ktkwmr/NoteNamer/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> で <a href=\"https://github.com/ktkwmr/NoteNamer\" rel=\"noopener\">GitHub</a> に公開しています。",
        "そのほかにアプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": true,
    "analytics": true
  },
  "partpracticeplayer": {
    "en": {
      "app": [
        "The photos, images, and PDFs you open are read (optical music recognition and tempo marking recognition) only in your browser, with a reading engine that is downloaded from this site and runs on your device. The files, the notes read from them, and the sound are never sent to our server or to anyone else."
      ],
      "camera": [
        "When you take a photo in the app, your browser asks for permission to use the camera. The camera image is shown only on your screen, and the photo you take is read in the same way as a file you open. It is not saved and not sent anywhere. The camera is turned off when you take the photo or close the camera window."
      ],
      "storage": [
        "<b>Recent scores:</b> for up to the last 10 scores you opened, the notes that were read (as MusicXML text), the title, the file name, the tempo, the transposition, and the part settings (your part, part names, and mix), so you can open them again. The photo, image, or PDF itself is not saved. “Clear history” removes them.",
        "<b>App files and the reading engine:</b> the pages of this site you have opened and the reading engine (about 130 MB), so the app starts quickly."
      ],
      "events": [
        "the buttons and links tapped (by name, such as “Play” or “Save MIDI”);",
        "how long music was played;",
        "the kind, number, and result of the files read (such as “PDF, 2 files, 3 pages, read in 40 seconds, 5 parts, 4 of them sung”, or the kind of error), the kind of part chosen (sung part, accompaniment …; not its name), and which files were saved or shared (MusicXML, MIDI, MP3)."
      ],
      "notes": [
        "The app reads sheet music automatically. We do not guarantee that the notes, rhythms, tempo, or anything else it reads, or the information on this site, are correct or complete. Check the result before you rely on it.",
        "Use only sheet music you are allowed to use. The app does not send it anywhere, but you are responsible for how you use the results (for example the saved MusicXML)."
      ],
      "credits": [
        "The app reads sheet music with <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>, an open-source optical music recognition program licensed under the GNU Affero General Public License v3 (AGPL-3.0). The app's source code is published under the same <a href=\"https://github.com/ktkwmr/PartPracticePlayer/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> on <a href=\"https://github.com/ktkwmr/PartPracticePlayer\" rel=\"noopener\">GitHub</a>.",
        "Other libraries used by the app are listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "開いた写真・画像・PDFの読み取り（楽譜認識とテンポ表記の認識）は、本サイトからダウンロードしてお使いの端末で動く読み取りエンジンによって、ブラウザの中だけで行います。ファイル、読み取った音符、再生する音が、運営者のサーバーやほかの誰かに送られることはありません。"
      ],
      "camera": [
        "アプリで写真を撮るとき、ブラウザがカメラの使用許可を求めます。カメラの映像はお使いの画面に表示するだけで、撮った写真は開いたファイルと同じように端末の中で読み取ります。写真を保存したり、どこかに送ったりすることはありません。撮影したとき、またはカメラの画面を閉じたときにカメラを止めます。"
      ],
      "storage": [
        "<b>最近開いた楽譜：</b>もう一度開けるよう、最近開いた楽譜を最大 10 曲まで、読み取った音符（MusicXML のテキスト）・タイトル・ファイル名・テンポ・移調・パートの設定（自分のパート・パート名・ミキサー）を保存します。写真・画像・PDF そのものは保存しません。「履歴を消去」で消せます。",
        "<b>アプリのファイルと読み取りエンジン：</b>すぐに起動できるよう、開いた本サイトのページと読み取りエンジン（約 130MB）を保存します。"
      ],
      "events": [
        "押したボタンやリンク（「再生」「MIDI を保存」などの名前）",
        "再生した時間",
        "読み取ったファイルの種類・数・結果（「PDF 2 個・3 ページを 40 秒で読み取り・5 パート（うち歌 4）」、エラーの種類など）、選んだパートの種類（歌・伴奏など。名前は送りません）と、保存・共有したファイルの種類（MusicXML・MIDI・MP3）"
      ],
      "notes": [
        "アプリは楽譜を自動で読み取ります。読み取った音符・リズム・テンポなどや、本サイトの情報が正確・完全であることを保証するものではありません。結果は確かめてからお使いください。",
        "楽譜は、使用が認められているものだけをお使いください。アプリが楽譜をどこかに送ることはありませんが、読み取り結果（保存した MusicXML など）の利用についてはご自身の責任となります。"
      ],
      "credits": [
        "楽譜の読み取りには、オープンソースの光学楽譜認識プログラム <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>（GNU Affero General Public License v3、AGPL-3.0）を使用しています。アプリのソースコードも同じ <a href=\"https://github.com/ktkwmr/PartPracticePlayer/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> で <a href=\"https://github.com/ktkwmr/PartPracticePlayer\" rel=\"noopener\">GitHub</a> に公開しています。",
        "そのほかにアプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": true,
    "analytics": true
  },
  "setlistmetronome": {
    "en": {
      "app": [
        "The songs and settings you enter are processed, and the sounds are made, only in your browser. They are never sent to our server or to anyone else."
      ],
      "storage": [
        "<b>Your setlist:</b> the song title, tempo (BPM), time signature, rhythm, swing, sound, accents, and volume of each song, and which song is selected, so you can continue next time.",
        "<b>App files:</b> the pages and files of this site you have opened, so the app opens quickly."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “BPM: 120”);",
        "when the metronome is started and stopped, with the tempo, time signature, beat, and sound (such as “120 BPM, 4/4, eighth notes, click”), how long it played, and the number of songs in the setlist;"
      ],
      "notes": [
        "We try to make the app accurate, but we do not guarantee that its timing, sounds, or the information on this site are correct or complete. Timing can vary with your device, browser, and Bluetooth headphones or speakers."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/SetlistMetronome/blob/main/LICENSE\" rel=\"noopener\">MIT License</a>. Libraries used by the app are listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "入力した曲や設定の処理と音の再生は、ブラウザの中だけで行います。運営者のサーバーやほかの誰かに送られることはありません。"
      ],
      "storage": [
        "<b>セットリスト：</b>次に開いたときに続きから使えるよう、各曲の曲名・テンポ（BPM）・拍子・ビート・ハネ具合・音色・アクセント・音量と、選択中の曲を保存します。",
        "<b>アプリのファイル：</b>すぐに開けるよう、開いた本サイトのページやファイルを保存します。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「BPM：120」など）",
        "メトロノームを鳴らした・止めたことと、そのときのテンポ・拍子・ビート・音（「120 BPM・4/4・8 分音符・クリック」など）、鳴らした時間、セットリストの曲の数"
      ],
      "notes": [
        "アプリの内容はできるだけ正確になるよう努めていますが、リズムの正確さ・音・本サイトの情報が正確・完全であることを保証するものではありません。リズムのずれ方は、端末・ブラウザ・Bluetooth のイヤホンやスピーカーによって変わることがあります。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/SetlistMetronome/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で公開しています。アプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": false,
    "analytics": true
  },
  "sheetmusicfingerings": {
    "en": {
      "app": [
        "The photos, images, and PDFs you open are read (optical music recognition and tempo marking recognition) only in your browser, with a reading engine that is downloaded from this site and runs on your device. The files, the notes read from them, and the sound are never sent to our server or to anyone else."
      ],
      "camera": [
        "When you take a photo in the app, your browser asks for permission to use the camera. The camera image is shown only on your screen, and the photo you take is read in the same way as a file you open. It is not saved and not sent anywhere. The camera is turned off when you take the photo or close the camera window."
      ],
      "storage": [
        "<b>Recent scores:</b> for up to the last 10 scores you opened, the notes that were read (as MusicXML text), the title, the file name, the tempo, the transposition, and the instrument, part, and fingerings you chose, so you can open them again. The photo, image, or PDF itself is not saved. “Clear history” removes them.",
        "<b>Your choices:</b> the instrument and the way of writing note names you chose last, so the next score starts with them.",
        "<b>App files and the reading engine:</b> the pages of this site you have opened and the reading engine (about 130 MB), so the app starts quickly."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Instrument: alto saxophone” or “Transpose: +2”);",
        "how long music was played;",
        "the kind, number, and result of the files read (such as “PDF, 2 files, 3 pages, read in 40 seconds”, or the kind of error), the note name system used, and which were printed, saved, or shared (print, image, MusicXML) and how many pages;"
      ],
      "notes": [
        "The app reads sheet music automatically. We do not guarantee that the notes, rhythms, tempo, or anything else it reads, the fingerings, or the information on this site, are correct or complete. Check the result before you rely on it.",
        "Use only sheet music you are allowed to use. The app does not send it anywhere, but you are responsible for how you use the results (for example the saved MusicXML)."
      ],
      "credits": [
        "The app reads sheet music with <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>, an open-source optical music recognition program licensed under the GNU Affero General Public License v3 (AGPL-3.0). The app's source code is published under the same <a href=\"https://github.com/ktkwmr/SheetMusicFingerings/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> on <a href=\"https://github.com/ktkwmr/SheetMusicFingerings\" rel=\"noopener\">GitHub</a>.",
        "Other libraries used by the app are listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "開いた写真・画像・PDFの読み取り（楽譜認識とテンポ表記の認識）は、本サイトからダウンロードしてお使いの端末で動く読み取りエンジンによって、ブラウザの中だけで行います。ファイル、読み取った音符、再生する音が、運営者のサーバーやほかの誰かに送られることはありません。"
      ],
      "camera": [
        "アプリで写真を撮るとき、ブラウザがカメラの使用許可を求めます。カメラの映像はお使いの画面に表示するだけで、撮った写真は開いたファイルと同じように端末の中で読み取ります。写真を保存したり、どこかに送ったりすることはありません。撮影したとき、またはカメラの画面を閉じたときにカメラを止めます。"
      ],
      "storage": [
        "<b>最近開いた楽譜：</b>もう一度開けるよう、最近開いた楽譜を最大 10 曲まで、読み取った音符（MusicXML のテキスト）・タイトル・ファイル名・テンポ・移調・選んだ楽器やパート・運指を保存します。写真・画像・PDF そのものは保存しません。「履歴を消去」で消せます。",
        "<b>設定：</b>最後に選んだ楽器と音名の書き方を保存し、次の楽譜でも使います。",
        "<b>アプリのファイルと読み取りエンジン：</b>すぐに起動できるよう、開いた本サイトのページと読み取りエンジン（約 130MB）を保存します。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「楽器：アルトサックス」「移調：+2」など）",
        "再生した時間",
        "読み取ったファイルの種類・数・結果（「PDF 2 個・3 ページを 40 秒で読み取り」、エラーの種類など）、音名の書き方、印刷・保存・共有した形（印刷・画像・MusicXML）とページ数"
      ],
      "notes": [
        "アプリは楽譜を自動で読み取ります。読み取った音符・リズム・テンポなど、運指図、本サイトの情報が正確・完全であることを保証するものではありません。結果は確かめてからお使いください。",
        "楽譜は、使用が認められているものだけをお使いください。アプリが楽譜をどこかに送ることはありませんが、読み取り結果（保存した MusicXML など）の利用についてはご自身の責任となります。"
      ],
      "credits": [
        "楽譜の読み取りには、オープンソースの光学楽譜認識プログラム <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>（GNU Affero General Public License v3、AGPL-3.0）を使用しています。アプリのソースコードも同じ <a href=\"https://github.com/ktkwmr/SheetMusicFingerings/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> で <a href=\"https://github.com/ktkwmr/SheetMusicFingerings\" rel=\"noopener\">GitHub</a> に公開しています。",
        "そのほかにアプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": true,
    "analytics": true
  },
  "sheetmusicharmonizer": {
    "en": {
      "app": [
        "The photos, images, and PDFs you open are read (optical music recognition and tempo marking recognition) only in your browser, with a reading engine that is downloaded from this site and runs on your device. The melody, the chords, and the harmony are worked out in your browser too. The files, the notes read from them, the harmony, and the sound are never sent to our server or to anyone else."
      ],
      "camera": [
        "When you take a photo in the app, your browser asks for permission to use the camera. The camera image is shown only on your screen, and the photo you take is read in the same way as a file you open. It is not saved and not sent anywhere. The camera is turned off when you take the photo or close the camera window."
      ],
      "storage": [
        "<b>Recent scores:</b> for up to the last 10 scores you opened, the notes that were read (as MusicXML text), the title, the file name, the tempo, the transposition, and the settings (the melody, the harmony parts, the chords you changed, the notes you moved, and the mix), so you can open them again. The photo, image, or PDF itself is not saved. “Clear history” removes them.",
        "<b>App files and the reading engine:</b> the pages of this site you have opened and the reading engine (about 130 MB), so the app starts quickly."
      ],
      "events": [
        "the buttons and links tapped (by name, such as “Play” or “Save MIDI”);",
        "how long music was played;",
        "the kind, number, and result of the files read (such as “PDF, 2 files, 3 pages, read in 40 seconds, 3 parts”, or the kind of error), how the melody and the chords were found (such as “the part with lyrics”, “from the accompaniment”), which harmony parts are chosen (such as “3rd above”), whether a chord was changed (not which one), and which files were saved or shared (MusicXML, MIDI, MP3, PDF, PNG)."
      ],
      "notes": [
        "The app reads sheet music automatically. We do not guarantee that the notes, rhythms, tempo, or anything else it reads, or the information on this site, are correct or complete. Check the result before you rely on it.",
        "Use only sheet music you are allowed to use. The app does not send it anywhere, but you are responsible for how you use the results (for example the saved MusicXML)."
      ],
      "credits": [
        "The app reads sheet music with <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>, an open-source optical music recognition program licensed under the GNU Affero General Public License v3 (AGPL-3.0). The app's source code is published under the same <a href=\"https://github.com/ktkwmr/SheetMusicHarmonizer/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> on <a href=\"https://github.com/ktkwmr/SheetMusicHarmonizer\" rel=\"noopener\">GitHub</a>.",
        "Other libraries used by the app are listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "開いた写真・画像・PDFの読み取り（楽譜認識とテンポ表記の認識）は、本サイトからダウンロードしてお使いの端末で動く読み取りエンジンによって、ブラウザの中だけで行います。メロディ・コード・ハモリもブラウザの中で作ります。ファイル、読み取った音符、ハモリ、再生する音が、運営者のサーバーやほかの誰かに送られることはありません。"
      ],
      "camera": [
        "アプリで写真を撮るとき、ブラウザがカメラの使用許可を求めます。カメラの映像はお使いの画面に表示するだけで、撮った写真は開いたファイルと同じように端末の中で読み取ります。写真を保存したり、どこかに送ったりすることはありません。撮影したとき、またはカメラの画面を閉じたときにカメラを止めます。"
      ],
      "storage": [
        "<b>最近開いた楽譜：</b>もう一度開けるよう、最近開いた楽譜を最大 10 曲まで、読み取った音符（MusicXML のテキスト）・タイトル・ファイル名・テンポ・移調・設定（メロディ・ハモリのパート・変えたコード・動かした音・ミキサー）を保存します。写真・画像・PDF そのものは保存しません。「履歴を消去」で消せます。",
        "<b>アプリのファイルと読み取りエンジン：</b>すぐに起動できるよう、開いた本サイトのページと読み取りエンジン（約 130MB）を保存します。"
      ],
      "events": [
        "押したボタンやリンク（「再生」「MIDI を保存」などの名前）",
        "再生した時間",
        "読み取ったファイルの種類・数・結果（「PDF 2 個・3 ページを 40 秒で読み取り・3 パート」、エラーの種類など）、メロディとコードの見つけ方（「歌詞のある段」「伴奏から」など）、選んだハモリの種類（「3度上」など）、コードを変えたかどうか（どのコードかは送りません）、保存・共有したファイルの種類（MusicXML・MIDI・MP3・PDF・PNG）"
      ],
      "notes": [
        "アプリは楽譜を自動で読み取ります。読み取った音符・リズム・テンポなどや、本サイトの情報が正確・完全であることを保証するものではありません。結果は確かめてからお使いください。",
        "楽譜は、使用が認められているものだけをお使いください。アプリが楽譜をどこかに送ることはありませんが、読み取り結果（保存した MusicXML など）の利用についてはご自身の責任となります。"
      ],
      "credits": [
        "楽譜の読み取りには、オープンソースの光学楽譜認識プログラム <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>（GNU Affero General Public License v3、AGPL-3.0）を使用しています。アプリのソースコードも同じ <a href=\"https://github.com/ktkwmr/SheetMusicHarmonizer/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> で <a href=\"https://github.com/ktkwmr/SheetMusicHarmonizer\" rel=\"noopener\">GitHub</a> に公開しています。",
        "そのほかにアプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": false,
    "analytics": true
  },
  "sheetmusicplayer": {
    "en": {
      "app": [
        "The photos, images, and PDFs you open are read (optical music recognition and tempo marking recognition) only in your browser, with a reading engine that is downloaded from this site and runs on your device. The files, the notes read from them, and the sound are never sent to our server or to anyone else."
      ],
      "camera": [
        "When you take a photo in the app, your browser asks for permission to use the camera. The camera image is shown only on your screen, and the photo you take is read in the same way as a file you open. It is not saved and not sent anywhere. The camera is turned off when you take the photo or close the camera window."
      ],
      "storage": [
        "<b>Recent scores:</b> for up to the last 10 scores you opened, the notes that were read (as MusicXML text), the title, the file name, the tempo, and the transposition, so you can open them again. The photo, image, or PDF itself is not saved. “Clear history” removes them.",
        "<b>App files and the reading engine:</b> the pages of this site you have opened and the reading engine (about 130 MB), so the app starts quickly."
      ],
      "events": [
        "the buttons and links tapped (by name, such as “Play” or “Save MIDI”);",
        "how long music was played;",
        "the kind, number, and result of the files read (such as “PDF, 2 files, 3 pages, read in 40 seconds”, or the kind of error), and which files were saved or shared (MusicXML, MIDI, MP3)."
      ],
      "notes": [
        "The app reads sheet music automatically. We do not guarantee that the notes, rhythms, tempo, or anything else it reads, or the information on this site, are correct or complete. Check the result before you rely on it.",
        "Use only sheet music you are allowed to use. The app does not send it anywhere, but you are responsible for how you use the results (for example the saved MusicXML)."
      ],
      "credits": [
        "The app reads sheet music with <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>, an open-source optical music recognition program licensed under the GNU Affero General Public License v3 (AGPL-3.0). The app's source code is published under the same <a href=\"https://github.com/ktkwmr/SheetMusicPlayer/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> on <a href=\"https://github.com/ktkwmr/SheetMusicPlayer\" rel=\"noopener\">GitHub</a>.",
        "Other libraries used by the app are listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "開いた写真・画像・PDFの読み取り（楽譜認識とテンポ表記の認識）は、本サイトからダウンロードしてお使いの端末で動く読み取りエンジンによって、ブラウザの中だけで行います。ファイル、読み取った音符、再生する音が、運営者のサーバーやほかの誰かに送られることはありません。"
      ],
      "camera": [
        "アプリで写真を撮るとき、ブラウザがカメラの使用許可を求めます。カメラの映像はお使いの画面に表示するだけで、撮った写真は開いたファイルと同じように端末の中で読み取ります。写真を保存したり、どこかに送ったりすることはありません。撮影したとき、またはカメラの画面を閉じたときにカメラを止めます。"
      ],
      "storage": [
        "<b>最近開いた楽譜：</b>もう一度開けるよう、最近開いた楽譜を最大 10 曲まで、読み取った音符（MusicXML のテキスト）・タイトル・ファイル名・テンポ・移調の設定を保存します。写真・画像・PDF そのものは保存しません。「履歴を消去」で消せます。",
        "<b>アプリのファイルと読み取りエンジン：</b>すぐに起動できるよう、開いた本サイトのページと読み取りエンジン（約 130MB）を保存します。"
      ],
      "events": [
        "押したボタンやリンク（「再生」「MIDI を保存」などの名前）",
        "再生した時間",
        "読み取ったファイルの種類・数・結果（「PDF 2 個・3 ページを 40 秒で読み取り」、エラーの種類など）と、保存・共有したファイルの種類（MusicXML・MIDI・MP3）"
      ],
      "notes": [
        "アプリは楽譜を自動で読み取ります。読み取った音符・リズム・テンポなどや、本サイトの情報が正確・完全であることを保証するものではありません。結果は確かめてからお使いください。",
        "楽譜は、使用が認められているものだけをお使いください。アプリが楽譜をどこかに送ることはありませんが、読み取り結果（保存した MusicXML など）の利用についてはご自身の責任となります。"
      ],
      "credits": [
        "楽譜の読み取りには、オープンソースの光学楽譜認識プログラム <a href=\"https://github.com/liebharc/homr\" rel=\"noopener\">homr</a>（GNU Affero General Public License v3、AGPL-3.0）を使用しています。アプリのソースコードも同じ <a href=\"https://github.com/ktkwmr/SheetMusicPlayer/blob/main/LICENSE\" rel=\"noopener\">AGPL-3.0</a> で <a href=\"https://github.com/ktkwmr/SheetMusicPlayer\" rel=\"noopener\">GitHub</a> に公開しています。",
        "そのほかにアプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": true,
    "analytics": true
  },
  "vocalharmonymaker": {
    "en": {
      "app": [
        "The audio file you choose is read, separated into the vocals and the accompaniment by the AI model, analyzed (tempo, chords, and the vocal melody, to make a harmony part), moved to another key when you ask, and played only in your browser. The file, the separated parts, the results of the analysis, and their names are never sent to our server or to anyone else. Saving a part or a mix as an MP3 file only saves it on your device. The app does not use the microphone."
      ],
      "storage": [
        "<b>The AI model:</b> the model files (about 75 MB) downloaded the first time you separate a song, so it is not downloaded again.",
        "<b>Mixer settings:</b> the level and mute of each part, and the master volume.",
        "<b>App files:</b> the pages and files of this site and the ONNX Runtime library, so the app opens quickly."
      ],
      "del": [
        "Your songs, the separated parts, the chords, and the harmony are not saved in the browser; they are gone when you close or reload the page. To delete the data above, use “Reset mixer” and ⚙ → “Delete the AI model” in the app, or clear this site's data (site data, cookies, and storage for ktkwmr.com) in your browser settings."
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net\" rel=\"noopener\">jsDelivr</a> (a CDN run by Prospect One and its partners): when you separate a song (until the library is saved in your browser). Information sent: IP address, browser information (user agent), the URL of the library file, the page that requested it (referrer), date and time. Purpose: downloading ONNX Runtime Web, the library that runs the AI model, and (when you save a file) lamejs, which makes the MP3."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Harmony: 3rd above” or “Key: +2”);",
        "how long music was played;",
        "the kind and length of the song file opened (such as “MP3, 4.2 minutes”), and how the separation went (how long it took, which processing was used, or the kind of error);",
        "each time the harmony is made: the part chosen (such as 3rd above), the key change, whether the chords were edited, whether the key is minor, the tempo, and the number of notes (not the notes or chords themselves);",
        "which parts were saved as MP3;"
      ],
      "notes": [
        "The separation is done by an AI model and is not perfect: some of the accompaniment can remain in the vocals (and so in the harmony voice), and some of the voice can be lost. The tempo, chords, and harmony are also estimated automatically and can be wrong. We do not guarantee the quality of the separated parts or that the information on this site is correct or complete.",
        "Separation needs a lot of memory and processing. On some devices it can be slow or fail, and the device can get warm.",
        "Separate only recordings you made or have the rights to use. Publishing or distributing separated parts or harmonized versions of other people's songs may infringe copyright. You are responsible for how you use the files."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/VocalHarmonyMaker/blob/main/LICENSE\" rel=\"noopener\">MIT License</a>. The libraries used by the app are listed under Settings → About in the app.",
        "The AI model is Spleeter (2 stems) by Deezer, whose code and trained models are released under the MIT License, converted to ONNX by the sherpa-onnx project (Apache License 2.0). This site serves the model files itself, with their licenses listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "選んだ音声ファイルの読み込み、AI モデルによるボーカルと伴奏への分離、解析（ハモリを作るためのテンポ・コード・ボーカルの旋律の推定）、キーの変更、再生は、ブラウザの中だけで行います。ファイル、分離したパート、解析の結果、ファイル名が、運営者のサーバーやほかの誰かに送られることはありません。パートやミックスを MP3 ファイルで保存しても、端末に保存するだけです。マイクは使いません。"
      ],
      "storage": [
        "<b>AI モデル：</b>次から再びダウンロードしなくて済むよう、初めて分離したときにダウンロードしたモデルのファイル（約 75 MB）を保存します。",
        "<b>ミキサーの設定：</b>各パートの音量とミュート、全体の音量。",
        "<b>アプリのファイル：</b>すぐに開けるよう、本サイトのページやファイルと ONNX Runtime のライブラリを保存します。"
      ],
      "del": [
        "曲・分離したパート・コード・ハモリはブラウザに保存しません。ページを閉じたり再読み込みしたりすると消えます。上のデータを消したいときは、アプリの「ミキサーを元に戻す」と ⚙ →「AI モデルを削除」を使うか、ブラウザの設定でこのサイト（ktkwmr.com）のデータ（サイトデータ・Cookie・ストレージ）を削除してください。"
      ],
      "send": [
        "<a href=\"https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net\" rel=\"noopener\">jsDelivr</a>（Prospect One とそのパートナーが運営する CDN）：曲を分離するとき（ライブラリがブラウザに保存されるまで）。送信される情報は IP アドレス、ブラウザの情報（ユーザーエージェント）、ライブラリのファイルの URL、読み込んだページ（参照元）、日時。目的はAI モデルを動かすライブラリ ONNX Runtime Web と、（ファイルを保存するときは）MP3 を作る lamejs のダウンロード。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「ハモリ：3 度上」「キー：+2」など）",
        "再生した時間",
        "開いた曲のファイルの種類と長さ（「MP3・4.2 分」など）、分離の結果（かかった時間、使った処理、エラーの種類）",
        "ハモリを作るごとに、選んだパート（3 度上など）、キーの変更、コードを編集したか、短調か、テンポ、音の数（音やコードそのものは送りません）",
        "MP3 で保存したパート"
      ],
      "notes": [
        "分離は AI モデルが行うもので、完全ではありません。ボーカルに伴奏が残ったり（ハモリの声にも出ます）、声の一部が欠けたりすることがあります。テンポ・コード・ハモリも自動の推定で、間違うことがあります。分離したパートの品質や、本サイトの情報が正確・完全であることを保証するものではありません。",
        "分離には多くのメモリと処理が必要です。端末によっては時間がかかったり失敗したりし、端末が熱くなることがあります。",
        "分離するのは、自分で録音した音源か、使う権利のある音源だけにしてください。ほかの人の曲を分離したパートやハモリを付けたものを公開・配布すると、著作権の侵害になることがあります。ファイルの使い方は利用者の責任となります。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/VocalHarmonyMaker/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で公開しています。アプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。",
        "AI モデルは Deezer の Spleeter（2 パート）です。コードと学習済みモデルは MIT ライセンスで公開されており、sherpa-onnx プロジェクト（Apache License 2.0）が ONNX 形式に変換したものを、本サイトから配信しています。ライセンスはアプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": false,
    "analytics": true
  },
  "vocalladder": {
    "en": {
      "app": [
        "The practice sets and settings you enter are processed, and the piano sound is made, only in your browser. They are never sent to our server or to anyone else. The app does not use the microphone and does not record your voice.",
        "<b>Export and import:</b> Export saves all your practice sets and saved patterns as one file on your device (or passes it to your device's share menu, which you choose where to send). Import reads a file you choose on your device. Neither sends the file to us. If you send an exported file to someone, it contains every set, with the set names and exercise names you typed, so do not put personal information you do not want to share in them."
      ],
      "storage": [
        "<b>Your practice sets:</b> the name of each set, and the name, notes, start and end keys, step, tempo, and piano settings of each exercise, which set and exercise are selected, your saved patterns (name and notes), the sound, and the volume, so you can continue next time.",
        "<b>App files:</b> the pages and files of this site you have opened, so the app opens quickly."
      ],
      "del": [
        "To delete this data, use ⚙ → “Delete all saved data” in the app, or clear this site's data (site data, cookies, and storage for ktkwmr.com) in your browser settings."
      ],
      "events": [
        "the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Start key: C4” or “Tempo: 100”);",
        "when an exercise is played and stopped, with the kind of pattern (a built-in one, one of yours, or typed), the number of keys, the tempo, and how long it played;",
        "the number of sets and patterns exported or imported, and whether it worked;"
      ],
      "notes": [
        "We try to make the app accurate, but we do not guarantee that its notes, timing, sounds, or the information on this site are correct or complete. Timing can vary with your device, browser, and Bluetooth headphones or speakers.",
        "The app plays accompaniment only and does not teach or judge your singing. Warm up within a comfortable range, and stop if your voice hurts or feels tired. For vocal problems, ask a voice teacher or a doctor."
      ],
      "credits": [
        "The app's source code is published under the <a href=\"https://github.com/ktkwmr/VocalLadder/blob/main/LICENSE\" rel=\"noopener\">MIT License</a>. Libraries used by the app are listed under Settings → About in the app."
      ]
    },
    "ja": {
      "app": [
        "入力した練習セットや設定の処理とピアノの音の再生は、ブラウザの中だけで行います。運営者のサーバーやほかの誰かに送られることはありません。マイクは使わず、声を録音することもありません。",
        "<b>エクスポートとインポート：</b>エクスポートはすべての練習セットとマイパターンを1つのファイルとして端末に保存します（または端末の共有メニューに渡し、送り先はご自身で選びます）。インポートは端末で選んだファイルを読み込みます。どちらも運営者にファイルが送られることはありません。エクスポートしたファイルをほかの人に送ると、すべてのセットと、入力したセットの名前・練習の名前が相手に渡るので、共有したくない個人情報は書かないでください。"
      ],
      "storage": [
        "<b>練習セット：</b>次に開いたときに続きから使えるよう、各セットの名前と、各練習の名前・音・開始と終了のキー・上げ下げの幅・テンポ・ピアノの設定、選択中のセットと練習、保存したマイパターン（名前と音）、音色、音量を保存します。",
        "<b>アプリのファイル：</b>すぐに開けるよう、開いた本サイトのページやファイルを保存します。"
      ],
      "del": [
        "消したいときは、アプリの ⚙ →「保存した情報をすべて削除」を使うか、ブラウザの設定でこのサイト（ktkwmr.com）のデータ（サイトデータ・Cookie・ストレージ）を削除してください。"
      ],
      "events": [
        "押したボタンやリンク、変えた設定（名前と、設定はその値。「開始のキー：C4」「テンポ：100」など）",
        "練習を再生した・止めたことと、パターンの種類（組み込み・マイパターン・入力したもの）、キーの数、テンポ、再生した時間",
        "エクスポート・インポートしたセットとパターンの数と、うまくいったかどうか"
      ],
      "notes": [
        "アプリの内容はできるだけ正確になるよう努めていますが、音の高さ・リズム・音色・本サイトの情報が正確・完全であることを保証するものではありません。リズムのずれ方は、端末・ブラウザ・Bluetooth のイヤホンやスピーカーによって変わることがあります。",
        "このアプリは伴奏を弾くだけで、歌い方の指導や評価はしません。無理のない音域で練習し、のどに痛みや疲れを感じたら中止してください。声の不調は、ボイストレーナーや医師にご相談ください。"
      ],
      "credits": [
        "アプリのソースコードは <a href=\"https://github.com/ktkwmr/VocalLadder/blob/main/LICENSE\" rel=\"noopener\">MIT ライセンス</a>で公開しています。アプリが使用しているライブラリは、アプリの「設定 → このアプリについて」に掲載しています。"
      ]
    },
    "ads": false,
    "analytics": true
  }
};
