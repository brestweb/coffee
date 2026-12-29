/* NOCTURNE BREW — мобильная админка управляющего */
(() => {
  'use strict';
  const { CATEGORIES, DEFAULT_MENU, clone, formatPrice, sized, loadMenu } = window.NB;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  let password = '';           // хранится только в памяти вкладки
  let items = [];
  let saved = '';              // снимок последнего сохранённого состояния
  let filterCat = 'all';
  let query = '';
  let uid = 0;

  /* ---------------- вход ---------------- */
  $('loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const pwd = $('password').value;
    const err = $('loginError');
    err.textContent = '';
    if (!pwd) { err.textContent = 'Введите пароль'; return; }
    const btn = $('loginBtn'); btn.disabled = true; btn.textContent = 'Проверяем…';
    try {
      const r = await fetch('/api/menu', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + pwd }, body: JSON.stringify({ action: 'verify' }) });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        err.textContent = r.status === 404 || r.status === 405
          ? 'API не найден. Загрузите проект на Cloudflare Pages вместе с папкой functions.'
          : (data.error || 'Ошибка входа');
        return;
      }
      password = pwd;
      $('password').value = '';
      await openEditor();
    } catch {
      err.textContent = 'Сервер недоступен. Проверьте подключение к интернету.';
    } finally {
      btn.disabled = false; btn.textContent = 'Войти';
    }
  });

  $('logout').addEventListener('click', () => {
    if (isDirty() && !confirm('Есть несохранённые изменения. Выйти без сохранения?')) return;
    password = ''; items = []; saved = '';
    $('editor').hidden = true; $('login').hidden = false; $('password').focus();
  });

  async function openEditor() {
    const { items: loaded, source } = await loadMenu();
    items = loaded; saved = JSON.stringify(items);
    $('sourceInfo').textContent = source === 'kv' ? 'Данные из базы COFFEE_KV' : 'Стандартное меню — ещё не сохранялось в базу';
    $('login').hidden = true; $('editor').hidden = false;
    buildFilters(); render(); updateBar();
    scrollTo(0, 0);
  }

  /* ---------------- фильтры ---------------- */
  function buildFilters() {
    const box = $('filters'); box.textContent = '';
    [{ id: 'all', name: 'Все' }, ...CATEGORIES].forEach(c => {
      const b = el('button', 'adm-chip' + (filterCat === c.id ? ' is-on' : ''), c.name);
      b.type = 'button'; b.setAttribute('aria-pressed', String(filterCat === c.id));
      b.addEventListener('click', () => { filterCat = c.id; buildFilters(); render(); });
      box.append(b);
    });
  }
  $('search').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); render(); });

  /* ---------------- список ---------------- */
  function render() {
    const list = $('list'); list.textContent = '';
    CATEGORIES.forEach(cat => {
      if (filterCat !== 'all' && filterCat !== cat.id) return;
      const group = items.filter(i => i.cat === cat.id && (!query || i.name.toLowerCase().includes(query)));
      if (!group.length) return;
      const sec = el('section', 'adm-group');
      sec.append(el('h2', 'adm-group-title', `${cat.name} · ${group.length}`));
      group.forEach(it => sec.append(itemCard(it)));
      list.append(sec);
    });
    if (!list.children.length) list.append(el('p', 'adm-muted adm-empty', 'Ничего не найдено'));
  }

  function field(label, input) {
    const l = el('label', 'field'); l.append(el('span', null, label), input); return l;
  }

  function itemCard(it) {
    const n = ++uid;
    const card = el('article', 'adm-item' + (it.available ? '' : ' is-out'));

    const head = el('div', 'adm-item-head');
    const thumb = new Image(); thumb.className = 'adm-thumb'; thumb.alt = ''; thumb.src = sized(it.img, 160); thumb.loading = 'lazy';
    const info = el('div', 'adm-item-info');
    const title = el('strong', null, it.name);
    const sub = el('span', 'adm-muted', `${formatPrice(it.price)} · ${it.vol} мл`);
    info.append(title, sub);

    const sw = el('label', 'switch');
    const swIn = el('input'); swIn.type = 'checkbox'; swIn.checked = it.available; swIn.setAttribute('role', 'switch');
    swIn.setAttribute('aria-label', `${it.name}: в наличии`);
    const swTxt = el('span', 'switch-txt', it.available ? 'Есть' : 'Нет');
    sw.append(swIn, el('span', 'switch-ui'), swTxt);
    swIn.addEventListener('change', () => {
      it.available = swIn.checked;
      swTxt.textContent = it.available ? 'Есть' : 'Нет';
      card.classList.toggle('is-out', !it.available);
      updateBar();
    });

    const toggle = el('button', 'adm-edit', 'Изменить'); toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-controls', 'f' + n);
    head.append(thumb, info, sw, toggle);

    const form = el('div', 'adm-fields'); form.id = 'f' + n; form.hidden = true;
    toggle.addEventListener('click', () => {
      form.hidden = !form.hidden;
      toggle.setAttribute('aria-expanded', String(!form.hidden));
      toggle.textContent = form.hidden ? 'Изменить' : 'Свернуть';
    });

    const name = el('input'); name.value = it.name; name.maxLength = 60; name.required = true;
    const cat = el('select'); CATEGORIES.forEach(c => { const o = el('option', null, c.name); o.value = c.id; o.selected = c.id === it.cat; cat.append(o); });
    const desc = el('textarea'); desc.value = it.desc; desc.maxLength = 240; desc.rows = 3;
    const comp = el('textarea'); comp.value = it.comp; comp.maxLength = 200; comp.rows = 2;
    const vol = el('input'); vol.type = 'number'; vol.inputMode = 'numeric'; vol.min = 10; vol.max = 2000; vol.step = 10; vol.value = it.vol;
    const price = el('input'); price.type = 'number'; price.inputMode = 'decimal'; price.min = 0; price.max = 1000; price.step = .1; price.value = it.price;
    const img = el('input'); img.type = 'url'; img.inputMode = 'url'; img.value = it.img; img.placeholder = 'https://images.unsplash.com/...'; img.autocomplete = 'off';
    const preview = el('div', 'adm-preview'); const pImg = new Image(); pImg.alt = 'Предпросмотр фото'; pImg.src = sized(it.img, 500); preview.append(pImg);

    const row = el('div', 'adm-row'); row.append(field('Объём, мл', vol), field('Цена, BYN', price));
    form.append(field('Название', name), field('Категория', cat), field('Описание', desc), field('Состав', comp), row, field('Ссылка на фото (https)', img), preview);

    const sync = () => {
      it.name = name.value; it.cat = cat.value; it.desc = desc.value; it.comp = comp.value;
      it.vol = Math.round(Number(vol.value)); it.price = Math.round(Number(String(price.value).replace(',', '.')) * 100) / 100;
      title.textContent = it.name || 'Без названия';
      sub.textContent = `${Number.isFinite(it.price) ? formatPrice(it.price) : '—'} · ${it.vol || '—'} мл`;
      updateBar();
    };
    [name, desc, comp, vol, price].forEach(i => i.addEventListener('input', sync));
    cat.addEventListener('change', () => { sync(); render(); });
    let t = 0;
    img.addEventListener('input', () => {
      it.img = img.value.trim(); updateBar();
      clearTimeout(t);
      t = setTimeout(() => { if (/^https:\/\//.test(it.img)) { pImg.src = sized(it.img, 500); thumb.src = sized(it.img, 160); } }, 400);
    });
    pImg.addEventListener('error', () => preview.classList.add('bad'));
    pImg.addEventListener('load', () => preview.classList.remove('bad'));

    card.append(head, form);
    return card;
  }

  /* ---------------- сохранение ---------------- */
  const isDirty = () => JSON.stringify(items) !== saved;
  function updateBar() {
    const before = saved ? JSON.parse(saved) : [];
    const map = new Map(before.map(i => [i.id, JSON.stringify(i)]));
    const changed = items.filter(i => map.get(i.id) !== JSON.stringify(i)).length + Math.abs(before.length - items.length);
    $('dirtyInfo').textContent = changed ? `Изменено напитков: ${changed}` : 'Нет изменений';
    $('save').disabled = !changed; $('discard').disabled = !changed;
    $('bar').classList.toggle('dirty', !!changed);
  }

  function validate() {
    for (const it of items) {
      if (!it.name.trim()) return 'У одного из напитков пустое название';
      if (!Number.isInteger(it.vol) || it.vol < 10 || it.vol > 2000) return `«${it.name}»: объём от 10 до 2000 мл`;
      if (!Number.isFinite(it.price) || it.price < 0 || it.price > 1000) return `«${it.name}»: цена от 0 до 1000 BYN`;
      if (!/^https:\/\/\S+$/.test(it.img)) return `«${it.name}»: фото должно быть https-ссылкой`;
    }
    return null;
  }

  $('save').addEventListener('click', async () => {
    const problem = validate();
    if (problem) { toast(problem, true); return; }
    const btn = $('save'); btn.disabled = true; btn.textContent = 'Сохраняем…';
    try {
      const r = await fetch('/api/menu', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + password }, body: JSON.stringify({ items }) });
      const data = await r.json().catch(() => ({}));
      if (r.status === 401) { toast('Сессия устарела, войдите снова', true); $('logout').click(); return; }
      if (!r.ok) { toast(data.error || 'Не удалось сохранить', true); return; }
      saved = JSON.stringify(items);
      $('sourceInfo').textContent = 'Данные из базы COFFEE_KV · сохранено ' + new Date(data.updatedAt || Date.now()).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      toast('Меню сохранено — изменения уже на сайте');
    } catch {
      toast('Нет связи с сервером', true);
    } finally {
      btn.textContent = 'Сохранить'; updateBar();
    }
  });

  $('discard').addEventListener('click', () => {
    if (!confirm('Отменить все несохранённые изменения?')) return;
    items = JSON.parse(saved); render(); updateBar();
  });

  $('resetDefaults').addEventListener('click', () => {
    if (!confirm('Заменить текущие данные стандартным меню? Изменения применятся после нажатия «Сохранить».')) return;
    items = clone(DEFAULT_MENU); render(); updateBar();
  });

  addEventListener('beforeunload', e => { if (password && isDirty()) { e.preventDefault(); e.returnValue = ''; } });

  let toastTimer = 0;
  function toast(msg, isError) {
    const t = $('toast');
    t.textContent = msg; t.classList.toggle('err', !!isError); t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }
})();
