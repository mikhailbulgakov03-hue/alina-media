/* Сайт воронки Алины v3 (29.11.2026): одна линия «видео → система → материалы из Reels».
   Тильда держит только оболочку: <div id="al-root"></div> + загрузчик этого файла с GitHub Pages.
   Править здесь, выкладывать: python3 site/v3/deploy.py */
(function () {
  var CFG = {
    api: 'https://78-17-198-155.sslip.io',                                    // счётчик событий (сервер ботов, Caddy)
    video: 'https://78-17-198-155.sslip.io/ak/alina/guide_ic.mp4',                // ролик «Премиум-отпуск без переплаты» (04.12), наш сервер
    video2: 'https://mikhailbulgakov03-hue.github.io/alina-media/site/guide_ic.mp4',  // запасной — GitHub Pages
    poster: 'https://mikhailbulgakov03-hue.github.io/alina-media/site/guide_ic.jpg',
    face: 'https://mikhailbulgakov03-hue.github.io/alina-media/site/face.jpg',
    priceAt: 401,                                                              // секунда призыва «Забрать гайд по кнопке» (цены в ролике нет)
    systemBot: 'https://t.me/alinaa_travel_bot?start=site',
    materials: {                                                              // материал по слову из ссылки ?w=
      vtornik: 'https://drive.google.com/drive/folders/1m3R1DmpgZesGlxuvG5FlqwlnnoG-PZUX?usp=sharing',
      _default: 'https://drive.google.com/drive/folders/1m3R1DmpgZesGlxuvG5FlqwlnnoG-PZUX?usp=sharing'
    },
    instagram: 'https://www.instagram.com/alinaablokhina/',
    channel: 'https://t.me/alinaablokhina_tours'
  };

  var qs = new URLSearchParams(location.search);
  var word = (qs.get('w') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  var uid = (qs.get('u') || '').replace(/\D/g, '').slice(0, 15);
  if (!uid) {                                   // пришёл не из бота: анонимный номер посетителя (отрицательный)
    try { uid = localStorage.getItem('al_anon') || ''; } catch (e) {}
    if (!uid) { uid = '-' + Math.floor(Math.random() * 1e12); try { localStorage.setItem('al_anon', uid); } catch (e) {} }
  }
  var src = (qs.get('utm_source') || '').slice(0, 20);
  var sent = {};
  function track(e, once) {
    if (once !== false) { if (sent[e]) return; sent[e] = 1; }
    var url = CFG.api + '/e?u=' + encodeURIComponent(uid) + '&e=' + e + '&w=' + encodeURIComponent(word + (src ? '|' + src : ''));
    try { if (navigator.sendBeacon && navigator.sendBeacon(url)) return; } catch (x) {}
    try { (new Image()).src = url; } catch (x) {}
  }

  var css = "\
#al-root{--g:#374536;--g2:#445443;--g3:#2E3A2D;--c:#EFE7DA;--c2:#DCD3C4;--ink:#374536;--ink2:#4A5547;--t:#B8704F;--tl:#E08A5E;--peach:#F6D2B8;\
font-family:Manrope,system-ui,sans-serif;background:var(--g);color:var(--c);font-size:17px;line-height:1.5;-webkit-font-smoothing:antialiased}\
#al-root *{box-sizing:border-box}#al-root a{text-decoration:none}\
#al-root .w{max-width:720px;margin:0 auto;padding:0 16px}\
#al-root .top{display:flex;align-items:center;gap:10px;height:58px;color:var(--c);font-weight:600;font-size:15px}\
#al-root .top img{width:36px;height:36px;border-radius:50%;object-fit:cover}\
#al-root .hero{padding:18px 0 8px}\
#al-root h1{font-family:'Playfair Display',Georgia,serif;font-weight:800;font-size:clamp(30px,7.6vw,48px);line-height:1.1;margin:0 0 18px;text-align:center;color:var(--c)}\
#al-root .deals{display:grid;grid-template-columns:1fr 1fr;gap:12px}\
#al-root .deal{background:var(--g2);border-radius:20px;padding:16px 16px 18px}\
#al-root .deal .k{font-size:14px;font-weight:700;letter-spacing:.02em;opacity:.95;margin-bottom:8px}\
#al-root .deal .old{text-decoration:line-through;text-decoration-color:var(--tl);text-decoration-thickness:2px;opacity:.6;font-size:15px}\
#al-root .deal .new{font-family:'Playfair Display',Georgia,serif;font-weight:800;font-size:clamp(24px,6vw,34px);color:#FFC98F;line-height:1.1;margin-top:2px}\
#al-root .deal .new small{font-family:Manrope,sans-serif;font-weight:600;font-size:14px;color:var(--c);opacity:.85}\
#al-root .lead{text-align:center;margin:20px 0 0;font-size:17px}\
#al-root .lead b{display:block;font-size:20px;margin-top:4px}\
#al-root .video{margin:14px 0 0;border-radius:20px;overflow:hidden;background:var(--g3);aspect-ratio:16/9;box-shadow:0 20px 50px rgba(0,0,0,.35)}\
#al-root .video video{width:100%;height:100%;display:block;object-fit:cover;background:#000}\
#al-root .sys{margin:26px 0 0;background:var(--peach);color:var(--ink);border-radius:26px;padding:24px 20px;box-shadow:0 14px 36px rgba(0,0,0,.25)}\
#al-root .sys .q{font-family:'Playfair Display',Georgia,serif;font-weight:800;font-size:clamp(24px,6vw,32px);line-height:1.15;margin:0}\
#al-root .sys .n{margin:14px 0 6px;font-weight:700;font-size:18px}\
#al-root .sys ul{margin:0;padding:0 0 0 20px;color:var(--ink2)}\
#al-root .sys li{margin:3px 0}\
#al-root .btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:56px;border-radius:999px;font-weight:800;font-size:18px;margin-top:18px;cursor:pointer}\
#al-root .btn-sys{background:var(--t);color:#fff;box-shadow:0 8px 22px rgba(184,112,79,.45)}\
#al-root .btn-sys:hover{background:#A9623F}\
#al-root .mat{margin:22px 0 0;text-align:center}\
#al-root .btn-mat{display:inline-flex;width:auto;min-height:42px;padding:8px 22px;font-size:15px;font-weight:600;color:var(--c2);border:1.5px solid rgba(239,231,218,.35);background:transparent;margin-top:0}\
#al-root .foot{display:flex;justify-content:center;gap:20px;padding:34px 0 40px;font-size:14px}\
#al-root .foot a{color:var(--c);opacity:.8}\
@media (max-width:380px){#al-root .deals{grid-template-columns:1fr}}";

  var matUrl = CFG.materials[word] || CFG.materials._default;
  var sysUrl = CFG.systemBot;
  var html = '\
<div class="w">\
<div class="top"><img src="' + CFG.face + '" alt="">@alinaablokhina</div>\
<div class="hero">\
<h1>Как я путешествую в 2&nbsp;раза дешевле</h1>\
<div class="deals">\
<div class="deal"><div class="k">✈️ Перелёт, в любой день</div><div class="old">105&nbsp;000&nbsp;₽ ($1&nbsp;050)</div><div class="new">50&nbsp;000&nbsp;₽ <small>($500)</small></div></div>\
<div class="deal"><div class="k">🏨 Отель 5★ в Эмиратах</div><div class="old">500&nbsp;000&nbsp;₽ ($5&nbsp;000)</div><div class="new">270&nbsp;000&nbsp;₽ <small>($2&nbsp;700)</small></div></div>\
</div>\
<p class="lead">И другие секреты профессионала в этом видео<b>Обязательно сначала посмотри его 👇</b></p>\
<div class="video"><video id="al-video" controls playsinline preload="metadata" poster="' + CFG.poster + '"><source src="' + CFG.video + '" type="video/mp4"><source src="' + CFG.video2 + '" type="video/mp4"></video></div>\
<div class="sys">\
<p class="q">Хотите собрать такую поездку сами?</p>\
<div class="n">📘 Гайд турагента «Премиум-отпуск без&nbsp;переплаты»</div>\
<ul><li>Куда и когда лететь, календарь на 12 месяцев</li><li>Чек-лист проверки отеля</li><li>Тур или агрегаторы, сравнение на реальных примерах</li><li>Билеты в 2 раза дешевле и чартеры, которых нет на Авиасейлс</li><li>Связь и оплата за границей</li><li>Что делать, если что-то пошло не так</li></ul>\
<a class="btn btn-sys" id="al-sys" href="' + sysUrl + '" target="_blank" rel="noopener">📘 Забрать гайд</a>\
</div>\
<div class="mat"><a class="btn btn-mat" id="al-mat" href="' + matUrl + '" target="_blank" rel="noopener">Материалы из Reels</a></div>\
</div>\
<div class="foot"><a href="' + CFG.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + CFG.channel + '" target="_blank" rel="noopener">Канал с турами</a></div>\
</div>';

  function mount() {
    document.title = 'Премиум-отпуск без переплаты · Алина, турагент';
    var root = document.getElementById('al-root');
    if (!root) { root = document.createElement('div'); root.id = 'al-root'; document.body.appendChild(root); }
    if (!document.getElementById('al-fonts')) {
      var l = document.createElement('link'); l.id = 'al-fonts'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@800&family=Manrope:wght@400;600;700;800&display=swap';
      document.head.appendChild(l);
    }
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    root.innerHTML = html;
    track('open');
    var v = document.getElementById('al-video');
    v.addEventListener('play', function () { track('play'); });
    v.addEventListener('timeupdate', function () {
      var d = v.duration || 0, t = v.currentTime || 0;
      if (!d) return;
      if (t / d >= .25) track('p25');
      if (t / d >= .5) track('p50');
      if (t / d >= .75) track('p75');
      if (t >= CFG.priceAt) track('price');
    });
    v.addEventListener('ended', function () { track('p100'); });
    document.getElementById('al-sys').addEventListener('click', function () { track('sys_click', false); });
    document.getElementById('al-mat').addEventListener('click', function () { track('mat_click', false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
