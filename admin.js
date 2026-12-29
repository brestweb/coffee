const $ = s => document.querySelector(s);
const KEY = 'nebulaAdmin';
let menu = [], password = localStorage.getItem(KEY) || '';
const say = text => $('#msg').textContent = text;

const api = async body => {
    const res = await fetch('/api/menu', body ? {
        method: 'POST', body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${password}` }
    } : { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status === 401 ? 'Неверный пароль' : `Ошибка сервера ${res.status}`);
    return res.json();
};

async function open() {
    say('Загрузка…');
    try {
        await api({ check: true });
        menu = mergeMenu((await api()).items); // без свежих данных редактор не открываем
        localStorage.setItem(KEY, password);
        $('#login').hidden = true; $('#panel').hidden = false;
        render(); say('');
    } catch (e) { say(e.message); }
}

function render() {
    const field = (d, key, label, type = 'text') =>
        `<label>${label}<input data-id="${d.id}" data-key="${key}" type="${type}" ${type === 'number' ? 'min="0" step="0.1" inputmode="decimal"' : 'maxlength="200"'} value="${esc(d[key])}"></label>`;
    const cat = $('#filter').value;
    $('#items').innerHTML = menu.filter(d => cat === '' || d.cat === +cat).map(d => `
    <details class="glass"><summary>${esc(d.name)}</summary>
      ${field(d, 'name', 'Название')}${field(d, 'price', 'Цена, BYN', 'number')}${field(d, 'vol', 'Объём, мл', 'number')}${field(d, 'comp', 'Состав')}
      <label class="check">В наличии<input type="checkbox" data-id="${d.id}" data-key="inStock" ${d.inStock ? 'checked' : ''}></label>
    </details>`).join('');
}

$('#filter').innerHTML = '<option value="">Все категории</option>' + CATS.map((c, i) => `<option value="${i}">${c}</option>`).join('');
$('#filter').onchange = render;
$('#items').oninput = e => {
    const el = e.target, d = menu[el.dataset.id - 1];
    d[el.dataset.key] = el.type === 'checkbox' ? el.checked : el.type === 'number' ? Number(el.value) : el.value;
    say('Есть несохранённые изменения');
};
$('#login').onsubmit = e => { e.preventDefault(); password = $('#password').value; open(); };
$('#logout').onclick = () => { localStorage.removeItem(KEY); location.reload(); };
$('#save').onclick = async () => {
    if (menu.some(d => !d.name.trim() || !(d.price > 0) || !(d.vol > 0))) return say('Проверьте: у каждого напитка нужны название, цена и объём');
    $('#save').disabled = true; say('Сохраняем…');
    try {
        await api({ items: menu.map(({ id, name, price, vol, comp, inStock }) => ({ id, name, price, vol, comp, inStock })) });
        say('Меню сохранено. На сайте появится в течение минуты.');
    } catch (e) { say(e.message); }
    $('#save').disabled = false;
};
if (password) open();