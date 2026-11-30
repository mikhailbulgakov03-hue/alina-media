/* Страница-презентация «Контент-система для экспертов» (akmedia.cc/system и /system2), 30.11.2026.
   Режим презентации: горизонтальные слайды 16:9, стрелки, свайп, клавиши ← →.
   Тильда держит только оболочку: <div id="ak-root" data-plan="60|85"></div> + загрузчик этого файла с GitHub Pages.
   Править здесь, выкладывать: python3 site/system/deploy.py */
(function () {
  var M = 'https://mikhailbulgakov03-hue.github.io/alina-media/system/m/';
  var TG_NICK = '@mikhailbulgakov';
  var TG = 'https://t.me/mikhailbulgakov';
  // два тарифа: akmedia.cc/system (60 000 ₽) и akmedia.cc/system2 (85 000 ₽); выбор по data-plan у #ak-root или по адресу
  var rootEl = document.getElementById('ak-root');
  var plan = (rootEl && rootEl.getAttribute('data-plan')) || (/system2/.test(location.pathname) || /[?&]plan=85/.test(location.search) ? '85' : '60');
  var P = plan === '85'
    ? {price: '85 000 ₽', usd: '($1 000) ', sale: '3 000 ₽', total: '90 000 ₽'}
    : {price: '60 000 ₽', usd: '', sale: '2 000 ₽', total: '60 000 ₽'};

  var W = 1280, H = 720;   // размер слайда; дальше всё масштабируется под экран

  var css = `
#ak-root{position:fixed;inset:0;z-index:2147483000;background:#07060D;color:#F4F2FB;font-family:Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none}
#ak-root *{box-sizing:border-box;margin:0}
#ak-root a{text-decoration:none;color:inherit}
#ak-root .stage{position:absolute;left:50%;top:50%;width:${W}px;height:${H}px;transform-origin:0 0;border-radius:18px;overflow:hidden;box-shadow:0 20px 80px rgba(0,0,0,.6)}
#ak-root .sl{position:absolute;inset:0;padding:56px 64px;display:flex;flex-direction:column;justify-content:center;gap:28px;opacity:0;visibility:hidden;transition:opacity .45s ease,visibility .45s;background:radial-gradient(ellipse at 78% 18%,#3E2FA3 0%,#0B0A14 58%)}
#ak-root .sl.on{opacity:1;visibility:visible}
#ak-root .sl.g2{background:radial-gradient(ellipse at 22% 85%,#3A2C9A 0%,#0B0A14 55%)}
#ak-root .sl.g3{background:radial-gradient(ellipse at 55% 50%,#33278A 0%,#0B0A14 62%)}
#ak-root .sl > *{transition:transform .6s ease,opacity .6s ease}
#ak-root .sl:not(.on) > *{transform:translateY(14px);opacity:0}
#ak-root h1{font-size:66px;font-weight:800;line-height:1.06;letter-spacing:-2.5px}
#ak-root h2{font-size:48px;font-weight:800;line-height:1.08;letter-spacing:-1.8px}
#ak-root h3{font-size:24px;font-weight:700;line-height:1.2;letter-spacing:-.3px}
#ak-root .dim{color:#8E8AA3}
#ak-root .lead{font-size:21px;line-height:1.4;color:#B9B5CC}
#ak-root .note{font-size:20px;font-weight:600;line-height:1.35}
#ak-root .small{font-size:14px;color:#8E8AA3;line-height:1.4}
#ak-root .pill{align-self:flex-start;font-size:13px;font-weight:600;padding:5px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06)}
#ak-root .card{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:24px 26px;display:flex;flex-direction:column;gap:8px}
#ak-root .hot{background:linear-gradient(140deg,#4A3AB8 0%,#241D63 100%);border-color:rgba(169,155,255,.45)}
#ak-root .eb{font-size:14px;font-weight:600;color:#A99BFF}
#ak-root .hot .eb{color:#DCD6FF}
#ak-root .tx{font-size:17px;line-height:1.4;color:#B9B5CC}
#ak-root .hot .tx{color:#E6E1FF}
#ak-root .num{font-size:32px;font-weight:800;color:#A99BFF}
#ak-root .g{display:grid;gap:18px}
#ak-root .c2{grid-template-columns:repeat(2,minmax(0,1fr))}
#ak-root .c3{grid-template-columns:repeat(3,minmax(0,1fr))}
#ak-root .c4{grid-template-columns:repeat(4,minmax(0,1fr))}
#ak-root .flow{display:flex;flex-direction:column;gap:10px;width:860px}
#ak-root .fr{display:grid;grid-template-columns:250px 1fr;align-items:center;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:14px 24px}
#ak-root .fr .k{font-size:21px;font-weight:700}
#ak-root .fr .k span{color:#A99BFF}
#ak-root .fr .v{font-size:19px;color:#B9B5CC}
#ak-root .fr.hot .k span{color:#fff}
#ak-root .fr.hot .v{color:#E6E1FF}
#ak-root .types{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
#ak-root .type{display:flex;flex-direction:column;gap:10px}
#ak-root .lbl{border-radius:14px;padding:9px 16px;font-weight:700;font-size:15px;color:#A99BFF;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)}
#ak-root .lbl.hot{color:#DCD6FF}
#ak-root .vids{display:flex;gap:12px}
#ak-root .vid{display:flex;flex-direction:column;gap:4px;width:170px}
#ak-root .vid video{width:170px;height:302px;object-fit:cover;border-radius:14px;border:1px solid rgba(255,255,255,.16);background:#000;display:block}
#ak-root video:fullscreen{object-fit:contain!important;width:100%!important;height:100%!important;border-radius:0!important;border:0!important;background:#000!important}
#ak-root video:-webkit-full-screen{object-fit:contain!important;width:100%!important;height:100%!important;border-radius:0!important;border:0!important;background:#000!important}
#ak-root .cap{font-size:14px;font-weight:700}
#ak-root .sub{font-size:12px;color:#8E8AA3}
#ak-root .phone{width:262px;height:566px;border-radius:38px;border:7px solid #26233A;background:#000;overflow:hidden;box-shadow:0 24px 90px rgba(90,72,220,.35);flex:none}
#ak-root .phone video{width:100%;height:100%;object-fit:cover;display:block}
#ak-root .bn{font-size:50px;font-weight:800;letter-spacing:-1.5px;line-height:1;white-space:nowrap}
#ak-root .bl{font-size:17px;color:#B9B5CC}
#ak-root .hot .bl{color:#E6E1FF}
#ak-root .dash{background:linear-gradient(160deg,rgba(90,72,200,.35) 0%,rgba(255,255,255,.04) 100%);border:1px solid rgba(255,255,255,.16);border-radius:26px;padding:24px;display:flex;flex-direction:column;gap:12px;width:500px;flex:none}
#ak-root .tile{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:2px}
#ak-root .tile.hot{background:linear-gradient(140deg,#5A48D0 0%,#2E2580 100%)}
#ak-root .tl{font-size:13px;color:#8E8AA3}
#ak-root .tile.hot .tl{color:#DCD6FF}
#ak-root .tv{font-size:30px;font-weight:800}
#ak-root .bar{display:grid;grid-template-columns:190px 1fr 80px;gap:10px;align-items:center;font-size:13px;color:#B9B5CC}
#ak-root .bar b{color:#F4F2FB;text-align:right}
#ak-root .track{height:7px;border-radius:5px;background:rgba(255,255,255,.1)}
#ak-root .fill{height:7px;border-radius:5px;background:linear-gradient(90deg,#6F8CFF 0%,#A99BFF 100%)}
#ak-root ul.ticks{font-size:21px;line-height:1.35;color:#B9B5CC;padding-left:24px;display:flex;flex-direction:column;gap:12px}
#ak-root .hot ul.ticks{color:#F1EEFF}
#ak-root .tl2{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:36px 40px;display:flex;flex-direction:column;gap:30px}
#ak-root .ln{display:grid;grid-template-columns:230px 1fr;align-items:center}
#ak-root .lb{font-size:19px;font-weight:700}
#ak-root .dots{display:flex;justify-content:space-between}
#ak-root .dot{width:15px;height:15px;border-radius:50%;background:#6E6A84;display:block}
#ak-root .sys{height:15px;border-radius:10px;background:linear-gradient(90deg,#6F8CFF 0%,#A99BFF 100%)}
#ak-root .price{font-size:64px;font-weight:800;letter-spacing:-2px;line-height:1;white-space:nowrap}
#ak-root .li{display:flex;align-items:center;gap:18px;padding:12px 22px;border-top:1px solid rgba(255,255,255,.1)}
#ak-root .li:first-child{border-top:none}
#ak-root .li .n{font-size:14px;font-weight:700;color:#A99BFF;width:26px;flex:none}
#ak-root .li .t{font-size:21px;font-weight:700}
#ak-root .li.on{background:linear-gradient(90deg,rgba(90,72,208,.55) 0%,rgba(90,72,208,0) 100%)}
#ak-root .chain{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:12px;align-items:center}
#ak-root .chain .card{align-items:center;text-align:center;padding:30px 10px}
#ak-root .cn{font-size:46px;font-weight:800;letter-spacing:-1.5px;line-height:1;white-space:nowrap}
#ak-root .cl{font-size:15px;color:#B9B5CC}
#ak-root .hot .cl{color:#E6E1FF}
#ak-root .arr{color:#A99BFF;font-size:26px;font-weight:700}
#ak-root .btn{align-self:flex-start;display:inline-flex;align-items:center;gap:12px;background:linear-gradient(140deg,#6A57E8 0%,#3B2FA6 100%);color:#fff;font-weight:700;font-size:22px;padding:18px 34px;border-radius:999px;box-shadow:0 18px 50px rgba(90,72,220,.45)}
#ak-root .nick{font-size:30px;font-weight:800;color:#A99BFF}

/* управление */
#ak-root .nav{position:absolute;top:50%;width:52px;height:52px;margin-top:-26px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(20,18,36,.65);color:#fff;font-size:24px;line-height:50px;text-align:center;cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:opacity .2s;z-index:3}
#ak-root .nav.prev{left:14px}
#ak-root .nav.next{right:14px}
#ak-root .nav[disabled]{opacity:.25;cursor:default}
#ak-root .bot{position:absolute;left:0;right:0;bottom:10px;display:flex;justify-content:center;align-items:center;gap:14px;z-index:3;font-size:13px;color:#8E8AA3}
#ak-root .prog{width:180px;height:4px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}
#ak-root .prog i{display:block;height:100%;background:linear-gradient(90deg,#6F8CFF,#A99BFF);transition:width .4s}
#ak-root .rot{position:absolute;left:50%;bottom:44px;transform:translateX(-50%);display:none;align-items:center;gap:10px;background:rgba(20,18,36,.85);border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:9px 16px;font-size:13px;color:#DCD6FF;z-index:4;white-space:nowrap}
#ak-root.portrait .rot{display:flex}
`;

  function vid(name, cap, sub) {
    return '<div class="vid"><video src="' + M + name + '.mp4" poster="' + M + name + '.jpg" controls playsinline preload="none"></video>' +
      '<p class="cap">' + cap + '</p><p class="sub">' + sub + '</p></div>';
  }

  var slides = `
<section class="sl">
 <p class="pill">Как растут эксперты</p>
 <h1>Откуда сегодня эксперту брать <span class="dim">новых клиентов?</span></h1>
 <div class="g c2" style="width:900px">
  <div class="card"><p class="eb">Путь 1</p><h3>Платный трафик</h3><p class="tx">Дорого, окупаемость под вопросом (если говорить про СНГ)</p></div>
  <div class="card"><p class="eb">Путь 2</p><h3>Контент</h3><p class="tx">Бесплатные охваты, люди приходят сами</p></div>
 </div>
 <p class="note">→ Контент сейчас главный рычаг роста</p>
</section>

<section class="sl g2">
 <h2>Но контент съедает время, <span class="dim">которого у вас нет</span></h2>
 <div class="g c4">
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
</section>

<section class="sl g3">
 <h1>Вы знаете, что нужно делать. <span class="dim">Просто на это нет времени</span></h1>
 <p class="note">→ Мы сделали систему, которая снимает этот выбор</p>
</section>

<section class="sl">
 <p class="pill">Наше решение</p>
 <h1>Система контента, которая <span class="dim">без вашего времени приносит деньги</span></h1>
 <p class="lead">Считаем не просмотры, а окупаемость</p>
</section>

<section class="sl g2">
 <h2>Как это работает. <span class="dim">Путь от ролика до денег</span></h2>
 <div class="flow">
  <div class="fr"><p class="k"><span>01</span> Контент</p><p class="v">Reels и карусели каждый день</p></div>
  <div class="fr"><p class="k"><span>02</span> Захват</p><p class="v">Кодовое слово в комментариях</p></div>
  <div class="fr"><p class="k"><span>03</span> Воронка</p><p class="v">Бот и прогрев</p></div>
  <div class="fr"><p class="k"><span>04</span> Продукт</p><p class="v">Мини-продукт за 1–3 тыс. ₽</p></div>
  <div class="fr hot"><p class="k"><span>05</span> Деньги</p><p class="v">Продажи и база для основного продукта</p></div>
 </div>
 <p class="note">→ Ваше время на это не тратится</p>
</section>

<section class="sl">
 <p class="pill">Шаг 1</p>
 <h2>Разбираемся с воронкой <span class="dim">и продуктом</span></h2>
 <div class="g c2">
  <div class="card" style="padding:36px 32px"><p class="eb" style="font-size:16px">Если воронка уже есть</p><h3 style="font-size:32px">Анализируем и докручиваем</h3><p class="tx" style="font-size:21px">Находим, где теряются люди, и чиним</p></div>
  <div class="card hot" style="padding:36px 32px"><p class="eb" style="font-size:16px">Если воронки нет</p><h3 style="font-size:32px">Создаём с нуля</h3><p class="tx" style="font-size:21px">Мини-продукт за 1–3 тыс. ₽, бот и прогрев</p></div>
 </div>
 <p class="note">→ Простая первая покупка ведёт к основному продукту</p>
</section>

<section class="sl g2">
 <p class="pill">Шаг 2</p>
 <h2>Делаем и выкладываем <span class="dim">контент на месяц</span></h2>
 <div class="g c2">
  <div class="card" style="padding:34px 32px"><h3 style="font-size:30px">Контент-план</h3></div>
  <div class="card" style="padding:34px 32px"><h3 style="font-size:30px">Сценарии и производство</h3></div>
  <div class="card" style="padding:34px 32px"><h3 style="font-size:30px">Публикации</h3><p class="tx" style="font-size:19px">Сначала в пробные Reels. Залетел, переносим в ленту</p></div>
  <div class="card hot" style="padding:34px 32px"><h3 style="font-size:30px">Кодовое слово и воронка</h3></div>
 </div>
 <p class="note">→ От вас только экспертиза и согласование</p>
</section>

<section class="sl g3" style="gap:22px">
 <p class="pill">Примеры · 3 типа контента</p>
 <h2 style="font-size:40px">Контент, после которого пишут, <span class="dim">а не только лайкают</span></h2>
 <div class="types">
  <div class="type"><p class="lbl">01 · Мультики</p><div class="vids">${vid('overbuk', 'Овербукинг', '61 500 просмотров')}${vid('zaezd', 'Заселение', '3 600 просмотров')}</div></div>
  <div class="type"><p class="lbl">02 · Аватар</p><div class="vids">${vid('dva-klika', 'Турагент в 2 клика', 'Аватар эксперта')}${vid('turvizor', 'Где смотреть цены', '2 500 просмотров')}</div></div>
  <div class="type"><p class="lbl hot">03 · Нарезка + голос</p><div class="vids">${vid('vtornik', 'Вторник', 'Нарезка + голос')}${vid('thai', 'Таиланд зимой', 'Нарезка + голос')}</div></div>
 </div>
</section>

<section class="sl" data-auto="1">
 <div style="display:flex;align-items:center;gap:42px">
  <div style="display:flex;flex-direction:column;gap:22px;width:360px;flex:none">
   <p class="pill">Кейс · один день Алины</p>
   <h2>Так выглядит Instagram, <span class="dim">когда система работает</span></h2>
  </div>
  <div class="phone"><video class="auto" src="${M}notif.mp4" poster="${M}notif.jpg" muted loop playsinline preload="auto"></video></div>
  <img src="${M}collage.jpg" alt="Счётчик уведомлений Instagram в течение дня" style="height:566px;width:auto;max-width:460px;object-fit:contain;border-radius:16px;display:block">
 </div>
</section>

<section class="sl">
 <p class="pill">Кейс · турагент Алина</p>
 <h2>14 Reels за 5 дней. <span class="dim">Вот что получилось</span></h2>
 <div class="g c4">
  <div class="card hot" style="padding:40px 26px"><p class="bn">225 000</p><p class="bl">просмотров</p></div>
  <div class="card" style="padding:40px 26px"><p class="bn">3 194</p><p class="bl">кодовых слова</p></div>
  <div class="card" style="padding:40px 26px"><p class="bn">+2 025</p><p class="bl">подписчиков</p></div>
  <div class="card" style="padding:40px 26px"><p class="bn">350</p><p class="bl">человек в базе бота</p></div>
 </div>
 <p class="note">→ Всё сделала система</p>
</section>

<section class="sl g2">
 <div style="display:flex;align-items:center;gap:56px">
  <div style="display:flex;flex-direction:column;gap:20px;flex:1">
   <p class="pill">Дашборд</p>
   <h2>Понедельник, 10 утра. <span class="dim">Открываете дашборд</span></h2>
   <p class="note">→ Вы ничего не снимали. Оплаты пришли сами</p>
   <p class="small">Пример интерфейса, цифры условные</p>
  </div>
  <div class="dash">
   <div style="display:flex;justify-content:space-between;align-items:center"><p style="font-size:17px;font-weight:700">Дашборд системы</p><p class="pill">Сб–Вс</p></div>
   <div class="g c2" style="gap:10px">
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
</section>

<section class="sl">
 <h2>Другие продают вам просмотры. <span class="dim">Мы продаём систему, которая окупает себя</span></h2>
 <div class="g c2">
  <div class="card" style="padding:32px"><h3 class="dim" style="font-size:30px">Обычно продают</h3><ul class="ticks"><li>Подписчиков</li><li>Охваты</li><li>Скрины статистики</li></ul></div>
  <div class="card hot" style="padding:32px"><h3 style="font-size:30px">Мы даём</h3><ul class="ticks"><li>Окупаемость с первых продаж</li><li>Растущую базу клиентов</li><li>Ноль вашего времени</li></ul></div>
 </div>
</section>

<section class="sl g3">
 <h2>Живой контент никуда не уходит. <span class="dim">Теперь вы снимаете его без напряга</span></h2>
 <div class="tl2">
  <div class="ln"><p class="lb">Ваш живой контент</p><div class="dots"><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i></div></div>
  <div class="ln"><p class="lb">Система</p><div class="sys"></div></div>
 </div>
 <p class="note">→ Пропустили неделю, ничего не встало</p>
</section>

<section class="sl g2">
 <h2>Запускаем систему. <span class="dim">Что входит каждый месяц</span></h2>
 <div style="display:grid;grid-template-columns:380px minmax(0,1fr);gap:18px;height:370px">
  <div class="card hot" style="justify-content:center;gap:14px;padding:32px">
   <p class="eb">Стоимость</p>
   <p class="price">${P.price}</p>
   <p class="tx" style="font-weight:600;font-size:22px">${P.usd}в месяц, всё под ключ</p>
  </div>
  <div class="card" style="padding:6px 0;gap:0;justify-content:center">
   <div class="li"><p class="n">01</p><p class="t">Анализ аудитории и конкурентов</p></div>
   <div class="li"><p class="n">02</p><p class="t">Мини-продукт для первой покупки</p></div>
   <div class="li"><p class="n">03</p><p class="t">Воронка: кодовое слово и бот</p></div>
   <div class="li on"><p class="n">04</p><p class="t">30–60 Reels + 30 каруселей</p></div>
   <div class="li"><p class="n">05</p><p class="t">Выкладка в пробные, залёты в ленту</p></div>
   <div class="li"><p class="n">06</p><p class="t">Дашборд с лидами и выручкой</p></div>
  </div>
 </div>
 <p class="small">Гарантируем 30 Reels и 30 каруселей. Скорее всего сделаем больше, чтобы больше протестировать и быстрее выйти на нужный результат</p>
</section>

<section class="sl g3">
 <p class="pill">Расчёт</p>
 <h2>Система окупается <span class="dim">за 30 продаж</span></h2>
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
</section>

<section class="sl">
 <h1>Запустим систему <span class="dim">для вас?</span></h1>
 <p class="lead">Напишите, разберём вашу воронку и посчитаем окупаемость</p>
 <p class="nick">Telegram ${TG_NICK}</p>
 <a class="btn" href="${TG}" target="_blank" rel="noopener">Написать в Telegram →</a>
</section>
`;

  function boot() {
    var root = document.getElementById('ak-root');
    if (!root) { root = document.createElement('div'); root.id = 'ak-root'; document.body.appendChild(root); }
    if (!document.getElementById('ak-font')) {
      var l = document.createElement('link'); l.id = 'ak-font'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(l);
    }
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    root.innerHTML = '<div class="stage">' + slides + '</div>' +
      '<button class="nav prev" aria-label="Назад">‹</button><button class="nav next" aria-label="Вперёд">›</button>' +
      '<div class="bot"><span class="cnt"></span><span class="prog"><i></i></span></div>' +
      '<div class="rot">⟳ Поверните телефон, так удобнее смотреть</div>';
    document.title = 'Контент-система для экспертов · AK|MEDIA';
    document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';

    var stage = root.querySelector('.stage');
    var S = Array.prototype.slice.call(root.querySelectorAll('.sl'));
    var prev = root.querySelector('.prev'), next = root.querySelector('.next');
    var cnt = root.querySelector('.cnt'), bar = root.querySelector('.prog i');
    var cur = 0;

    function fit() {
      var vw = window.innerWidth, vh = window.innerHeight;
      var portrait = vh > vw;
      root.classList.toggle('portrait', portrait && vw < 900);
      var padX = vw < 700 ? 8 : 80, padY = vw < 700 ? 40 : 70;
      var s = Math.min((vw - padX * 2) / W, (vh - padY) / H);
      stage.style.transform = 'scale(' + s + ') translate(-50%,-50%)';
      stage.style.transform = 'translate(' + (-W * s / 2) + 'px,' + (-H * s / 2 - (vw < 700 ? 6 : 10)) + 'px) scale(' + s + ')';
      var small = vw < 700;
      prev.style.display = next.style.display = '';
      prev.style.top = next.style.top = small ? 'auto' : '50%';
      prev.style.bottom = next.style.bottom = small ? '4px' : '';
      prev.style.marginTop = next.style.marginTop = small ? '0' : '-26px';
    }

    function show(i) {
      if (i < 0 || i >= S.length) return;
      S[cur].classList.remove('on');
      S[cur].querySelectorAll('video').forEach(function (v) { v.pause(); });
      cur = i;
      S[cur].classList.add('on');
      var a = S[cur].querySelector('video.auto');
      if (a) { a.muted = true; var p = a.play(); if (p && p.catch) p.catch(function () {}); }
      cnt.textContent = (cur + 1) + ' / ' + S.length;
      bar.style.width = ((cur + 1) / S.length * 100) + '%';
      prev.disabled = cur === 0; next.disabled = cur === S.length - 1;
      try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) {}
    }

    prev.addEventListener('click', function () { show(cur - 1); });
    next.addEventListener('click', function () { show(cur + 1); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); show(cur + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(cur - 1); }
    });
    // свайп
    var x0 = null, y0 = null;
    root.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, {passive: true});
    root.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    }, {passive: true});
    // клик по пустому месту слайда на телефоне тоже листает вперёд
    stage.addEventListener('click', function (e) {
      if (window.innerWidth >= 900) return;
      if (e.target.closest('video,a,button')) return;
      var r = stage.getBoundingClientRect();
      show(cur + (e.clientX < r.left + r.width * 0.3 ? -1 : 1));
    });
    // одно видео за раз
    var vs = root.querySelectorAll('.vid video');
    vs.forEach(function (v) { v.addEventListener('play', function () { vs.forEach(function (o) { if (o !== v) o.pause(); }); }); });

    window.addEventListener('resize', fit);
    window.addEventListener('orientationchange', function () { setTimeout(fit, 200); });
    fit();
    var start = parseInt((location.hash || '').slice(1), 10);
    S[0].classList.add('on');
    show(start > 0 && start <= S.length ? start - 1 : 0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
