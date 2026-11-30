/* Сайт «Контент-система для экспертов» (akmedia.cc/system — 60 000 ₽, akmedia.cc/system2 — 85 000 ₽), 30.11.2026.
   Обычная страница с прокруткой: на компе блоки как слайды презы, на телефоне своя вёрстка.
   Тильда держит только оболочку: <div id="ak-root" data-plan="60|85"></div> + загрузчик этого файла.
   Файлы лежат на нашем сервере (https://78-17-198-155.sslip.io/ak/), копия на GitHub Pages.
   Править здесь, выкладывать: python3 site/system/deploy.py */
(function () {
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var BASE = SRC ? SRC.replace(/system\.js.*$/, '') : 'https://78-17-198-155.sslip.io/ak/';
  var M = BASE + 'm/';
  var TG_NICK = '@mikhailbulgakov';
  var TG = 'https://t.me/mikhailbulgakov';
  var rootEl = document.getElementById('ak-root');
  var plan = (rootEl && rootEl.getAttribute('data-plan')) || (/system2/.test(location.pathname) || /[?&]plan=85/.test(location.search) ? '85' : '60');
  var P = plan === '85'
    ? {price: '85 000 ₽', usd: '($1 000) ', sale: '3 000 ₽', total: '90 000 ₽'}
    : {price: '60 000 ₽', usd: '', sale: '2 000 ₽', total: '60 000 ₽'};

  // ---------- трекинг персональных ссылок (?r=s60-01): открытие, слайд/секция, play, время → наш сервер /akt/ ----------
  // Всё в try: если сервер не ответил, сайт работает как обычно (sendBeacon не ждёт ответа).
  var TR = (function () {
    var E = 'https://78-17-198-155.sslip.io/akt/e';
    var m = /[?&]r=([\w\-]{1,30})/.exec(location.search), r = m ? m[1] : '';
    var rid = function () { return Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4); };
    var did = ''; try { did = localStorage.getItem('ak_did') || ''; if (!did) { did = rid(); localStorage.setItem('ak_did', did); } } catch (e) { did = 'x' + rid(); }
    var sid = rid(), dev = 'd', maxN = 0, act = 0, lastT = Date.now(), vis = !document.hidden, played = {}, sentT = 0;
    function secs() { var n = Date.now(); if (vis) act += n - lastT; lastT = n; return Math.round(act / 1000); }
    function send(ev, o) {
      try {
        var d = {r: r, plan: plan, ev: ev, sid: sid, did: did, dev: dev, t: secs()};
        for (var k in o) d[k] = o[k];
        sentT = d.t;
        var b = JSON.stringify(d);
        if (navigator.sendBeacon && navigator.sendBeacon(E, b)) return;
        if (window.fetch) fetch(E, {method: 'POST', body: b, keepalive: true, mode: 'no-cors'}).catch(function () {});
      } catch (e) {}
    }
    try {
      document.addEventListener('visibilitychange', function () {
        secs(); vis = !document.hidden;
        if (!vis) send('leave', {});
      });
      setInterval(function () { if (vis && secs() - sentT >= 30) send('hb', {}); }, 15000);
    } catch (e) {}
    return {
      open: function (d, n, of) {
        dev = d; maxN = n;
        // устройство: экран (по нему видно модель iPhone), часовой пояс, язык
        var x = {n: n, of: of};
        try { x.sw = screen.width; x.sh = screen.height; x.dpr = window.devicePixelRatio || 1; x.tz = Intl.DateTimeFormat().resolvedOptions().timeZone; x.lang = navigator.language; } catch (e) {}
        send('open', x);
        // Android Chrome отдаёт модель телефона только так (асинхронно)
        try {
          if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues)
            navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']).then(function (h) {
              if (h && (h.model || h.platformVersion)) send('info', {model: h.model || '', pv: h.platformVersion || ''});
            }).catch(function () {});
        } catch (e) {}
      },
      at: function (n, of) { if (n > maxN) { maxN = n; send('slide', {n: n, of: of}); } },
      videos: function (root) {
        try {
          root.addEventListener('play', function (e) {
            var v = e.target; if (!v || v.tagName !== 'VIDEO' || v.classList.contains('auto')) return;
            var mm = /([\w\-]+)\.mp4/.exec(v.currentSrc || v.getAttribute('src') || v.getAttribute('data-src') || ''), name = mm ? mm[1] : '?';
            if (!played[name]) { played[name] = 1; send('play', {v: name}); }
          }, true);
        } catch (e) {}
      }
    };
  })();

  var css = `
#ak-root{--bg:#0B0A14;--ink:#F4F2FB;--mute:#8E8AA3;--soft:#B9B5CC;--acc:#A99BFF;--card:rgba(255,255,255,.05);--line:rgba(255,255,255,.12);
  background:var(--bg);color:var(--ink);font-family:Inter,-apple-system,BlinkMacSystemFont,Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden;-webkit-text-size-adjust:100%}
#ak-root *{box-sizing:border-box;margin:0;padding:0}
#ak-root a{text-decoration:none;color:inherit}
#ak-root .s{min-height:100vh;display:flex;align-items:center;padding:96px 32px;background:radial-gradient(ellipse at 78% 18%,#3E2FA3 0%,#0B0A14 58%)}
#ak-root .s.g2{background:radial-gradient(ellipse at 22% 85%,#3A2C9A 0%,#0B0A14 55%)}
#ak-root .s.g3{background:radial-gradient(ellipse at 55% 50%,#33278A 0%,#0B0A14 62%)}
#ak-root .w{width:100%;max-width:1240px;margin:0 auto;display:flex;flex-direction:column;gap:40px}
#ak-root h1{font-size:88px;font-weight:800;line-height:1.05;letter-spacing:-.04em}
#ak-root h2{font-size:62px;font-weight:800;line-height:1.08;letter-spacing:-.035em}
#ak-root h3{font-size:30px;font-weight:700;line-height:1.2;letter-spacing:-.01em}
#ak-root .dim{color:var(--mute)}
#ak-root .ac{color:#B5A6FF}
#ak-root .ac2{color:#FFC98F}
#ak-root .lead{font-size:26px;line-height:1.4;color:var(--soft)}
#ak-root .note{font-size:24px;font-weight:600;line-height:1.35}
#ak-root .small{font-size:16px;color:var(--mute);line-height:1.45}
#ak-root .pill{align-self:flex-start;font-size:15px;font-weight:600;padding:6px 16px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.06)}
#ak-root .card{background:var(--card);border:1px solid var(--line);border-radius:28px;padding:34px;display:flex;flex-direction:column;gap:10px}
#ak-root .hot{background:linear-gradient(140deg,#4A3AB8 0%,#241D63 100%);border-color:rgba(169,155,255,.45)}
#ak-root .eb{font-size:17px;font-weight:600;color:var(--acc)}
#ak-root .hot .eb{color:#DCD6FF}
#ak-root .tx{font-size:22px;line-height:1.4;color:var(--soft)}
#ak-root .hot .tx{color:#E6E1FF}
#ak-root .num{font-size:40px;font-weight:800;color:var(--acc)}
#ak-root .g{display:grid;gap:22px}
#ak-root .c2{grid-template-columns:repeat(2,minmax(0,1fr))}
#ak-root .c4{grid-template-columns:repeat(4,minmax(0,1fr))}
#ak-root .flow{display:flex;flex-direction:column;gap:12px;max-width:1000px}
#ak-root .fr{display:grid;grid-template-columns:300px 1fr;align-items:center;gap:16px;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:20px 30px}
#ak-root .fr .k{font-size:25px;font-weight:700}
#ak-root .fr .k span{color:var(--acc)}
#ak-root .fr .v{font-size:22px;color:var(--soft)}
#ak-root .fr.hot .k span{color:#fff}
#ak-root .fr.hot .v{color:#E6E1FF}
#ak-root .types{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:30px}
#ak-root .type{display:flex;flex-direction:column;gap:14px}
#ak-root .lbl{border-radius:16px;padding:12px 18px;font-weight:700;font-size:17px;color:var(--acc);background:var(--card);border:1px solid var(--line)}
#ak-root .lbl.hot{color:#DCD6FF}
#ak-root .vids{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#ak-root .vid{display:flex;flex-direction:column;gap:6px}
#ak-root .vid video{width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:18px;border:1px solid rgba(255,255,255,.16);background:#000;display:block}
#ak-root video:fullscreen,#ak-root video:-webkit-full-screen{object-fit:contain!important;border-radius:0!important;border:0!important}
#ak-root .vt{display:none}
#ak-root .cap{font-size:16px;font-weight:700}
#ak-root .sub{font-size:14px;color:var(--mute)}
#ak-root .day{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1.15fr);gap:52px;align-items:center}
#ak-root .phone{width:310px;aspect-ratio:380/826;border-radius:44px;border:8px solid #26233A;background:#000;overflow:hidden;box-shadow:0 30px 120px rgba(90,72,220,.35)}
#ak-root .phone video,#ak-root .phone img{width:100%;height:100%;object-fit:cover;display:block}
#ak-root .collage{width:100%;border-radius:20px;display:block}
#ak-root .bn{font-size:60px;font-weight:800;letter-spacing:-.03em;line-height:1;white-space:nowrap}
#ak-root .bl{font-size:20px;color:var(--soft)}
#ak-root .hot .bl{color:#E6E1FF}
#ak-root .dashw{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:center}
#ak-root .dash{background:linear-gradient(160deg,rgba(90,72,200,.35) 0%,rgba(255,255,255,.04) 100%);border:1px solid rgba(255,255,255,.16);border-radius:32px;padding:30px;display:flex;flex-direction:column;gap:14px}
#ak-root .tile{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:14px 20px;display:flex;flex-direction:column;gap:4px}
#ak-root .tile.hot{background:linear-gradient(140deg,#5A48D0 0%,#2E2580 100%)}
#ak-root .tl{font-size:14px;color:var(--mute)}
#ak-root .tile.hot .tl{color:#DCD6FF}
#ak-root .tv{font-size:34px;font-weight:800}
#ak-root .bar{display:grid;grid-template-columns:minmax(0,1.4fr) 1fr auto;gap:12px;align-items:center;font-size:14px;color:var(--soft)}
#ak-root .bar b{color:var(--ink)}
#ak-root .track{height:8px;border-radius:6px;background:rgba(255,255,255,.1)}
#ak-root .fill{height:8px;border-radius:6px;background:linear-gradient(90deg,#6F8CFF 0%,#A99BFF 100%)}
#ak-root ul.ticks{font-size:25px;line-height:1.35;color:var(--soft);padding-left:28px;display:flex;flex-direction:column;gap:14px}
#ak-root .hot ul.ticks{color:#F1EEFF}
#ak-root .tl2{background:var(--card);border:1px solid var(--line);border-radius:28px;padding:48px;display:flex;flex-direction:column;gap:40px}
#ak-root .ln{display:grid;grid-template-columns:280px 1fr;align-items:center;gap:16px}
#ak-root .lb{font-size:23px;font-weight:700}
#ak-root .dots{display:flex;justify-content:space-between}
#ak-root .dot{width:18px;height:18px;border-radius:50%;background:#6E6A84;display:block}
#ak-root .sys{height:18px;border-radius:12px;background:linear-gradient(90deg,#6F8CFF 0%,#A99BFF 100%)}
#ak-root .offer{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:24px}
#ak-root .price{font-size:84px;font-weight:800;letter-spacing:-.04em;line-height:1;white-space:nowrap}
#ak-root .li{display:flex;align-items:center;gap:20px;padding:16px 26px;border-top:1px solid rgba(255,255,255,.1)}
#ak-root .li:first-child{border-top:none}
#ak-root .li .n{font-size:16px;font-weight:700;color:var(--acc);width:30px;flex:none}
#ak-root .li .t{font-size:26px;font-weight:700}
#ak-root .li.on{background:linear-gradient(90deg,rgba(90,72,208,.55) 0%,rgba(90,72,208,0) 100%)}
#ak-root .chain{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:14px;align-items:center}
#ak-root .chain .card{align-items:center;text-align:center;padding:40px 12px}
#ak-root .cn{font-size:58px;font-weight:800;letter-spacing:-.03em;line-height:1;white-space:nowrap}
#ak-root .cl{font-size:18px;color:var(--soft)}
#ak-root .hot .cl{color:#E6E1FF}
#ak-root .arr{color:var(--acc);font-size:32px;font-weight:700}
#ak-root .btn{align-self:flex-start;display:inline-flex;align-items:center;justify-content:center;gap:10px;background:linear-gradient(140deg,#6A57E8 0%,#3B2FA6 100%);color:#fff;font-weight:700;font-size:22px;padding:20px 38px;border-radius:999px;box-shadow:0 18px 50px rgba(90,72,220,.45)}
#ak-root .nick{font-size:34px;font-weight:800;color:var(--acc)}
#ak-root .sticky{display:none}
#ak-root .mb{display:none}
#ak-root .swipe{display:none;font-size:13px;color:var(--mute)}
#ak-root .rise{opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s ease}
#ak-root .rise.in{opacity:1;transform:none}

/* ---------- телефон ---------- */
@media (max-width:760px){
 #ak-root .s{min-height:0;padding:56px 20px;display:block}
 #ak-root .w{gap:22px}
 #ak-root h1{font-size:40px;letter-spacing:-.035em}
 #ak-root h2{font-size:32px;letter-spacing:-.03em}
 #ak-root h3{font-size:20px}
 #ak-root .lead{font-size:18px}
 #ak-root .note{font-size:18px}
 #ak-root .small{font-size:13px}
 #ak-root .pill{font-size:13px;padding:5px 13px}
 #ak-root .card{border-radius:22px;padding:20px}
 #ak-root .eb{font-size:14px}
 #ak-root .tx{font-size:16px}
 #ak-root .num{font-size:24px}
 #ak-root .g{gap:10px}
 #ak-root .c2{grid-template-columns:1fr}
 #ak-root .c4{grid-template-columns:1fr 1fr}
 #ak-root .steps .card{padding:14px 16px;gap:4px}
 #ak-root .steps h3{font-size:16px;line-height:1.25}
 #ak-root .fr{grid-template-columns:1fr;gap:2px;padding:14px 18px;border-radius:16px}
 #ak-root .fr .k{font-size:18px}
 #ak-root .fr .v{font-size:15px}
 /* ролики — лента с прокруткой вбок */
 #ak-root .types{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:4px 20px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
 #ak-root .types::-webkit-scrollbar{display:none}
 #ak-root .types::before,#ak-root .types::after{content:'';flex:0 0 8px}
 #ak-root .types{padding-left:0!important;padding-right:0!important}
 #ak-root .type{display:contents}
 #ak-root .type > .lbl{display:none}
 #ak-root .vids{display:contents}
 #ak-root .vid{flex:0 0 62vw;max-width:260px;scroll-snap-align:start;position:relative}
 #ak-root .vid video{border-radius:20px}
 #ak-root .vt{display:block;position:absolute;left:10px;top:10px;font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;background:rgba(11,10,20,.72);color:#DCD6FF;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);pointer-events:none}
 #ak-root .cap{font-size:15px}
 #ak-root .swipe{display:block}
 #ak-root .day{grid-template-columns:1fr;gap:22px;justify-items:center}
 #ak-root .day > div:first-child{justify-self:stretch}
 #ak-root .phone{width:min(76vw,300px);border-radius:38px;border-width:7px}
 #ak-root .collage{border-radius:16px}
 #ak-root .bn{font-size:34px}
 #ak-root .bl{font-size:14px}
 #ak-root .case .card{padding:18px 16px}
 #ak-root .dashw{grid-template-columns:1fr;gap:22px}
 #ak-root .dash{padding:16px;border-radius:24px;gap:10px}
 #ak-root .tv{font-size:24px}
 #ak-root .bar{grid-template-columns:minmax(0,1.6fr) .8fr auto;font-size:12px}
 #ak-root ul.ticks{font-size:17px;gap:8px;padding-left:22px}
 #ak-root .tl2{padding:22px;gap:22px;border-radius:22px}
 #ak-root .ln{grid-template-columns:1fr;gap:10px}
 #ak-root .lb{font-size:16px}
 #ak-root .dot{width:14px;height:14px}
 #ak-root .sys{height:14px}
 #ak-root .offer{grid-template-columns:1fr;gap:10px}
 #ak-root .price{font-size:48px}
 #ak-root .li{padding:13px 18px;gap:14px}
 #ak-root .li .n{font-size:13px;width:22px}
 #ak-root .li .t{font-size:17px}
 #ak-root .chain{grid-template-columns:1fr;gap:6px}
 #ak-root .chain .card{flex-direction:row;justify-content:space-between;text-align:left;padding:16px 20px}
 #ak-root .cn{font-size:30px}
 #ak-root .cl{font-size:14px;text-align:right}
 #ak-root .arr{transform:rotate(90deg);justify-self:center;font-size:18px;line-height:1}
 #ak-root .btn{width:100%;font-size:18px;padding:18px 20px}
 #ak-root .nick{font-size:26px}
 #ak-root .final{padding-bottom:110px}
 #ak-root .dk{display:none!important}
 #ak-root .mb{display:block}
 #ak-root .s.hero{min-height:82svh;display:flex;align-items:flex-end;padding:40px 20px 96px;background:radial-gradient(ellipse at 70% 10%,#4A38C2 0%,#0B0A14 62%)}
 #ak-root .hero h1{font-size:46px;line-height:1.02}
 #ak-root .hstats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
 #ak-root .hstats div{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:12px 10px;display:flex;flex-direction:column;gap:2px}
 #ak-root .hstats b{font-size:20px;font-weight:800;letter-spacing:-.02em;white-space:nowrap}
 #ak-root .hstats span{font-size:11px;color:#B9B5CC}
 #ak-root .note{display:none}
 #ak-root .final .lead{display:none}
 #ak-root .fr .v{display:none}
 #ak-root .fr{padding:14px 18px}
 #ak-root .s{padding:44px 20px}
 #ak-root .sticky{display:flex;position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;justify-content:center;align-items:center;gap:8px;padding:16px;border-radius:999px;background:linear-gradient(140deg,#6A57E8 0%,#3B2FA6 100%);color:#fff;font-weight:700;font-size:16px;box-shadow:0 12px 40px rgba(0,0,0,.5);transform:translateY(160%);transition:transform .35s ease}
 #ak-root .sticky.show{transform:none}
}
`;

  function vid(name, cap, sub, type) {
    return '<div class="vid"><video data-src="' + M + name + '.mp4" poster="' + M + name + '.jpg" controls playsinline preload="none"></video>' +
      '<span class="vt">' + type + '</span><p class="cap">' + cap + '</p><p class="sub">' + sub + '</p></div>';
  }

  var html = `
<section class="s mb hero"><div class="w rise">
 <p class="pill">AK|MEDIA · для экспертов</p>
 <h1>Клиенты из Reels. <span class="dim">Без вашего времени</span></h1>
 <p class="lead">Ролики, воронка и мини-продукт под ключ. Вы только согласовываете</p>
 <div class="hstats">
  <div><b>225 000</b><span>просмотров</span></div>
  <div><b>3 194</b><span>кодовых слов</span></div>
  <div><b>5 дней</b><span>кейс Алины</span></div>
 </div>
</div></section>

<section class="s dk"><div class="w rise">
 <p class="pill">Наше решение</p>
 <h1>Система контента, которая <span class="dim">без вашего времени</span> <span class="ac">приносит деньги</span></h1>
 <p class="lead">Считаем не просмотры, а <b class="ac2">окупаемость</b></p>
</div></section>

<section class="s dk"><div class="w rise">
 <p class="pill">AK|MEDIA · система для экспертов</p>
 <h1>Откуда сегодня эксперту брать <span class="ac">новых клиентов?</span></h1>
 <div class="g c2">
  <div class="card"><p class="eb">Путь 1</p><h3>Платный трафик</h3><p class="tx">Дорого, окупаемость под вопросом (если говорить про СНГ)</p></div>
  <div class="card"><p class="eb">Путь 2</p><h3>Контент</h3><p class="tx">Бесплатные охваты, люди приходят сами</p></div>
 </div>
 <p class="note">→ Контент сейчас главный рычаг роста</p>
</div></section>

<section class="s g2 dk"><div class="w rise">
 <h2>Но контент съедает <span class="ac">время</span>, <span class="dim">которого у вас нет</span></h2>
 <div class="g c4 steps">
  <div class="card"><p class="num">01</p><h3>Анализ конкурентов</h3></div>
  <div class="card"><p class="num">02</p><h3>Поиск темы</h3></div>
  <div class="card"><p class="num">03</p><h3>Сценарий ролика</h3></div>
  <div class="card"><p class="num">04</p><h3>Время на съёмку</h3></div>
  <div class="card"><p class="num">05</p><h3>Съёмка и пересъёмка</h3></div>
  <div class="card"><p class="num">06</p><h3>Монтаж или монтажёр</h3></div>
  <div class="card"><p class="num">07</p><h3>Публикация</h3></div>
  <div class="card hot"><p class="num" style="color:#fff">…</p><h3>И заново с каждым роликом</h3></div>
 </div>
 <p class="note">→ А ещё проект, ученики и запуски</p>
</div></section>

<section class="s g3 dk"><div class="w rise">
 <h1>Вы знаете, что нужно делать. <span class="dim">Просто на это</span> <span class="ac">нет времени</span></h1>
 <p class="note">→ Мы сделали систему, которая снимает этот выбор</p>
</div></section>


<section class="s g2"><div class="w rise">
 <h2>Как это работает. <span class="dim">Путь от ролика</span> <span class="ac">до денег</span></h2>
 <div class="flow">
  <div class="fr"><p class="k"><span>01</span> Контент</p><p class="v">Reels и карусели каждый день</p></div>
  <div class="fr"><p class="k"><span>02</span> Захват</p><p class="v">Кодовое слово в комментариях</p></div>
  <div class="fr"><p class="k"><span>03</span> Воронка</p><p class="v">Бот и прогрев</p></div>
  <div class="fr"><p class="k"><span>04</span> Продукт</p><p class="v">Мини-продукт за 1–3 тыс. ₽</p></div>
  <div class="fr hot"><p class="k"><span>05</span> Деньги</p><p class="v">Продажи и база для основного продукта</p></div>
 </div>
 <p class="note">→ Ваше время на это не тратится</p>
</div></section>

<section class="s dk"><div class="w rise">
 <p class="pill">Шаг 1</p>
 <h2>Разбираемся с <span class="ac">воронкой</span> <span class="dim">и продуктом</span></h2>
 <div class="g c2">
  <div class="card"><p class="eb">Если воронка уже есть</p><h3>Анализируем и докручиваем</h3><p class="tx">Находим, где теряются люди, и чиним</p></div>
  <div class="card hot"><p class="eb">Если воронки нет</p><h3>Создаём с нуля</h3><p class="tx">Мини-продукт за 1–3 тыс. ₽, бот и прогрев</p></div>
 </div>
 <p class="note">→ Простая первая покупка ведёт к основному продукту</p>
</div></section>

<section class="s g2 dk"><div class="w rise">
 <p class="pill">Шаг 2</p>
 <h2>Делаем и выкладываем <span class="dim">контент на месяц</span></h2>
 <div class="g c2">
  <div class="card"><h3>Контент-план</h3></div>
  <div class="card"><h3>Сценарии и производство</h3></div>
  <div class="card"><h3>Публикации</h3><p class="tx">Сначала в пробные Reels. Залетел, переносим в ленту</p></div>
  <div class="card hot"><h3>Кодовое слово и воронка</h3></div>
 </div>
 <p class="note">→ От вас только <span class="ac">экспертиза и согласование</span></p>
</div></section>

<section class="s g3"><div class="w rise">
 <p class="pill">Примеры · 3 типа контента</p>
 <h2>Контент, после которого пишут, <span class="dim">а не только лайкают</span></h2>
 <p class="swipe">Листайте вбок →</p>
 <div class="types">
  <div class="type"><p class="lbl">01 · Аватар</p><div class="vids">${vid('dva-klika', 'Турагент в 2 клика', 'Аватар эксперта', 'Аватар')}${vid('turvizor', 'Где смотреть цены', '2 500 просмотров', 'Аватар')}</div></div>
  <div class="type"><p class="lbl">02 · Мультики</p><div class="vids">${vid('overbuk', 'Овербукинг', '61 500 просмотров', 'Мультик')}${vid('zaezd', 'Заселение', '3 600 просмотров', 'Мультик')}</div></div>
  <div class="type"><p class="lbl hot">03 · Нарезка + ваш AI-голос</p><div class="vids">${vid('vtornik', 'Вторник', 'Озвучка вашим AI-голосом', 'AI-голос')}${vid('thai', 'Таиланд зимой', 'Диктовать ничего не нужно', 'AI-голос')}</div></div>
 </div>
</div></section>

<section class="s"><div class="w rise">
 <div class="day">
  <div style="display:flex;flex-direction:column;gap:22px">
   <p class="pill">Кейс · один день Алины</p>
   <h2>Так выглядит Instagram, <span class="dim">когда система</span> <span class="ac">работает</span></h2>
  </div>
  <div class="phone"><img src="${M}notif.webp" alt="Запись экрана: уведомления Instagram листаются" loading="lazy"></div>
  <img class="collage" src="${M}collage.jpg" alt="Счётчик уведомлений Instagram в течение дня">
 </div>
</div></section>

<section class="s case"><div class="w rise">
 <p class="pill">Кейс · турагент Алина</p>
 <h2>14 Reels <span class="ac">за 5 дней</span>. <span class="dim">Вот что получилось</span></h2>
 <div class="g c4">
  <div class="card hot"><p class="bn">225 000</p><p class="bl">просмотров</p></div>
  <div class="card"><p class="bn">3 194</p><p class="bl">кодовых слова</p></div>
  <div class="card"><p class="bn">+2 025</p><p class="bl">подписчиков</p></div>
  <div class="card"><p class="bn">350</p><p class="bl">человек в базе бота</p></div>
 </div>
 <p class="note">→ Всё сделала система</p>
</div></section>

<section class="s g2 dk"><div class="w rise">
 <div class="dashw">
  <div style="display:flex;flex-direction:column;gap:22px">
   <p class="pill">Дашборд</p>
   <h2>Понедельник, 10 утра. <span class="dim">Открываете дашборд</span></h2>
   <p class="note">→ Вы ничего не снимали. <span class="ac">Оплаты пришли сами</span></p>
   <p class="small">Пример интерфейса, цифры условные</p>
  </div>
  <div class="dash">
   <div style="display:flex;justify-content:space-between;align-items:center"><p style="font-size:17px;font-weight:700">Дашборд системы</p><p class="pill">Сб–Вс</p></div>
   <div class="g c4" style="grid-template-columns:1fr 1fr">
    <div class="tile"><p class="tl">Роликов</p><p class="tv">6</p></div>
    <div class="tile"><p class="tl">Лиды</p><p class="tv">140</p></div>
    <div class="tile"><p class="tl">Покупки</p><p class="tv">8</p></div>
    <div class="tile hot"><p class="tl">Выручка</p><p class="tv">15 920 ₽</p></div>
   </div>
   <div class="tile" style="gap:10px">
    <p class="tl">Топ роликов по деньгам</p>
    <div class="bar"><span>«3 ошибки в продажах»</span><div class="track"><div class="fill" style="width:90%"></div></div><b>7 960 ₽</b></div>
    <div class="bar"><span>«Как я нашёл учеников»</span><div class="track"><div class="fill" style="width:48%"></div></div><b>3 980 ₽</b></div>
    <div class="bar"><span>Карусель «Чек-лист»</span><div class="track"><div class="fill" style="width:26%"></div></div><b>1 990 ₽</b></div>
   </div>
  </div>
 </div>
</div></section>

<section class="s dk"><div class="w rise">
 <h2>Другие продают вам просмотры. <span class="dim">Мы продаём систему, которая</span> <span class="ac">окупает себя</span></h2>
 <div class="g c2">
  <div class="card"><h3 class="dim">Обычно продают</h3><ul class="ticks"><li>Подписчиков</li><li>Охваты</li><li>Скрины статистики</li></ul></div>
  <div class="card hot"><h3>Мы даём</h3><ul class="ticks"><li>Окупаемость с первых продаж</li><li>Растущую базу клиентов</li><li>Ноль вашего времени</li></ul></div>
 </div>
</div></section>

<section class="s g3 dk"><div class="w rise">
 <h2>Живой контент никуда не уходит. <span class="dim">Теперь вы снимаете его</span> <span class="ac">без напряга</span></h2>
 <div class="tl2">
  <div class="ln"><p class="lb">Ваш живой контент</p><div class="dots"><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i></div></div>
  <div class="ln"><p class="lb">Система</p><div class="sys"></div></div>
 </div>
 <p class="note">→ Пропустили неделю, ничего не встало</p>
</div></section>

<section class="s g2"><div class="w rise">
 <h2>Запускаем систему. <span class="dim">Что входит каждый месяц</span></h2>
 <div class="offer">
  <div class="card hot" style="justify-content:center;gap:14px">
   <p class="eb">Стоимость</p>
   <p class="price">${P.price}</p>
   <p class="tx" style="font-weight:600">${P.usd}в месяц, всё под ключ</p>
  </div>
  <div class="card" style="padding:8px 0;gap:0">
   <div class="li"><p class="n">01</p><p class="t">Анализ аудитории и конкурентов</p></div>
   <div class="li"><p class="n">02</p><p class="t">Мини-продукт для первой покупки</p></div>
   <div class="li"><p class="n">03</p><p class="t">Воронка: кодовое слово и бот</p></div>
   <div class="li on"><p class="n">04</p><p class="t">30–60 Reels<span class="ac2">*</span> + 30 каруселей</p></div>
   <div class="li"><p class="n">05</p><p class="t">Выкладка в пробные, залёты в ленту</p></div>
   <div class="li"><p class="n">06</p><p class="t">Дашборд с лидами и выручкой</p></div>
  </div>
 </div>
 <p class="small"><span class="ac2">*</span> Гарантируем 30 Reels и 30 каруселей. Скорее всего сделаем больше, чтобы больше протестировать и быстрее выйти на нужный результат</p>
</div></section>

<section class="s g3"><div class="w rise">
 <p class="pill">Расчёт</p>
 <h2>Система окупается <span class="ac">за 30 продаж</span></h2>
 <div class="chain">
  <div class="card"><p class="cn">200 000</p><p class="cl">просмотров за месяц</p></div><span class="arr">→</span>
  <div class="card"><p class="cn">600</p><p class="cl">человек в боте</p></div><span class="arr">→</span>
  <div class="card"><p class="cn">30</p><p class="cl">продаж по ${P.sale}</p></div><span class="arr">→</span>
  <div class="card hot"><p class="cn">${P.total}</p><p class="cl">месяц окупился</p></div>
 </div>
 <div style="display:flex;flex-direction:column;gap:10px">
  <p class="note">→ Это около 6 700 просмотров на ролик. Виральность не нужна</p>
  <p class="small">Цифры для ориентира, не гарантия результата</p>
 </div>
</div></section>

<section class="s g2 ny"><div class="w rise">
 <div style="display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:56px;align-items:center" class="nyw">
  <img src="${M}ny.jpg" alt="Человек отдыхает на Новый год с оливье, а компьютер сам делает ролики" loading="lazy" style="width:100%;border-radius:28px;display:block">
  <div style="display:flex;flex-direction:column;gap:24px">
   <h2>Впереди Новый год. <span class="ac">Отдохните с близкими</span></h2>
   <p class="lead">А система работает сама и готовит вам <b class="ac2">новых клиентов</b> на время после январских</p>
  </div>
 </div>
</div></section>

<section class="s final"><div class="w rise">
 <h1>Запустим систему <span class="ac">для вас?</span></h1>
 <p class="lead">Напишите, разберём вашу воронку и посчитаем окупаемость</p>
 <p class="nick">Telegram ${TG_NICK}</p>
 <a class="btn" href="${TG}" target="_blank" rel="noopener">Написать в Telegram →</a>
</div></section>

<a class="sticky" href="${TG}" target="_blank" rel="noopener">Обсудить запуск в Telegram →</a>
`;

  function boot() {
    var root = document.getElementById('ak-root');
    if (!root) { root = document.createElement('div'); root.id = 'ak-root'; document.body.appendChild(root); }
    if (!document.querySelector('meta[name=viewport]')) {
      var mv = document.createElement('meta'); mv.name = 'viewport'; mv.content = 'width=device-width, initial-scale=1'; document.head.appendChild(mv);
    }
    if (!document.getElementById('ak-font')) {
      var l = document.createElement('link'); l.id = 'ak-font'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap';
      document.head.appendChild(l);
    }
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    root.innerHTML = html;
    root.style.minHeight = '';
    document.title = 'Контент-система для экспертов · AK|MEDIA';

    // плавное появление блоков (по прокрутке, чтобы при быстром скролле ничего не осталось невидимым)
    var els = Array.prototype.slice.call(root.querySelectorAll('.rise'));
    var sticky = root.querySelector('.sticky'), finalS = root.querySelector('.final');
    // трекинг: номер самой дальней видимой секции (считаем только показанные на этом экране)
    var secs = Array.prototype.slice.call(root.querySelectorAll('section.s')).filter(function (s) { try { return getComputedStyle(s).display !== 'none'; } catch (e) { return true; } });
    var reached = function () { var vh = window.innerHeight || 800, n = 0; for (var i = 0; i < secs.length; i++) if (secs[i].getBoundingClientRect().top < vh * 0.5) n = i + 1; return Math.max(n, 1); };
    TR.open('d', reached(), secs.length); TR.videos(root);
    var onScroll = function () {
      var vh = window.innerHeight || 800;
      try { TR.at(reached(), secs.length); } catch (e) {}
      els = els.filter(function (e) {
        if (e.getBoundingClientRect().top < vh * 0.92) { e.classList.add('in'); return false; }
        return true;
      });
      var y = window.scrollY || window.pageYOffset || 0;
      var nearEnd = finalS && finalS.getBoundingClientRect().top < vh * 0.8;
      sticky.classList.toggle('show', y > vh * 0.8 && !nearEnd);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    onScroll(); setTimeout(onScroll, 300);

    // видео грузим только когда до них долистали
    var lazy = Array.prototype.slice.call(root.querySelectorAll('video[data-src]'));
    var load = function (v) {
      if (!v.getAttribute('src')) { v.src = v.getAttribute('data-src'); if (v.classList.contains('auto')) { v.muted = true; v.preload = 'auto'; } }
      if (v.classList.contains('auto')) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) load(e.target); else if (e.target.classList.contains('auto')) e.target.pause(); });
      }, {rootMargin: '300px 0px'});
      lazy.forEach(function (v) { io.observe(v); });
    } else lazy.forEach(load);

    // одно видео за раз
    var vs = root.querySelectorAll('.vid video');
    vs.forEach(function (v) {
      v.addEventListener('play', function () { vs.forEach(function (o) { if (o !== v) o.pause(); }); });
      v.addEventListener('click', function () { if (!v.getAttribute('src')) load(v); });
    });
  }

  // ---------- телефон: карусель 4:5 (слайды из Claude Design, собираются в mobile.js) ----------
  function bootMobile() {
    var root = document.getElementById('ak-root');
    var D = window.AK_MOBILE;
    var st = document.createElement('style');
    st.textContent = D.css + `
#ak-root.mob{background:#0B0A14;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:16px 0 24px;font-family:Inter,-apple-system,Arial,sans-serif;color:#F4F2FB;-webkit-font-smoothing:antialiased;overflow-x:hidden}
#ak-root.mob *{box-sizing:border-box}
#ak-root .track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}
#ak-root .track::-webkit-scrollbar{display:none}
#ak-root .cs{flex:0 0 100vw;scroll-snap-align:center;padding:0 10px}
#ak-root .cbox{position:relative;border-radius:22px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.45)}
#ak-root .cw{width:1080px;height:1350px;transform-origin:0 0}
#ak-root .nav{display:flex;align-items:center;justify-content:center;gap:16px}
#ak-root .nav button{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;font-size:22px;line-height:1}
#ak-root .nav button[disabled]{opacity:.3}
#ak-root .pdots{display:flex;gap:5px;align-items:center}
#ak-root .pdots i{width:6px;height:6px;border-radius:3px;background:rgba(255,255,255,.25);display:block;transition:width .25s,background .25s}
#ak-root .pdots i.on{width:18px;background:#A99BFF}
#ak-root .hint{text-align:center;font-size:13px;color:#8E8AA3;margin-top:-4px}
#ak-root .tgb{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;display:block;text-align:center;padding:16px;border-radius:999px;background:linear-gradient(140deg,#6A57E8 0%,#3B2FA6 100%);color:#fff;font-weight:700;font-size:16px;text-decoration:none;box-shadow:0 12px 40px rgba(0,0,0,.5)}
#ak-root video:fullscreen,#ak-root video:-webkit-full-screen{object-fit:contain!important}
`;
    document.head.appendChild(st);
    var fill = function (h) {
      return h.split('{{M}}').join(M).split('{{PRICE}}').join(P.price).split('{{USD}}').join(P.usd)
              .split('{{SALE}}').join(P.sale).split('{{TOTAL}}').join(P.total);
    };
    var dots = '';
    for (var i = 0; i < D.slides.length; i++) dots += '<i></i>';
    root.className = 'mob';
    root.innerHTML = '<div class="track">' + D.slides.map(function (h) { return '<div class="cs"><div class="cbox">' + fill(h).replace(/^<div class="cs"><div class="cw">/, '<div class="cw">').replace(/<\/div><\/div>$/, '</div>') + '</div></div>'; }).join('') + '</div>' +
      '<div class="nav"><button class="pv" aria-label="Назад">‹</button><button class="nx" aria-label="Дальше">›</button></div>' +
      '<p class="hint">Листайте вбок</p>';
    document.title = 'Контент-система для экспертов · AK|MEDIA';

    var track = root.querySelector('.track'), cs = root.querySelectorAll('.cs'), boxes = root.querySelectorAll('.cbox'), cws = root.querySelectorAll('.cw');
    var pd = root.querySelectorAll('.pdots i'), pv = root.querySelector('.pv'), nx = root.querySelector('.nx'), hint = root.querySelector('.hint');
    var cur = -1, opened = 0, lock = false;
    function fit() {
      // ширина экрана меняется при повороте телефона: пересчитываем всё заново и возвращаемся на текущий слайд
      var vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
      var w = Math.min(vw - 20, 560, Math.round((vh - 110) * 1080 / 1350)), s = w / 1080;
      for (var i = 0; i < cws.length; i++) { cws[i].style.transform = 'scale(' + s + ')'; boxes[i].style.width = w + 'px'; boxes[i].style.height = (1350 * s) + 'px'; }
      for (var j = 0; j < cs.length; j++) { cs[j].style.flex = '0 0 ' + vw + 'px'; cs[j].style.width = vw + 'px'; cs[j].style.display = 'flex'; cs[j].style.justifyContent = 'center'; cs[j].style.padding = '0'; }
      if (cur >= 0) { track.style.scrollSnapType = 'none'; track.scrollLeft = cur * vw; requestAnimationFrame(function () { track.scrollLeft = cur * vw; track.style.scrollSnapType = ''; }); }
    }
    function activate(i) {
      if (i === cur) return; cur = i;
      try { if (!opened) { opened = 1; TR.open('m', i + 1, cs.length); TR.videos(root); } else TR.at(i + 1, cs.length); } catch (e) {}
      for (var k = 0; k < pd.length; k++) pd[k].classList.toggle('on', k === i);
      pv.disabled = i === 0; nx.disabled = i === cs.length - 1;
      if (i > 0) hint.style.visibility = 'hidden';
      root.querySelectorAll('video').forEach(function (v) { if (!cs[i].contains(v)) v.pause(); });
      [i, i + 1].forEach(function (n) {
        if (!cs[n]) return;
        cs[n].querySelectorAll('video[data-src]').forEach(function (v) { if (!v.getAttribute('src')) v.src = v.getAttribute('data-src'); });
      });
      cs[i].querySelectorAll('video.auto').forEach(function (v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); });
    }
    function idx() { return Math.round(track.scrollLeft / track.clientWidth); }
    var t = null;
    track.addEventListener('scroll', function () { if (lock) return; clearTimeout(t); t = setTimeout(function () { if (!lock) activate(idx()); }, 80); }, {passive: true});
    pv.addEventListener('click', function () { track.scrollTo({left: (idx() - 1) * track.clientWidth, behavior: 'smooth'}); });
    nx.addEventListener('click', function () { track.scrollTo({left: (idx() + 1) * track.clientWidth, behavior: 'smooth'}); });
    var vs = root.querySelectorAll('.vid video');
    vs.forEach(function (v) {
      v.addEventListener('play', function () { vs.forEach(function (o) { if (o !== v) o.pause(); }); });
      v.addEventListener('click', function () { if (!v.getAttribute('src')) v.src = v.getAttribute('data-src'); });
    });
    var rt = null;
    var lt = null;
    var refit = function () { lock = true; clearTimeout(rt); clearTimeout(lt); rt = setTimeout(fit, 150); lt = setTimeout(function () { fit(); lock = false; }, 700); };
    window.addEventListener('resize', refit);
    window.addEventListener('orientationchange', refit);
    fit(); activate(0);
  }

  function start() {
    if (window.matchMedia && window.matchMedia('(max-width: 760px)').matches) {
      var r = document.getElementById('ak-root'); if (r) { r.style.background = '#0B0A14'; }
      if (!document.querySelector('meta[name=viewport]')) { var mv = document.createElement('meta'); mv.name = 'viewport'; mv.content = 'width=device-width, initial-scale=1'; document.head.appendChild(mv); }
      if (!document.getElementById('ak-font')) { var l = document.createElement('link'); l.id = 'ak-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap'; document.head.appendChild(l); }
      var sc = document.createElement('script');
      sc.src = BASE + 'mobile.js?t=' + Math.floor(Date.now() / 300000);
      sc.onload = bootMobile;
      sc.onerror = boot;          // не загрузилось — показываем обычную версию
      document.body.appendChild(sc);
    } else boot();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
