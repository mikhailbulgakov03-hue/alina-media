/* Страница-презентация «Контент-система для экспертов» (akmedia.cc/system), 30.11.2026.
   Тильда держит только оболочку: <div id="ak-root"></div> + загрузчик этого файла с GitHub Pages.
   Править здесь, выкладывать: python3 site/system/deploy.py */
(function () {
  var M = 'https://mikhailbulgakov03-hue.github.io/alina-media/system/m/';
  var TG = 'https://t.me/mike_bulgakov';
  // два тарифа: akmedia.cc/system (60 000 ₽) и akmedia.cc/system2 (85 000 ₽); выбор по data-plan у #ak-root или по адресу
  var rootEl = document.getElementById('ak-root');
  var plan = (rootEl && rootEl.getAttribute('data-plan')) || (/system2/.test(location.pathname) || /[?&]plan=85/.test(location.search) ? '85' : '60');
  var P = plan === '85'
    ? {price: '85 000 ₽', usd: '($1 000)', sale: '3 000 ₽', total: '90 000 ₽'}
    : {price: '60 000 ₽', usd: '', sale: '2 000 ₽', total: '60 000 ₽'};

  var css = `
#ak-root{--bg:#0B0A14;--ink:#F4F2FB;--mute:#8E8AA3;--soft:#B9B5CC;--acc:#A99BFF;--card:rgba(255,255,255,.05);--line:rgba(255,255,255,.12);
  background:var(--bg);color:var(--ink);font-family:Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
#ak-root *{box-sizing:border-box;margin:0}
#ak-root a{text-decoration:none;color:inherit}
#ak-root .s{min-height:100vh;display:flex;align-items:center;padding:96px 24px;background:radial-gradient(ellipse at 78% 18%,#3E2FA3 0%,#0B0A14 58%)}
#ak-root .s.g2{background:radial-gradient(ellipse at 22% 85%,#3A2C9A 0%,#0B0A14 55%)}
#ak-root .s.g3{background:radial-gradient(ellipse at 55% 50%,#33278A 0%,#0B0A14 62%)}
#ak-root .w{width:100%;max-width:1240px;margin:0 auto;display:flex;flex-direction:column;gap:clamp(24px,4vw,44px)}
#ak-root h1{font-size:clamp(40px,7vw,96px);font-weight:800;line-height:1.05;letter-spacing:-.04em}
#ak-root h2{font-size:clamp(32px,5vw,68px);font-weight:800;line-height:1.08;letter-spacing:-.035em}
#ak-root h3{font-size:clamp(22px,2.6vw,34px);font-weight:700;line-height:1.2;letter-spacing:-.01em}
#ak-root .dim{color:var(--mute)}
#ak-root .lead{font-size:clamp(18px,2vw,26px);line-height:1.4;color:var(--soft)}
#ak-root .note{font-size:clamp(18px,2vw,26px);font-weight:600;line-height:1.35}
#ak-root .small{font-size:clamp(14px,1.4vw,18px);color:var(--mute);line-height:1.4}
#ak-root .pill{align-self:flex-start;font-size:clamp(13px,1.3vw,17px);font-weight:600;padding:6px 16px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.06)}
#ak-root .card{background:var(--card);border:1px solid var(--line);border-radius:28px;padding:clamp(22px,3vw,40px);display:flex;flex-direction:column;gap:10px}
#ak-root .hot{background:linear-gradient(140deg,#4A3AB8 0%,#241D63 100%);border-color:rgba(169,155,255,.45)}
#ak-root .eb{font-size:clamp(14px,1.4vw,18px);font-weight:600;color:var(--acc)}
#ak-root .hot .eb{color:#DCD6FF}
#ak-root .tx{font-size:clamp(16px,1.8vw,24px);line-height:1.4;color:var(--soft)}
#ak-root .hot .tx{color:#E6E1FF}
#ak-root .num{font-size:clamp(28px,3.4vw,44px);font-weight:800;color:var(--acc)}
#ak-root .g{display:grid;gap:clamp(12px,2vw,24px)}
#ak-root .c2{grid-template-columns:repeat(2,minmax(0,1fr))}
#ak-root .c3{grid-template-columns:repeat(3,minmax(0,1fr))}
#ak-root .c4{grid-template-columns:repeat(4,minmax(0,1fr))}
#ak-root .flow{display:flex;flex-direction:column;gap:12px}
#ak-root .fr{display:grid;grid-template-columns:minmax(150px,320px) 1fr;align-items:center;gap:16px;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px 28px}
#ak-root .fr .k{font-size:clamp(18px,2vw,26px);font-weight:700}
#ak-root .fr .k span{color:var(--acc)}
#ak-root .fr .v{font-size:clamp(16px,1.8vw,24px);color:var(--soft)}
#ak-root .fr.hot .k span{color:#fff}
#ak-root .fr.hot .v{color:#E6E1FF}
#ak-root .types{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2.4vw,32px)}
#ak-root .type{display:flex;flex-direction:column;gap:14px}
#ak-root .type .lbl{border-radius:18px;padding:14px 20px;font-weight:700;font-size:clamp(15px,1.5vw,19px);color:var(--acc);background:var(--card);border:1px solid var(--line)}
#ak-root .type .lbl.hot{color:#DCD6FF}
#ak-root .vids{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#ak-root .vid{display:flex;flex-direction:column;gap:6px}
#ak-root .vid video{width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:18px;border:1px solid rgba(255,255,255,.16);background:#000;display:block}
#ak-root .cap{font-size:clamp(14px,1.4vw,18px);font-weight:700}
#ak-root .sub{font-size:clamp(13px,1.2vw,16px);color:var(--mute)}
#ak-root .day{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1.1fr);gap:clamp(20px,4vw,56px);align-items:center}
#ak-root .phone{width:clamp(230px,24vw,330px);aspect-ratio:380/826;border-radius:44px;border:8px solid #26233A;background:#000;overflow:hidden;box-shadow:0 30px 120px rgba(90,72,220,.35)}
#ak-root .phone video{width:100%;height:100%;object-fit:cover;display:block}
#ak-root .collage{width:100%;border-radius:20px;display:block}
#ak-root .cta-arrow{font-size:clamp(22px,2.6vw,34px);font-weight:800;color:var(--acc)}
#ak-root .bn{font-size:clamp(34px,4.6vw,64px);font-weight:800;letter-spacing:-.03em;line-height:1;white-space:nowrap}
#ak-root .bl{font-size:clamp(15px,1.6vw,22px);color:var(--soft)}
#ak-root .hot .bl{color:#E6E1FF}
#ak-root .dashw{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,72px);align-items:center}
#ak-root .dash{background:linear-gradient(160deg,rgba(90,72,200,.35) 0%,rgba(255,255,255,.04) 100%);border:1px solid rgba(255,255,255,.16);border-radius:32px;padding:clamp(18px,2.6vw,32px);display:flex;flex-direction:column;gap:14px}
#ak-root .tile{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:14px 20px;display:flex;flex-direction:column;gap:4px}
#ak-root .tile.hot{background:linear-gradient(140deg,#5A48D0 0%,#2E2580 100%)}
#ak-root .tl{font-size:14px;color:var(--mute)}
#ak-root .tile.hot .tl{color:#DCD6FF}
#ak-root .tv{font-size:clamp(24px,2.8vw,36px);font-weight:800}
#ak-root .bar{display:grid;grid-template-columns:minmax(0,1.4fr) 1fr auto;gap:12px;align-items:center;font-size:14px;color:var(--soft)}
#ak-root .bar b{color:var(--ink)}
#ak-root .track{height:8px;border-radius:6px;background:rgba(255,255,255,.1)}
#ak-root .fill{height:8px;border-radius:6px;background:linear-gradient(90deg,#6F8CFF 0%,#A99BFF 100%)}
#ak-root ul.ticks{font-size:clamp(18px,2vw,26px);line-height:1.35;color:var(--soft);padding-left:28px;display:flex;flex-direction:column;gap:14px}
#ak-root .hot ul.ticks{color:#F1EEFF}
#ak-root .tl2{background:var(--card);border:1px solid var(--line);border-radius:28px;padding:clamp(24px,4vw,52px);display:flex;flex-direction:column;gap:clamp(24px,3vw,44px)}
#ak-root .ln{display:grid;grid-template-columns:minmax(120px,280px) 1fr;align-items:center;gap:16px}
#ak-root .lb{font-size:clamp(16px,1.8vw,24px);font-weight:700}
#ak-root .dots{display:flex;justify-content:space-between}
#ak-root .dot{width:18px;height:18px;border-radius:50%;background:#6E6A84}
#ak-root .sys{height:18px;border-radius:12px;background:linear-gradient(90deg,#6F8CFF 0%,#A99BFF 100%)}
#ak-root .offer{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(16px,2vw,28px)}
#ak-root .price{font-size:clamp(52px,7vw,96px);font-weight:800;letter-spacing:-.04em;line-height:1;white-space:nowrap}
#ak-root .li{display:flex;align-items:center;gap:20px;padding:16px 24px;border-top:1px solid rgba(255,255,255,.1)}
#ak-root .li:first-child{border-top:none}
#ak-root .li .n{font-size:clamp(14px,1.4vw,18px);font-weight:700;color:var(--acc);width:30px;flex:none}
#ak-root .li .t{font-size:clamp(18px,2.2vw,30px);font-weight:700}
#ak-root .li.on{background:linear-gradient(90deg,rgba(90,72,208,.55) 0%,rgba(90,72,208,0) 100%)}
#ak-root .chain{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:14px;align-items:center}
#ak-root .chain .card{align-items:center;text-align:center;padding:clamp(20px,3vw,44px) 12px}
#ak-root .cn{font-size:clamp(28px,4.4vw,64px);font-weight:800;letter-spacing:-.03em;line-height:1;white-space:nowrap}
#ak-root .cl{font-size:clamp(14px,1.5vw,20px);color:var(--soft)}
#ak-root .hot .cl{color:#E6E1FF}
#ak-root .arr{color:var(--acc);font-size:32px;font-weight:700}
#ak-root .btn{align-self:flex-start;display:inline-block;background:linear-gradient(140deg,#6A57E8 0%,#3B2FA6 100%);color:#fff;font-weight:700;font-size:clamp(18px,2vw,24px);padding:20px 36px;border-radius:999px;box-shadow:0 18px 50px rgba(90,72,220,.45)}
#ak-root .rise{opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s ease}
#ak-root .rise.in{opacity:1;transform:none}
@media (max-width:860px){
 #ak-root .s{min-height:0;padding:64px 16px}
 #ak-root .c2,#ak-root .c3,#ak-root .types,#ak-root .offer,#ak-root .dashw{grid-template-columns:1fr}
 #ak-root .c4{grid-template-columns:repeat(2,minmax(0,1fr))}
 #ak-root .fr{grid-template-columns:1fr;gap:4px;padding:14px 18px}
 #ak-root .day{grid-template-columns:1fr;justify-items:center;text-align:left}
 #ak-root .day > div:first-child{justify-self:stretch}
 #ak-root .chain{grid-template-columns:1fr}
 #ak-root .chain .arr{transform:rotate(90deg);justify-self:center;font-size:24px}
 #ak-root .ln{grid-template-columns:1fr}
 #ak-root .li{padding:12px 16px}
}
`;

  function vid(name, cap, sub) {
    return '<div class="vid"><video src="' + M + name + '.mp4" poster="' + M + name + '.jpg" controls playsinline preload="none"></video>' +
      '<p class="cap">' + cap + '</p><p class="sub">' + sub + '</p></div>';
  }

  var html = `
<section class="s"><div class="w rise">
 <p class="pill">Как растут эксперты</p>
 <h1>Откуда сегодня эксперту брать <span class="dim">новых клиентов?</span></h1>
 <div class="g c2">
  <div class="card"><p class="eb">Путь 1</p><h3>Платный трафик</h3><p class="tx">Дорого, окупаемость под вопросом (если говорить про СНГ)</p></div>
  <div class="card"><p class="eb">Путь 2</p><h3>Контент</h3><p class="tx">Бесплатные охваты, люди приходят сами</p></div>
 </div>
 <p class="note">→ Контент сейчас главный рычаг роста</p>
</div></section>

<section class="s g2"><div class="w rise">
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
</div></section>

<section class="s g3"><div class="w rise">
 <h1>Вы знаете, что нужно делать. <span class="dim">Просто на это нет времени</span></h1>
 <p class="note">→ Мы сделали систему, которая снимает этот выбор</p>
</div></section>

<section class="s"><div class="w rise">
 <p class="pill">Наше решение</p>
 <h1>Система контента, которая <span class="dim">без вашего времени приносит деньги</span></h1>
 <p class="lead">Считаем не просмотры, а окупаемость</p>
</div></section>

<section class="s g2"><div class="w rise">
 <h2>Как это работает. <span class="dim">Путь от ролика до денег</span></h2>
 <div class="flow">
  <div class="fr"><p class="k"><span>01</span> Контент</p><p class="v">Reels и карусели каждый день</p></div>
  <div class="fr"><p class="k"><span>02</span> Захват</p><p class="v">Кодовое слово в комментариях</p></div>
  <div class="fr"><p class="k"><span>03</span> Воронка</p><p class="v">Бот и прогрев</p></div>
  <div class="fr"><p class="k"><span>04</span> Продукт</p><p class="v">Мини-продукт за 1–3 тыс. ₽</p></div>
  <div class="fr hot"><p class="k"><span>05</span> Деньги</p><p class="v">Продажи и база для основного продукта</p></div>
 </div>
 <p class="note">→ Ваше время на это не тратится</p>
</div></section>

<section class="s"><div class="w rise">
 <p class="pill">Шаг 1</p>
 <h2>Разбираемся с воронкой <span class="dim">и продуктом</span></h2>
 <div class="g c2">
  <div class="card"><p class="eb">Если воронка уже есть</p><h3>Анализируем и докручиваем</h3><p class="tx">Находим, где теряются люди, и чиним</p></div>
  <div class="card hot"><p class="eb">Если воронки нет</p><h3>Создаём с нуля</h3><p class="tx">Мини-продукт за 1–3 тыс. ₽, бот и прогрев</p></div>
 </div>
 <p class="note">→ Простая первая покупка ведёт к основному продукту</p>
</div></section>

<section class="s g2"><div class="w rise">
 <p class="pill">Шаг 2</p>
 <h2>Делаем и выкладываем <span class="dim">контент на месяц</span></h2>
 <div class="g c2">
  <div class="card"><h3>Контент-план</h3></div>
  <div class="card"><h3>Сценарии и производство</h3></div>
  <div class="card"><h3>Публикации</h3><p class="tx">Сначала в пробные Reels. Залетел, переносим в ленту</p></div>
  <div class="card hot"><h3>Кодовое слово и воронка</h3></div>
 </div>
 <p class="note">→ От вас только экспертиза и согласование</p>
</div></section>

<section class="s g3"><div class="w rise">
 <p class="pill">Примеры · 3 типа контента</p>
 <h2>Контент, после которого пишут, <span class="dim">а не только лайкают</span></h2>
 <div class="types">
  <div class="type"><p class="lbl">01 · Мультики</p><div class="vids">${vid('overbuk', 'Овербукинг', '61 500 просмотров')}${vid('zaezd', 'Заселение', '3 600 просмотров')}</div></div>
  <div class="type"><p class="lbl">02 · Аватар</p><div class="vids">${vid('dva-klika', 'Турагент в 2 клика', 'Аватар эксперта')}${vid('turvizor', 'Где смотреть цены', '2 500 просмотров')}</div></div>
  <div class="type"><p class="lbl hot">03 · Нарезка + голос</p><div class="vids">${vid('vtornik', 'Вторник', 'Нарезка + голос')}${vid('thai', 'Таиланд зимой', 'Нарезка + голос')}</div></div>
 </div>
</div></section>

<section class="s"><div class="w rise">
 <div class="day">
  <div style="display:flex;flex-direction:column;gap:28px">
   <p class="pill">Кейс · один день Алины</p>
   <h2>Так выглядит Instagram, <span class="dim">когда система работает</span></h2>
   <p class="cta-arrow">Смотрите запись →</p>
  </div>
  <div class="phone"><video src="${M}notif.mp4" poster="${M}notif.jpg" autoplay muted loop playsinline preload="auto"></video></div>
  <img class="collage" src="${M}collage.jpg" alt="Счётчик уведомлений Instagram в течение дня" loading="lazy">
 </div>
</div></section>

<section class="s"><div class="w rise">
 <p class="pill">Кейс · турагент Алина</p>
 <h2>14 Reels за 5 дней. <span class="dim">Вот что получилось</span></h2>
 <div class="g c4">
  <div class="card hot"><p class="bn">225 000</p><p class="bl">просмотров</p></div>
  <div class="card"><p class="bn">3 194</p><p class="bl">кодовых слова</p></div>
  <div class="card"><p class="bn">+2 025</p><p class="bl">подписчиков</p></div>
  <div class="card"><p class="bn">350</p><p class="bl">человек в базе бота</p></div>
 </div>
 <p class="note">→ Всё сделала система</p>
</div></section>

<section class="s g2"><div class="w rise">
 <div class="dashw">
  <div style="display:flex;flex-direction:column;gap:24px">
   <p class="pill">Дашборд</p>
   <h2>Понедельник, 10 утра. <span class="dim">Открываете дашборд</span></h2>
   <p class="note">→ Вы ничего не снимали. Оплаты пришли сами</p>
   <p class="small">Пример интерфейса, цифры условные</p>
  </div>
  <div class="dash">
   <div style="display:flex;justify-content:space-between;align-items:center"><p style="font-size:18px;font-weight:700">Дашборд системы</p><p class="pill">Сб–Вс</p></div>
   <div class="g c2">
    <div class="tile"><p class="tl">Роликов</p><p class="tv">6</p></div>
    <div class="tile"><p class="tl">Лиды</p><p class="tv">140</p></div>
    <div class="tile"><p class="tl">Покупки</p><p class="tv">8</p></div>
    <div class="tile hot"><p class="tl">Выручка</p><p class="tv">15 920 ₽</p></div>
   </div>
   <div class="tile" style="gap:12px">
    <p class="tl">Топ роликов по деньгам</p>
    <div class="bar"><span>«3 ошибки в продажах»</span><div class="track"><div class="fill" style="width:90%"></div></div><b>7 960 ₽</b></div>
    <div class="bar"><span>«Как я нашёл учеников»</span><div class="track"><div class="fill" style="width:48%"></div></div><b>3 980 ₽</b></div>
    <div class="bar"><span>Карусель «Чек-лист»</span><div class="track"><div class="fill" style="width:26%"></div></div><b>1 990 ₽</b></div>
   </div>
  </div>
 </div>
</div></section>

<section class="s"><div class="w rise">
 <h2>Другие продают вам просмотры. <span class="dim">Мы продаём систему, которая окупает себя</span></h2>
 <div class="g c2">
  <div class="card"><h3 class="dim">Обычно продают</h3><ul class="ticks"><li>Подписчиков</li><li>Охваты</li><li>Скрины статистики</li></ul></div>
  <div class="card hot"><h3>Мы даём</h3><ul class="ticks"><li>Окупаемость с первых продаж</li><li>Растущую базу клиентов</li><li>Ноль вашего времени</li></ul></div>
 </div>
</div></section>

<section class="s g3"><div class="w rise">
 <h2>Живой контент никуда не уходит. <span class="dim">Теперь вы снимаете его без напряга</span></h2>
 <div class="tl2">
  <div class="ln"><p class="lb">Ваш живой контент</p><div class="dots"><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i></div></div>
  <div class="ln"><p class="lb">Система</p><div class="sys"></div></div>
 </div>
 <p class="note">→ Пропустили неделю, ничего не встало</p>
</div></section>

<section class="s g2"><div class="w rise">
 <h2>Запускаем систему. <span class="dim">Что входит каждый месяц</span></h2>
 <div class="offer">
  <div class="card hot" style="justify-content:center;gap:16px">
   <p class="eb">Стоимость</p>
   <p class="price">${P.price}</p>
   <p class="tx" style="font-weight:600">${P.usd ? P.usd + ' ' : ''}в месяц, всё под ключ</p>
  </div>
  <div class="card" style="padding:8px 0;gap:0">
   <div class="li"><p class="n">01</p><p class="t">Анализ аудитории и конкурентов</p></div>
   <div class="li"><p class="n">02</p><p class="t">Мини-продукт для первой покупки</p></div>
   <div class="li"><p class="n">03</p><p class="t">Воронка: кодовое слово и бот</p></div>
   <div class="li on"><p class="n">04</p><p class="t">30+ Reels + 30 каруселей</p></div>
   <div class="li"><p class="n">05</p><p class="t">Выкладка в пробные, залёты в ленту</p></div>
   <div class="li"><p class="n">06</p><p class="t">Дашборд с лидами и выручкой</p></div>
  </div>
 </div>
 <p class="small">Гарантируем 30 Reels и 30 каруселей. Скорее всего сделаем больше, чтобы больше протестировать и быстрее выйти на нужный результат</p>
</div></section>

<section class="s g3"><div class="w rise">
 <p class="pill">Расчёт</p>
 <h2>Система окупается <span class="dim">за 30 продаж</span></h2>
 <div class="chain">
  <div class="card"><p class="cn">200 000</p><p class="cl">просмотров за месяц</p></div><span class="arr">→</span>
  <div class="card"><p class="cn">600</p><p class="cl">человек в боте</p></div><span class="arr">→</span>
  <div class="card"><p class="cn">30</p><p class="cl">продаж по ${P.sale}</p></div><span class="arr">→</span>
  <div class="card hot"><p class="cn">${P.total}</p><p class="cl">месяц окупился</p></div>
 </div>
 <p class="note">→ Это около 6 700 просмотров на ролик. Виральность не нужна</p>
 <p class="small">Цифры для ориентира, не гарантия результата</p>
</div></section>

<section class="s"><div class="w rise">
 <h1>Запустим систему <span class="dim">для вас?</span></h1>
 <p class="lead">Напишите, разберём вашу воронку и посчитаем окупаемость</p>
 <a class="btn" href="${TG}" target="_blank" rel="noopener">Написать в Telegram</a>
</div></section>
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
    root.innerHTML = html;
    document.title = 'Контент-система для экспертов · AK|MEDIA';

    // плавное появление блоков; проверяем по прокрутке, чтобы при быстром скролле ничего не осталось невидимым
    var els = Array.prototype.slice.call(root.querySelectorAll('.rise'));
    var reveal = function () {
      var vh = window.innerHeight || 800;
      els = els.filter(function (e) {
        var r = e.getBoundingClientRect();
        if (r.top < vh * 0.92) { e.classList.add('in'); return false; }
        return true;
      });
      if (!els.length) { window.removeEventListener('scroll', reveal); window.removeEventListener('resize', reveal); }
    };
    window.addEventListener('scroll', reveal, { passive: true });
    window.addEventListener('resize', reveal);
    reveal(); setTimeout(reveal, 300);

    // одна видеопримера за раз: включили новое — остальные на паузу
    var vs = root.querySelectorAll('.vid video');
    vs.forEach(function (v) { v.addEventListener('play', function () { vs.forEach(function (o) { if (o !== v) o.pause(); }); }); });

    // запись уведомлений: автостарт, когда видна
    var n = root.querySelector('.phone video');
    if (n) {
      n.muted = true;
      var tryPlay = function () { var p = n.play(); if (p && p.catch) p.catch(function () {}); };
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) tryPlay(); }); }, { threshold: .3 }).observe(n);
      } else tryPlay();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
