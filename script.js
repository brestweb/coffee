/* NOCTURNE BREW — общий код: данные меню + сайт.
   admin.html тоже подключает этот файл ради NB.DEFAULT_MENU и утилит. */
(() => {
  'use strict';

  const photo = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

  const CATEGORIES = [
    { id: 'classic', name: 'Классика' },
    { id: 'raf', name: 'Авторские Рафы' },
    { id: 'ice', name: 'Айс-кофе' },
    { id: 'elixir', name: 'Эликсиры и Матча' }
  ];

  const DEFAULT_MENU = [
    { id: 'espresso', cat: 'classic', name: 'Эспрессо Ноктюрн', desc: 'Плотный шот на смеси Бразилии и Эфиопии: тёмный шоколад, орех и долгое послевкусие.', comp: 'Эспрессо-смесь Nocturne 18 г', vol: 40, price: 4.5, available: true, img: photo('1610889556528-9a770e32642f') },
    { id: 'americano', cat: 'classic', name: 'Американо', desc: 'Двойной эспрессо, раскрытый горячей водой. Чистый вкус без лишнего.', comp: 'Двойной эспрессо, вода', vol: 250, price: 5, available: true, img: photo('1521302080334-4bebac2763a6') },
    { id: 'cappuccino', cat: 'classic', name: 'Капучино', desc: 'Классика с бархатной микропеной и плотной кофейной основой.', comp: 'Эспрессо, молоко 3,2%', vol: 300, price: 6.5, available: true, img: photo('1572442388796-11668a67e53d') },
    { id: 'flat-white', cat: 'classic', name: 'Флэт уайт', desc: 'Двойной ристретто и тонкий слой молока — для тех, кто любит яркий кофейный акцент.', comp: 'Двойной ристретто, молоко 3,2%', vol: 200, price: 7, available: true, img: photo('1497636577773-f1231844b336') },
    { id: 'latte', cat: 'classic', name: 'Латте', desc: 'Мягкий и молочный, с лёгкой карамельной сладостью обжарки.', comp: 'Эспрессо, молоко 3,2%', vol: 400, price: 7, available: true, img: photo('1570968915860-54d5c301fa9f') },

    { id: 'raf-raspberry', cat: 'raf', name: 'Малиновый Раф', desc: 'Сливочный раф с пюре свежей малины и щепоткой ванили. Сладкий, с ягодной кислинкой и очень нежный.', comp: 'Эспрессо, сливки 10%, малиновое пюре, ваниль', vol: 350, price: 9.5, available: true, img: photo('1600718374662-0483d2b9da44') },
    { id: 'raf-lavender', cat: 'raf', name: 'Лавандовый Раф', desc: 'Цветочный сироп собственной варки и взбитые сливки. Спокойный вечерний вкус.', comp: 'Эспрессо, сливки 10%, лавандовый сироп', vol: 350, price: 9, available: true, img: photo('1534778101976-62847782c213') },
    { id: 'raf-caramel', cat: 'raf', name: 'Раф Солёная карамель', desc: 'Домашняя карамель с морской солью — тёплый и обволакивающий.', comp: 'Эспрессо, сливки 10%, карамель, морская соль', vol: 350, price: 9, available: true, img: photo('1485808191679-5f86510681a2') },
    { id: 'raf-halva', cat: 'raf', name: 'Раф Халва', desc: 'Подсолнечная халва, взбитая со сливками. Вкус из детства, но взрослый.', comp: 'Эспрессо, сливки 10%, халва, тростниковый сахар', vol: 350, price: 9.5, available: false, img: photo('1462917882517-e150004895fa') },
    { id: 'raf-mocha', cat: 'raf', name: 'Раф Мокко-Ночь', desc: 'Горький шоколад 70% и щепоть какао сверху. Самый тёмный раф в меню.', comp: 'Эспрессо, сливки 10%, шоколад 70%, какао', vol: 350, price: 9.5, available: true, img: photo('1557006021-b85faa2bc5e2') },

    { id: 'citrus-espresso', cat: 'ice', name: 'Цитрус Эспрессо', desc: 'Двойной эспрессо поверх апельсинового фреша и льда. Яркий, бодрящий, с горчинкой цедры.', comp: 'Эспрессо, апельсиновый фреш, лёд, цедра', vol: 300, price: 8.5, available: true, img: photo('1461023058943-07fcbe16d735') },
    { id: 'cold-brew', cat: 'ice', name: 'Колд-Брю', desc: '18 часов холодной экстракции: мягкий, шоколадный и почти без кислотности.', comp: 'Колумбия Уила, холодная вода, лёд', vol: 350, price: 8, available: true, img: photo('1499961024600-ad094db305cc') },
    { id: 'iced-latte', cat: 'ice', name: 'Айс латте Ваниль', desc: 'Молоко, лёд и эспрессо слоями, с мадагаскарской ванилью.', comp: 'Эспрессо, молоко, ванильный сироп, лёд', vol: 400, price: 8, available: true, img: photo('1592663527359-cf6642f54cff') },
    { id: 'cherry-tonic', cat: 'ice', name: 'Вишнёвый эспрессо-тоник', desc: 'Тоник, вишнёвый сироп и шот эспрессо — игристый и терпкий.', comp: 'Эспрессо, тоник, вишня, лайм, лёд', vol: 350, price: 8.5, available: true, img: photo('1563227812-0ea4c22e6cc8') },
    { id: 'frappe-mocha', cat: 'ice', name: 'Фраппе Мокко', desc: 'Взбитый ледяной кофе с шоколадом и сливочной шапкой.', comp: 'Эспрессо, молоко, шоколад, сливки, лёд', vol: 400, price: 9.5, available: true, img: photo('1541658016709-82535e94bc69') },

    { id: 'matcha-yuzu', cat: 'elixir', name: 'Матча-Юдзу', desc: 'Церемониальная матча, японский юдзу и свежая мята на льду. Зелёная прохлада для жаркой ночи.', comp: 'Матча, юдзу, мята, тоник, лёд', vol: 350, price: 9.5, available: true, img: photo('1515823064-d6e0c04616a7') },
    { id: 'matcha-latte', cat: 'elixir', name: 'Матча латте', desc: 'Матча, взбитая вручную бамбуковым венчиком, с овсяным молоком.', comp: 'Матча, овсяное молоко', vol: 350, price: 8.5, available: true, img: photo('1536256263959-770b48d82b0a') },
    { id: 'berry-elixir', cat: 'elixir', name: 'Ягодный эликсир', desc: 'Клубника, малина и лайм с газированной водой. Без кофеина.', comp: 'Клубника, малина, лайм, содовая, лёд', vol: 400, price: 7.5, available: true, img: photo('1497534446932-c925b458314e') },
    { id: 'mint-lemonade', cat: 'elixir', name: 'Мятный лимонад', desc: 'Лимон, лайм и свежая мята. Холодный глоток ночного воздуха.', comp: 'Лимон, лайм, мята, тростниковый сахар, содовая', vol: 400, price: 7, available: true, img: photo('1621263764928-df1444c5e859') },
    { id: 'cocoa', cat: 'elixir', name: 'Какао Полночь', desc: 'Густой бельгийский шоколад на молоке, маршмеллоу — по желанию.', comp: 'Бельгийский шоколад, молоко, какао', vol: 300, price: 7.5, available: true, img: photo('1542990253-0d0f5be5f0ed') }
  ];

  const clone = v => JSON.parse(JSON.stringify(v));
  const formatPrice = p => Number(p).toFixed(2).replace('.', ',') + ' BYN';
  const safeUrl = (u, fallback) => {
    try { const url = new URL(u); return url.protocol === 'https:' ? url.href : fallback; } catch { return fallback; }
  };
  const sized = (u, w) => {
    try { const url = new URL(u); if (url.hostname === 'images.unsplash.com') url.searchParams.set('w', w); return url.href; } catch { return u; }
  };

  /* Приводим данные из KV к ожидаемому виду; неизвестные поля отбрасываем */
  function normalize(items) {
    const defaults = new Map(DEFAULT_MENU.map(d => [d.id, d]));
    const catIds = new Set(CATEGORIES.map(c => c.id));
    const out = [];
    for (const it of items) {
      if (!it || typeof it.id !== 'string') continue;
      const d = defaults.get(it.id) || {};
      out.push({
        id: it.id,
        cat: catIds.has(it.cat) ? it.cat : (d.cat || 'classic'),
        name: String(it.name ?? d.name ?? '').slice(0, 60),
        desc: String(it.desc ?? d.desc ?? '').slice(0, 240),
        comp: String(it.comp ?? d.comp ?? '').slice(0, 200),
        vol: Number.isFinite(+it.vol) ? Math.round(+it.vol) : (d.vol || 0),
        price: Number.isFinite(+it.price) ? +it.price : (d.price || 0),
        available: typeof it.available === 'boolean' ? it.available : true,
        img: safeUrl(it.img, d.img || '')
      });
    }
    return out.length ? out : clone(DEFAULT_MENU);
  }

  async function loadMenu() {
    try {
      const r = await fetch('/api/menu', { cache: 'no-store', headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const data = await r.json();
      if (Array.isArray(data.items) && data.items.length) return { items: normalize(data.items), source: 'kv' };
    } catch (e) { /* без API (локально или до подключения KV) работаем на стандартном меню */ }
    return { items: clone(DEFAULT_MENU), source: 'default' };
  }

  window.NB = { CATEGORIES, DEFAULT_MENU, clone, formatPrice, safeUrl, sized, normalize, loadMenu };

  if (document.body.dataset.page === 'site') initSite();

  /* ====================================================================== */
  function initSite() {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

    /* Флагманы: id напитка из меню + ингредиенты, которые летают вокруг.
       Формат ингредиента: [тип, x%, y%, размер, глубина(0.3–1.2)] */
    const FLAGSHIPS = [
      { id: 'raf-raspberry', tag: 'Авторский раф', stage: '#1b0a0f', floaters: [
        ['raspberry', -6, 14, 1.15, 1.1], ['raspberry', 96, 8, .75, .55], ['raspberry', 104, 56, 1.3, 1.2], ['raspberry', -12, 66, .85, .7],
        ['raspberry', 76, 98, .7, .45], ['mint', 18, -6, .8, .6], ['mint', 88, 84, .95, 1], ['raspberry', 24, 102, 1, .9] ] },
      { id: 'citrus-espresso', tag: 'Айс-кофе', stage: '#1a1008', floaters: [
        ['orange', -10, 18, 1.35, 1.1], ['orange', 100, 12, 1, .7], ['orange', 106, 64, 1.45, 1.2], ['bean', -6, 70, .6, .8],
        ['bean', 82, 100, .55, .5], ['orange', 20, 104, .9, .6], ['bean', 70, -6, .5, .45], ['bean', -14, 44, .45, .4] ] },
      { id: 'matcha-yuzu', tag: 'Эликсир', stage: '#0a1410', floaters: [
        ['mint', -8, 16, 1.1, 1.1], ['ice', 100, 10, 1.05, .7], ['mint', 106, 58, 1.2, 1.2], ['ice', -12, 66, 1.2, .9],
        ['mint', 80, 100, .8, .5], ['ice', 24, 104, .85, .6], ['mint', 64, -6, .7, .45], ['ice', 108, 92, .6, .4] ] },
      { id: 'cold-brew', tag: 'Холодная экстракция', stage: '#0f0b08', floaters: [
        ['bean', -8, 16, .9, 1.1], ['ice', 100, 12, 1.15, .8], ['bean', 106, 60, 1, 1.2], ['ice', -12, 68, 1.05, .9],
        ['bean', 80, 100, .65, .5], ['bean', 22, 104, .8, .7], ['bean', 66, -6, .55, .45], ['ice', 108, 92, .65, .4], ['bean', -16, 40, .5, .4] ] }
    ];

    const track = document.getElementById('heroTrack');
    const dashes = document.getElementById('dashes');
    const hero = document.querySelector('.hero');
    let slides = [], cur = 0, timer = null, menuItems = [];

    function buildHero(items) {
      const byId = new Map(items.map(i => [i.id, i]));
      track.textContent = ''; dashes.textContent = ''; slides = [];
      FLAGSHIPS.forEach((f, k) => {
        const d = byId.get(f.id) || DEFAULT_MENU.find(x => x.id === f.id);
        const s = el('article', 'slide' + (k === cur ? ' is-on' : ''));
        s.style.setProperty('--stage', f.stage);
        s.setAttribute('aria-roledescription', 'слайд');
        s.setAttribute('aria-label', `${k + 1} из ${FLAGSHIPS.length}: ${d.name}`);
        if (k !== cur) s.setAttribute('aria-hidden', 'true');

        const copy = el('div', 'slide-copy');
        copy.append(el('p', 'pill', f.tag));
        const h = el(k === 0 ? 'h1' : 'h2', 'head', d.name);
        copy.append(h, el('p', 'body', d.desc));
        const btns = el('div', 'btns');
        const b = el('button', 'btn fill', 'Полное меню'); b.type = 'button'; b.dataset.openMenu = '';
        btns.append(b); copy.append(btns);

        const vis = el('div', 'slide-visual');
        const frame = el('div', 'frame');
        const img = new Image();
        img.src = NB.sized(d.img, 1100); img.alt = d.name; img.width = 900; img.height = 1125;
        img.decoding = 'async'; if (k) img.loading = 'lazy'; else img.fetchPriority = 'high';
        frame.append(img);
        const fl = el('div', 'floaters'); fl.setAttribute('aria-hidden', 'true');
        f.floaters.forEach(([type, x, y, size, depth], i) => {
          const o = el('span', 'fl fl-' + type);
          o.style.cssText = `--x:${x}%;--y:${y}%;--xn:${x};--yn:${y};--s:${size};--d:${depth};--i:${i};--dur:${(5.5 + (i * 1.37) % 3.2).toFixed(2)}s;--rot:${((i * 47) % 70) - 35}deg`;
          if (depth < .6) o.classList.add('far');
          if (depth >= .9) o.classList.add('near');
          const par = el('span', 'fl-par'), inn = el('span', 'fl-in');
          inn.innerHTML = `<svg viewBox="0 0 100 100"><use href="#ing-${type === 'orange' ? 'orange' : type}"/></svg>`;
          par.append(inn); o.append(par); fl.append(o);
        });
        vis.append(frame, fl);
        s.append(vis, copy);
        track.append(s); slides.push(s);

        const dash = el('button', 'dash' + (k === cur ? ' is-on' : ''));
        dash.type = 'button'; dash.setAttribute('role', 'tab');
        dash.setAttribute('aria-label', d.name); dash.setAttribute('aria-selected', String(k === cur));
        dash.addEventListener('click', () => { go(k); schedule(); });
        dashes.append(dash);
      });
      hero.style.setProperty('--stage', FLAGSHIPS[cur].stage);
    }

    function go(next) {
      next = (next + slides.length) % slides.length;
      if (next === cur) return;
      slides[cur].classList.remove('is-on'); slides[cur].setAttribute('aria-hidden', 'true');
      slides[next].classList.add('is-on'); slides[next].removeAttribute('aria-hidden');
      [...dashes.children].forEach((d, k) => { d.classList.toggle('is-on', k === next); d.setAttribute('aria-selected', String(k === next)); });
      hero.style.setProperty('--stage', FLAGSHIPS[next].stage);
      cur = next;
    }

    let paused = false;
    function schedule() {
      clearTimeout(timer);
      if (reduce || paused) return;
      timer = setTimeout(() => { go(cur + 1); schedule(); }, 6500);
    }
    const setPaused = v => { paused = v; schedule(); };

    document.getElementById('next').addEventListener('click', () => { go(cur + 1); schedule(); });
    document.getElementById('prev').addEventListener('click', () => { go(cur - 1); schedule(); });
    hero.addEventListener('focusin', () => setPaused(true));
    hero.addEventListener('focusout', () => setPaused(false));
    document.addEventListener('visibilitychange', () => setPaused(document.hidden));
    new IntersectionObserver(([e]) => setPaused(!e.isIntersecting), { threshold: .35 }).observe(hero);

    /* свайп влево/вправо на телефоне; вертикальную прокрутку не трогаем */
    let tx = 0, ty = 0, tt = 0;
    hero.addEventListener('touchstart', e => { const p = e.touches[0]; tx = p.clientX; ty = p.clientY; tt = Date.now(); }, { passive: true });
    hero.addEventListener('touchend', e => {
      const p = e.changedTouches[0], dx = p.clientX - tx, dy = p.clientY - ty;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3 && Date.now() - tt < 800) { go(cur + (dx < 0 ? 1 : -1)); schedule(); }
    }, { passive: true });

    /* параллакс ингредиентов за курсором */
    if (!reduce && matchMedia('(pointer: fine)').matches) {
      let raf = 0;
      hero.addEventListener('pointermove', e => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty('--px', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
          hero.style.setProperty('--py', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
        });
      });
      hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); });
    }

    addEventListener('keydown', e => {
      if (!menu.hidden) return;
      if (e.target.closest && e.target.closest('input,textarea')) return;
      if (e.key === 'ArrowRight') { go(cur + 1); schedule(); }
      if (e.key === 'ArrowLeft') { go(cur - 1); schedule(); }
    });

    /* ---------------- навигация ---------------- */
    const nav = document.getElementById('nav');
    const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    /* ---------------- полное меню ---------------- */
    const menu = document.getElementById('menu');
    const menuBody = document.getElementById('menuBody');
    const menuTabs = document.getElementById('menuTabs');
    let lastFocus = null;

    function buildMenu(items) {
      menuBody.textContent = ''; menuTabs.textContent = '';
      CATEGORIES.forEach(cat => {
        const list = items.filter(i => i.cat === cat.id);
        if (!list.length) return;
        const tab = el('a', 'tab', cat.name); tab.href = '#cat-' + cat.id;
        tab.addEventListener('click', e => {
          e.preventDefault();
          const target = document.getElementById('cat-' + cat.id);
          menuBody.scrollTo({ top: target.offsetTop - 8, behavior: reduce ? 'auto' : 'smooth' });
        });
        menuTabs.append(tab);

        const sec = el('section', 'cat'); sec.id = 'cat-' + cat.id; sec.dataset.cat = cat.id;
        sec.setAttribute('aria-labelledby', 'cat-title-' + cat.id);
        const h = el('h3', 'cat-title', cat.name); h.id = 'cat-title-' + cat.id;
        const ul = el('ul', 'cards');
        list.forEach(it => {
          const li = el('li', 'card' + (it.available ? '' : ' is-out'));
          const fig = el('div', 'card-img');
          const img = new Image(); img.src = NB.sized(it.img, 600); img.alt = it.name; img.loading = 'lazy'; img.decoding = 'async'; img.width = 600; img.height = 600;
          fig.append(img);
          const body = el('div', 'card-body');
          const top = el('div', 'card-top');
          top.append(el('h4', 'card-name', it.name), el('span', 'card-price', NB.formatPrice(it.price)));
          const meta = el('div', 'card-meta');
          meta.append(el('span', 'vol', it.vol + ' мл'));
          const st = el('span', 'status ' + (it.available ? 'on' : 'off'), it.available ? 'В наличии' : 'Нет в наличии');
          meta.append(st);
          body.append(top, el('p', 'card-desc', it.desc));
          const comp = el('p', 'card-comp'); comp.append(el('span', null, 'Состав: '), document.createTextNode(it.comp));
          body.append(comp, meta);
          li.append(fig, body); ul.append(li);
        });
        sec.append(h, ul); menuBody.append(sec);
      });

      /* подсветка активной категории при прокрутке */
      const tabs = [...menuTabs.children];
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) tabs.forEach(t => {
            const on = t.getAttribute('href') === '#' + en.target.id;
            t.classList.toggle('is-on', on);
            if (on) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
          });
        });
      }, { root: menuBody, rootMargin: '0px 0px -70% 0px' });
      menuBody.querySelectorAll('.cat').forEach(s => io.observe(s));
      if (tabs[0]) tabs[0].classList.add('is-on');
    }

    function openMenu() {
      if (!menu.hidden) return;
      lastFocus = document.activeElement;
      menu.hidden = false;
      document.documentElement.classList.add('lock');
      requestAnimationFrame(() => menu.classList.add('open'));
      setPaused(true);
      document.getElementById('menuClose').focus({ preventScroll: true });
      if (location.hash !== '#menu') history.pushState(null, '', '#menu');
    }
    function closeMenu(fromHistory) {
      if (menu.hidden) return;
      menu.classList.remove('open');
      document.documentElement.classList.remove('lock');
      setTimeout(() => { menu.hidden = true; }, reduce ? 0 : 320);
      setPaused(false);
      if (lastFocus) lastFocus.focus({ preventScroll: true });
      if (!fromHistory && location.hash === '#menu') history.back();
    }

    document.addEventListener('click', e => { if (e.target.closest('[data-open-menu]')) { e.preventDefault(); openMenu(); } });
    document.getElementById('menuClose').addEventListener('click', () => closeMenu());
    addEventListener('popstate', () => { if (location.hash === '#menu') openMenu(); else closeMenu(true); });
    menu.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeMenu(); return; }
      if (e.key !== 'Tab') return;
      const f = [...menu.querySelectorAll('a[href],button')].filter(n => n.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });

    /* ---------------- старт ---------------- */
    menuItems = clone(DEFAULT_MENU);
    buildHero(menuItems); buildMenu(menuItems); schedule();
    loadMenu().then(({ items, source }) => {
      if (source !== 'kv') return;
      menuItems = items;
      buildHero(items); buildMenu(items);
    });
    if (location.hash === '#menu') openMenu();
  }
})();
