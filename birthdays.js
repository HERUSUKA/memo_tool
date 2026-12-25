/*!
 * 視点メモツール — ５０人クラフト お誕生日バナー
 *
 * データ元: ５０人クラフト Wiki「誕生日別参加キッズ一覧」
 *   https://fifty-people-craft.fandom.com/ja/wiki/誕生日別参加キッズ一覧
 *   (CC BY-SA 3.0)
 * このファイルの BIRTHDAYS / META は build_data.py が Wiki から自動生成したものです。
 * データを更新するときは build_data.py を実行し直してください。
 *
 * 公開 API: window.MemoBirthday
 *   MemoBirthday.meta                     … データの出典・取得日・件数
 *   MemoBirthday.data                     … { "MM-DD": [[名前, MCID], ...] }
 *   MemoBirthday.config.feb29Fallback     … うるう年以外は 2/28 に 2/29 生まれを祝う (既定 true)
 *   MemoBirthday.getBirthdays(date)       … その日の誕生日 { key, people, fallback }
 *   MemoBirthday.render(element, date)    … バナーを描画 (テスト用に日付を指定できる)
 *   MemoBirthday.injectStyle()            … バナー用 CSS を <head> に挿入
 */
(function () {
    'use strict';

    var BIRTHDAYS = {
        "01-02": [["陰キャ転生","INKYATENSEI"]],
        "01-03": [["髙江田ハサミ","takaedahasami"]],
        "01-05": [["リーフ","RIFU_1234"]],
        "01-06": [["うるんる","urn1o"]],
        "01-10": [["でで","Dede_3"], ["ひまじん","H1maz1n1"]],
        "01-11": [["アリエヌ","ARIENU_"]],
        "01-12": [["さんふらわ","Sanfurawa_251"], ["ずんぐりピンク","zunguri_pink"]],
        "01-13": [["がのーさ","gano3EX"]],
        "01-16": [["ジュウジロ","juziro_"]],
        "01-17": [["えむえす","ms94"], ["化身","KESHIN_"]],
        "01-21": [["あんじゃぱ","anJAPA"], ["ちゃぼー","Cha_Boo"], ["ゆーどん","yuddon7"]],
        "01-30": [["テルル","teruru_52"]],
        "02-13": [["ドギギ","KINTAMENvdDOGIGI"]],
        "02-23": [["あさひ","ken_asahi2325"], ["じょぐじょぐ","jog_jog"]],
        "02-25": [["DD","Mira_DDkonb"]],
        "02-26": [["ウマヅラハギ","umadurahagi"]],
        "02-27": [["らむね","Ramune227"], ["ペニー","penny515"]],
        "02-29": [["すずき","suzuki2929"]],
        "03-03": [["いけこ","ikeko_99"], ["しんご","GOD_Shingo"]],
        "03-08": [["毒状態","DOCJOTAIXXX"]],
        "03-11": [["カイジ","kaiji_0"]],
        "03-15": [["この","kono_a"], ["のるのる","norunoru315"]],
        "03-20": [["ドルボス","dollboss"]],
        "03-21": [["アッシー","asshi_aho"]],
        "03-25": [["ゆっきー","yukki_ny"]],
        "04-01": [["たこわさ893","TACOWASA_893"]],
        "04-02": [["じん","Zinn0402"], ["ぬい","Nui1234"]],
        "04-17": [["ただの社会人","syakaijin_4869"], ["ヘルスカ","Helska_"]],
        "04-27": [["ゴリラビット","GOD_gorillabbit"]],
        "04-28": [["さきちゃん","SAKIchan07"]],
        "05-05": [["寝虎レオ","netora_reo"]],
        "05-08": [["おつん","otsun_"]],
        "05-13": [["ぴんたろう","Pintaro115"]],
        "05-23": [["ハトよけのとげとげ","Hatoyoke_Tgtg"]],
        "05-26": [["どるぴん","dolupin526"], ["らーば","larvaFlog"]],
        "05-29": [["やにゃ～","Yanyaa"]],
        "05-30": [["めたぼ","_METABO_50"]],
        "06-11": [["うみにゃ","uminya_"]],
        "06-18": [["パンツマン","Pan2_man"]],
        "06-20": [["こうたん","GOD_koutan"]],
        "07-01": [["ほんへ","2honhei"]],
        "07-07": [["たなべ","tanabe0321"]],
        "07-10": [["おぱいち","0paiti"]],
        "07-11": [["ずきん","zukin0104"]],
        "07-12": [["いかお","ikao5"]],
        "07-14": [["ふくりか","Fukuringa1246"]],
        "07-22": [["いるず","i1lz"]],
        "07-23": [["おびちゃん","obi_0723"]],
        "07-24": [["とんがり","ton_gari"]],
        "07-29": [["やち","Yaci56"]],
        "07-30": [["のじゃじゃ","rnojaja"], ["フェイクボックス","fakevox24"]],
        "08-03": [["かわもん","Kawamon_083"]],
        "08-12": [["いっくん","IKKUN_014"]],
        "08-15": [["りょうへい","ryouhei0815"]],
        "08-17": [["かっちゃん","kattyan24sai"]],
        "08-18": [["たくみ","takumi23"]],
        "08-19": [["げじげじ","GEZIGEZIkun64"]],
        "08-22": [["らいむ","Lime_hera"]],
        "08-26": [["ねろ","nero8890"]],
        "09-08": [["ヨッシー","k_908i"]],
        "09-11": [["かえる","Caeru_3391"]],
        "09-12": [["ながつき","Nagatuki"]],
        "09-15": [["パク・ウンウ","GOD_UNNU"]],
        "09-21": [["でぽん","Deponn"]],
        "09-29": [["なっしー","Nassy_74"]],
        "09-30": [["かいと","Kaito0930"]],
        "10-09": [["いもむし","imo64"], ["はいはと","hahihato"]],
        "10-12": [["じゃむぱん","Jampan_2018"]],
        "10-17": [["ひで","hide__kun"]],
        "10-19": [["わど","wad0_"]],
        "10-21": [["こうせい","kousei3EX"]],
        "10-24": [["ペニガキ","Pine_gaki"]],
        "11-01": [["ぽてち","potechi3710"]],
        "11-03": [["紅茶","koucha748"], ["菩薩","bosatsu_numnum"]],
        "11-08": [["ヴェノム","Dr_VENOM_"]],
        "11-11": [["いとう","dorodoro_itou"], ["姫路城","Ja_HimejiJO_msn"]],
        "11-13": [["しらそる","SiRaSoRu"]],
        "11-18": [["えびふらい","Ebifly18"], ["できおこ","Dekioko"]],
        "12-05": [["のどぼとけ","NODOBOTOk"]],
        "12-06": [["リケモ","RIKE_MO"]],
        "12-12": [["あるごん","GOD_algon"]],
        "12-13": [["かきかま","kakikama"], ["とねや","Toneya77"]],
        "12-19": [["ゆずゆき","Yuzuyuki1"], ["マイク","Mike3EX"]],
        "12-24": [["たこわさ066","TACOWASA_066"]],
        "12-25": [["とーます","Tomas_kun"], ["腐肉","huniku931"]],
        "12-27": [["しゃけ","Shake_1227"]],
        "12-29": [["二重顎","nizyuuago_san"]],
        "12-30": [["フンコロガシ","FUNKOROGASI"]]
    };
    var META = {
        source: "https://fifty-people-craft.fandom.com/ja/wiki/誕生日別参加キッズ一覧",
        retrieved: "2026-12-25",
        revisions: {"誕生日別参加キッズ一覧":45373,"名前順参加キッズ一覧":45427,"ID順参加キッズ一覧":45877},
        people: 108,
        dates: 88
    };

    var STYLE_ID = 'memo-birthday-style';
    var DISMISS_KEY = 'memoBirthday.dismissed';   // "YYYY-MM-DD" を保存

    var config = {
        feb29Fallback: true   // うるう年以外の 2/28 に 2/29 生まれを表示する
    };

    // ---------------------------------------------------------------- utils
    function pad2(n) { return (n < 10 ? '0' : '') + n; }

    function keyOfDate(date) {
        return pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
    }

    function isLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
        });
    }

    // 「怪獣さんさん」「ゆいなちゃんさん」を避けるため、すでに敬称で終わる名前には足さない
    var HONORIFIC_RE = /(さん|ちゃん|くん|君|様|さま|氏|先輩|先生)$/;

    function withHonorific(name) {
        return HONORIFIC_RE.test(name) ? name : name + 'さん';
    }

    /**
     * その日の誕生日。
     * @param {Date} date
     * @returns {{key:string, people:Array<{name:string, mcid:string}>, fallback:boolean}}
     *          key は実際に使った MM-DD (2/29 フォールバック時は "02-29")
     */
    function getBirthdays(date) {
        var key = keyOfDate(date);
        var raw = BIRTHDAYS[key] || [];
        var fallback = false;
        if (!raw.length && config.feb29Fallback && key === '02-28' && !isLeapYear(date.getFullYear())) {
            var feb29 = BIRTHDAYS['02-29'] || [];
            if (feb29.length) {
                raw = feb29;
                fallback = true;
            }
        }
        return {
            key: fallback ? '02-29' : key,
            people: raw.map(function (p) { return { name: p[0], mcid: p[1] || '' }; }),
            fallback: fallback
        };
    }


    // ------------------------------------------------------------------ CSS
    // バナーは header の真ん中（タイトルと ⌨️/🌙 ボタンの間）に収まる小さなピル。
    // .bday-slot が余った横幅を全部引き受けるので、ヘッダーの高さも他の要素の位置も動かない。
    var CSS = [
        '.bday-slot{flex:1 1 0; min-width:0; height:40px; margin:0 12px; display:flex; align-items:center; justify-content:center; overflow:hidden}',
        '.header > .title-row, .header > .header-controls{flex:0 0 auto}',
        '.bday-banner{position:relative; display:flex; align-items:center; gap:8px; max-width:100%; height:36px; padding:0 34px 0 13px; border-radius:999px; border:1px solid var(--bday-border); background:var(--bday-bg); color:var(--bday-text); box-shadow:0 2px 10px var(--bday-shadow); overflow:hidden; font-size:20px; line-height:1; animation:bday-glow 3.4s ease-in-out infinite; --bday-bg:linear-gradient(100deg,#fff1f6 0%,#ffeaf6 40%,#fff4e3 100%); --bday-border:#ffcfe0; --bday-text:#7d2b4f; --bday-accent:#d92f70; --bday-shadow:rgba(236,72,153,0.18); --bday-shine:rgba(255,255,255,0.9); --bday-muted:#b0658a}',
        '.bday-banner.no-close{padding-right:14px}',
        '[data-theme="dark"] .bday-banner{--bday-bg:linear-gradient(100deg,#2f1b26 0%,#301d2e 40%,#2d2318 100%); --bday-border:#5f3548; --bday-text:#ffe0ec; --bday-accent:#ff8ab4; --bday-shadow:rgba(0,0,0,0.45); --bday-shine:rgba(255,255,255,0.07); --bday-muted:#d79ab6}',
        '.bday-banner::after{content:""; position:absolute; inset:0; background:linear-gradient(105deg,transparent 20%,var(--bday-shine) 42%,transparent 64%); transform:translateX(-130%); animation:bday-shine 7.5s ease-in-out infinite; pointer-events:none}',
        '.bday-emoji{flex:0 0 auto; font-size:18px; line-height:1; display:inline-block; animation:bday-bounce 2.2s ease-in-out infinite; will-change:transform}',
        '.bday-emoji-right{animation-duration:2.7s; animation-delay:.4s}',
        '.bday-text{flex:0 1 auto; min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; font-weight:600; letter-spacing:0.01em}',
        '.bday-names{font-weight:800; color:var(--bday-accent)}',
        '.bday-sub{font-weight:700; color:var(--bday-accent); margin-left:7px}',
        '.bday-note{font-size:0.68em; font-weight:500; color:var(--bday-muted); margin-left:8px}',
        '.bday-tag{font-size:0.62em; font-weight:600; padding:2px 7px; border-radius:999px; border:1px dashed var(--bday-border); color:var(--bday-muted); margin-left:8px}',
        '.bday-close{position:absolute; top:50%; right:6px; transform:translateY(-50%); width:22px; height:22px; padding:0; border-radius:50%; border:1px solid var(--bday-border); background:transparent; color:var(--bday-muted); font-size:13px; line-height:1; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; box-shadow:none; transition:background .15s ease,color .15s ease,transform .15s ease}',
        '.bday-close:hover{background:var(--bday-accent); color:#fff; border-color:var(--bday-accent); transform:translateY(-50%) scale(1.08); box-shadow:none}',
        '.bday-close:active{transform:translateY(-50%)}',
        '@keyframes bday-bounce{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-3px) rotate(3deg)}}',
        '@keyframes bday-glow{0%,100%{box-shadow:0 2px 10px var(--bday-shadow)}50%{box-shadow:0 4px 16px var(--bday-shadow)}}',
        '@keyframes bday-shine{0%{transform:translateX(-130%)}55%,100%{transform:translateX(130%)}}',
        '@media (prefers-reduced-motion:reduce){.bday-banner,.bday-emoji,.bday-banner::after{animation:none}.bday-banner::after{display:none}}'
    ].join('\n');

    function injectStyle() {
        if (document.getElementById(STYLE_ID)) return;
        var style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS;
        (document.head || document.documentElement).appendChild(style);
    }

    // 文字が長い日（8/26 は5人）はフォントを少しずつ下げて、省略記号(…)が出るのを避ける
    function fit(container) {
        if (!container || !container.querySelector) return;
        var banner = container.querySelector('.bday-banner');
        if (!banner) return;
        var text = banner.querySelector('.bday-text');
        if (!text) return;
        var sizes = [21, 20, 19, 18, 17, 16, 15, 14];
        banner.style.fontSize = '';
        for (var i = 0; i < sizes.length; i++) {
            banner.style.fontSize = sizes[i] + 'px';
            if (text.scrollWidth <= text.clientWidth + 1) break;
        }
    }

    function fitAll() {
        var slots = document.querySelectorAll('.bday-slot');
        for (var i = 0; i < slots.length; i++) fit(slots[i]);
    }

    // --------------------------------------------------------------- render
    /**
     * バナーを描画する。誕生日がいない日は空にする。
     * @param {HTMLElement} container  .bday-slot を持つ要素（index.html では #birthdayBanner）
     * @param {Date} [date]        省略時は今日
     * @param {{previewTag?:string, dismissible?:boolean}} [options]
     */
    function render(container, date, options) {
        if (!container) return null;
        injectStyle();
        options = options || {};
        var info = getBirthdays(date || new Date());
        if (!info.people.length) {
            container.innerHTML = '';
            return info;
        }
        // 4人以上いる日は「… 他2名」に省略（省略した名前は title に入る）
        var allNames = info.people.map(function (p) { return withHonorific(p.name); });
        var shown = allNames.slice(0, 3);
        var rest = allNames.length - shown.length;
        var names = escapeHtml(shown.join('・') + (rest > 0 ? ' 他' + rest + '名' : ''));
        var full = '今日は ' + allNames.join('・') + ' の誕生日！お誕生日おめでとう！' +
            (info.fallback ? '（うるう年以外は2月28日にお祝いしています）' : '');
        var html = '<div class="bday-banner' + (options.dismissible ? '' : ' no-close') + '" role="status" aria-live="polite" title="' + escapeHtml(full) + '">' +
            '<span class="bday-emoji bday-emoji-left" aria-hidden="true">🎂</span>' +
            '<span class="bday-text">今日は <span class="bday-names">' + names + '</span> の誕生日！' +
                '<span class="bday-sub">お誕生日おめでとう！</span>' +
                (info.fallback ? '<span class="bday-note">※うるう年以外は2/28</span>' : '') +
                (options.previewTag ? '<span class="bday-tag">' + escapeHtml(options.previewTag) + '</span>' : '') +
            '</span>' +
            '<span class="bday-emoji bday-emoji-right" aria-hidden="true">🎉</span>' +
            (options.dismissible ? '<button type="button" class="bday-close" aria-label="今日は閉じる" title="閉じる">×</button>' : '') +
            '</div>';
        container.innerHTML = html;
        fit(container);
        return info;
    }

    // ------------------------------------------------------ dismiss / init
    function readDismissed() {
        try { return window.localStorage.getItem(DISMISS_KEY) || ''; } catch (e) { return ''; }
    }

    function writeDismissed(value) {
        try { window.localStorage.setItem(DISMISS_KEY, value); } catch (e) {}
    }

    /**
     * URL の ?bday=YYYY-MM-DD / ?bday=MM-DD で日付を差し替える (動作確認用)。
     * 例: index.html?bday=04-17 / index.html?bday=2024-02-29
     */
    function parseOverride() {
        var m = /[?&]bday=([^&#]+)/.exec(window.location.search || '');
        if (!m) return null;
        var v = decodeURIComponent(m[1]);
        var y, mo, d;
        var full = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(v);
        var md = /^(\d{1,2})-(\d{1,2})$/.exec(v);
        if (full) {
            y = parseInt(full[1], 10); mo = parseInt(full[2], 10); d = parseInt(full[3], 10);
        } else if (md) {
            mo = parseInt(md[1], 10); d = parseInt(md[2], 10);
            y = (mo === 2 && d === 29) ? 2024 : new Date().getFullYear();
        } else {
            return null;
        }
        var date = new Date(y, mo - 1, d);
        if (date.getMonth() !== mo - 1 || date.getDate() !== d) return null;
        return { date: date, label: y + '-' + pad2(mo) + '-' + pad2(d) };
    }

    function fullKey(date) {
        return pad2(date.getFullYear()) + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
    }

    /**
     * #birthdayBanner があれば今日のバナーを描画する。
     * @returns {object|null} getBirthdays() の結果 (誕生日なし / 閉じた場合は null)
     */
    function init() {
        var el = document.getElementById('birthdayBanner');
        if (!el) return null;
        injectStyle();
        var override = parseOverride();
        var date = override ? override.date : new Date();
        var dayKey = fullKey(date);
        if (!override && readDismissed() === dayKey) return null;
        var info = render(el, date, {
            dismissible: !override,
            previewTag: override ? '日付テスト ' + override.label : ''
        });
        if (!info || !info.people.length) return null;
        if (!override) {
            var btn = el.querySelector('.bday-close');
            if (btn) {
                btn.addEventListener('click', function () {
                    writeDismissed(dayKey);
                    el.innerHTML = '';
                });
            }
        }
        return info;
    }

    window.MemoBirthday = {
        meta: META,
        data: BIRTHDAYS,
        config: config,
        getBirthdays: getBirthdays,
        render: render,
        fit: fit,
        fitAll: fitAll,
        injectStyle: injectStyle,
        init: init,
        keyOfDate: keyOfDate,
        isLeapYear: isLeapYear
    };

    if (window.addEventListener) {
        window.addEventListener('resize', fitAll);
    }
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(fitAll);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

