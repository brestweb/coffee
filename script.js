// cup: 0 стакан с крышкой, 1 высокий бокал, 2 чашка на блюдце, 3 кувшин-бокал
// [название, cup, liquid, foam, glow, ice, slice, мл, BYN, состав]
const CATS = ['Классика', 'Авторские рафы', 'Айс-кофе', 'Эликсиры и матча'];
const DEFAULT_MENU = [
    ['Ристретто Двойной', 2, '#2a1208', '#a8642f', '#ffb36b', 0, 0, 40, 5, 'двойной ристретто'],
    ['Американо Блэк', 2, '#170b06', '#6b3d20', '#8fa8ff', 0, 0, 250, 6, 'эспрессо, вода'],
    ['Вельвет Капучино', 2, '#9a6035', '#f3dfc4', '#ffc9a0', 0, 0, 250, 8, 'эспрессо, молоко, молочная пена'],
    ['Флэт Уайт Классик', 2, '#80492a', '#ead2b2', '#ffd27d', 0, 0, 200, 9, 'двойной эспрессо, молоко'],
    ['Ванильный Латте', 0, '#c29066', '#fff0d6', '#ffe38a', 0, 0, 350, 10, 'эспрессо, молоко, ванильный сироп'],
    ['Аврора Раф', 0, '#e5b98f', '#fff3ea', '#ff8ad8', 0, 0, 350, 12, 'эспрессо, сливки, карамельная пыль'],
    ['Лавандовый Туман', 0, '#b9a0cf', '#eee3fa', '#a98bff', 0, 0, 350, 12, 'эспрессо, сливки, лаванда'],
    ['Фисташковая Халва', 3, '#b7b36a', '#eef0c8', '#b8f26b', 0, 0, 350, 13, 'эспрессо, сливки, фисташка, халва'],
    ['Пряный Кардамон', 2, '#a86f3e', '#f0d9b5', '#ff9f43', 0, 0, 300, 11, 'эспрессо, сливки, кардамон'],
    ['Цитрусовый Бархат', 3, '#e3a24f', '#fff0cf', '#ffcf33', 0, 1, 350, 12, 'эспрессо, сливки, апельсиновая цедра'],
    ['Неон Манго-Эспрессо', 1, '#ff9d0a', '#4a2010', '#ffb000', 1, 1, 400, 13, 'манговое пюре, молоко, двойной эспрессо, лёд'],
    ['Гранатовый Колд-Брю', 1, '#7d0a24', '#c92a4a', '#ff2e63', 1, 0, 400, 13, 'колд-брю, гранатовый сок, мята, лёд'],
    ['Оранж Бамбл', 1, '#f07b12', '#3a180a', '#ff7a1a', 1, 1, 350, 12, 'эспрессо, апельсиновый сок, карамель, лёд'],
    ['Солёный Айс-Мокко', 1, '#5a2f1c', '#e8cfae', '#4df0e0', 1, 0, 400, 12, 'эспрессо, молоко, шоколад, морская соль, лёд'],
    ['Кокосовый Фраппе', 3, '#d8c3a5', '#ffffff', '#7df9ff', 1, 0, 400, 13, 'эспрессо, кокосовое молоко, лёд'],
    ['Изумрудный Юдзу-Тоник', 1, '#2fbf6b', '#d9ff8a', '#2dffb2', 1, 1, 400, 13, 'матча, юдзу, тоник, лёд'],
    ['Матча Кокос-Крем', 0, '#8fbf5a', '#f4f7e8', '#a6ff7a', 0, 0, 350, 12, 'матча, кокосовое молоко, крем'],
    ['Тёмный Бельгийский Какао', 2, '#3d1a10', '#8a5540', '#ff6b4a', 0, 0, 300, 10, 'какао, тёмный шоколад, молоко'],
    ['Облепиха-Имбирь Эликсир', 3, '#f29a00', '#ffd45a', '#ffb300', 0, 1, 400, 11, 'облепиха, имбирь, мёд'],
    ['Ягодный Пряный Пунш', 3, '#8c1246', '#d84a7c', '#e04bff', 0, 1, 400, 11, 'ягоды, корица, гвоздика']
].map((r, i) => ({ id: i + 1, cat: Math.floor(i / 5), name: r[0], cupType: r[1], liquidColor: r[2], foamColor: r[3], glowColor: r[4], hasIce: !!r[5], hasSlice: !!r[6], vol: r[7], price: r[8], comp: r[9], inStock: true }));

const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mergeMenu = saved => DEFAULT_MENU.map(d => {
    const s = (saved || []).find(x => x.id === d.id) || {};
    return { ...d, ...Object.fromEntries(['name', 'price', 'vol', 'comp', 'inStock'].filter(k => k in s).map(k => [k, s[k]])) };
});

// Этот файл подключает и админка: ей нужны только данные выше
if (document.getElementById('scene')) startSite();

function startSite() {
    const $ = s => document.querySelector(s);
    const HERO = [[5, 'Нежный сливочный раф с карамельной пылью и радужным сиянием.'],
    [10, 'Слоистый айс-латте со льдом, манговым пюре и двойным эспрессо.'],
    [15, 'Освежающий матча-тоник с цитрусовой искрой и кубиками льда.'],
    [11, 'Выдержанный холодный кофе с рубиновым гранатовым соком и мятой.']];
    let menu = DEFAULT_MENU, selected = 5, heroIndex = 0, current = null, scrollBack = 0;

    /* ---------- сцена ---------- */
    const renderer = new THREE.WebGLRenderer({ canvas: $('#scene'), antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
    camera.position.set(0, 1.6, 8); camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x1a0d14, .75));
    const sun = new THREE.DirectionalLight(0xffffff, .6); sun.position.set(2, 5, 4); scene.add(sun);
    const lights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffffff, 1.4, 14); scene.add(l); return l; });
    const pos = new Float32Array(1500).map(() => (Math.random() - .5) * 7);
    const dust = new THREE.Points(
        new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)),
        new THREE.PointsMaterial({ size: .025, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(dust);

    /* ---------- параметрический напиток ---------- */
    function buildDrinkMesh(c) {
        const g = new THREE.Group();
        const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .35, ...o });
        const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .2, roughness: .03, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
        const add = (geo, mat, y = 0, x = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
        const cyl = (top, bottom, h, mat, y, open = false) => add(new THREE.CylinderGeometry(top, bottom, h, 48, 1, open), mat, y);
        const ring = (r, tube, mat, y, x = 0) => add(new THREE.TorusGeometry(r, tube, 12, 48), mat, y, x);
        const liquid = std(c.liquidColor, { transparent: true, opacity: c.cupType % 2 ? .85 : 1, emissive: c.liquidColor, emissiveIntensity: .2 });
        const foam = std(c.foamColor, { roughness: .8 });
        let top, r;
        if (c.cupType === 0) {          // стакан с крышкой
            cyl(.8, .58, 2, std('#f1e8e4'), 0);
            cyl(.74, .66, .7, std(c.glowColor), -.05);
            cyl(.87, .87, .18, std('#1b1216'), 1.08);
            cyl(.62, .76, .2, std('#1b1216'), 1.26);
        } else if (c.cupType === 1) {   // высокий бокал
            cyl(.72, .6, 2.4, glass, 0, true); cyl(.6, .6, .08, glass, -1.2);
            cyl(.66, .57, 1.8, liquid, -.26); cyl(.675, .66, .28, foam, .78);
            ring(.72, .025, glass, 1.2).rotation.x = Math.PI / 2;
            const straw = cyl(.05, .05, 2.8, std(c.glowColor), .55); straw.rotation.z = -.22; straw.position.x = .15;
            top = .95; r = .72;
        } else if (c.cupType === 2) {   // чашка на блюдце
            const china = std('#f6eee8', { side: THREE.DoubleSide, roughness: .2 });
            cyl(.9, .55, 1.1, china, 0, true); cyl(.55, .55, .06, china, -.55);
            cyl(.81, .77, .06, foam, .4); cyl(.45, .45, .02, liquid, .44);
            ring(.32, .09, china, 0, .9);
            cyl(1.45, 1.05, .14, china, -.66);
            g.scale.setScalar(1.12); top = .5; r = .9;
        } else {                        // кувшин-бокал
            const profile = [[0, -1.1], [.7, -1.05], [.95, -.5], [.82, .2], [.55, .75], [.68, 1.15]].map(p => new THREE.Vector2(...p));
            add(new THREE.LatheGeometry(profile, 48), glass);
            cyl(.87, .66, .55, liquid, -.73); cyl(.76, .87, .7, liquid, -.11); cyl(.7, .76, .14, foam, .31);
            ring(.45, .06, glass, .3, .88);
            top = .42; r = .68;
        }
        if (c.hasIce) {
            const ice = new THREE.MeshPhysicalMaterial({ color: 0xdff8ff, transparent: true, opacity: .55, roughness: .05, clearcoat: 1 });
            for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(.3, .3, .3), ice, top - (i % 2) * .18, Math.cos(i * 1.05) * .33, Math.sin(i * 1.05) * .33).rotation.set(i, i * 2, 0);
        }
        if (c.hasSlice) {
            const s = new THREE.Group();
            const pulp = new THREE.Mesh(new THREE.CircleGeometry(.36, 32), std(c.foamColor === '#4a2010' || c.foamColor === '#3a180a' ? '#ffc43d' : c.foamColor, { side: THREE.DoubleSide }));
            s.add(pulp, new THREE.Mesh(new THREE.TorusGeometry(.36, .05, 10, 40), std('#ffae00')));
            s.position.set(-(r || .8), c.cupType === 1 ? 1.2 : top + .65, .1); s.rotation.y = .5; g.add(s);
        }
        return g;
    }

    /* ---------- смена напитка ---------- */
    function show(index, dir = 1) {
        const cfg = menu[index], old = current;
        if (old) {
            gsap.killTweensOf([old.position, old.rotation]);
            gsap.to(old.position, {
                y: 6 * dir, duration: .6, ease: 'power2.in', onComplete: () => {
                    scene.remove(old);
                    old.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
                }
            });
            gsap.to(old.rotation, { y: old.rotation.y + Math.PI * 2, duration: .6 });
        }
        current = new THREE.Group(); current.add(buildDrinkMesh(cfg)); scene.add(current);
        gsap.fromTo(current.position, { y: -6 * dir }, { y: 0, duration: 1, delay: .15, ease: 'power3.out' });
        gsap.fromTo(current.rotation, { y: -Math.PI * 2 }, { y: 0, duration: 1.3, delay: .15, ease: 'power3.out' });
        gsap.to(document.documentElement, { '--glow': cfg.glowColor, duration: .8 });
    }

    /* ---------- интерфейс ---------- */
    function renderHero() {
        $('#hero').innerHTML = HERO.map(([i, text]) => `<section class="slide"><div>
      <h1>${esc(menu[i].name)}</h1><p>${text}</p>
      <button class="btn open">Открыть полное 3D-меню (20 напитков)</button></div></section>`).join('');
        document.querySelectorAll('.slide').forEach((el, n) => ScrollTrigger.create({
            id: 's' + n, trigger: el, start: 'top center', end: 'bottom center',
            onToggle: t => { if (t.isActive && $('#menu').hidden && n !== heroIndex) { show(HERO[n][0], n > heroIndex ? 1 : -1); heroIndex = n; } }
        }));
    }
    function renderCard() {
        const d = menu[selected];
        $('#card').innerHTML = `<small>${CATS[d.cat]}</small><h2>${esc(d.name)}</h2>
      <p>Объём: ${esc(d.vol)} мл<br>Состав: ${esc(d.comp)}</p>
      <strong>${esc(d.price)} BYN</strong><p>${d.inStock ? '● В наличии' : '○ Временно нет'}</p>`;
        document.querySelectorAll('.row').forEach(b => b.classList.toggle('on', +b.dataset.i === selected));
    }
    function renderList() {
        $('#list').innerHTML = CATS.map((c, n) => `<h3>${c}</h3>` + menu.map((d, i) => d.cat !== n ? '' :
            `<button class="row ${d.inStock ? '' : 'off'}" data-i="${i}"><span>${esc(d.name)}</span><span>${esc(d.price)} BYN</span></button>`).join('')).join('');
        renderCard();
    }
    function setMode(open) {
        if (open) scrollBack = scrollY;
        $('#menu').hidden = !open; $('#home').hidden = open;
        document.body.classList.toggle('menu', open);
        document.body.classList.remove('past');
        $('#toggle').textContent = open ? 'На главную' : '3D-меню';
        show(open ? selected : HERO[heroIndex][0]);
        if (!open) { scrollTo(0, scrollBack); ScrollTrigger.refresh(); }
        resize();
    }
    $('#toggle').onclick = () => setMode($('#menu').hidden);
    $('#hero').onclick = e => { if (e.target.closest('.open')) { selected = HERO[heroIndex][0]; setMode(true); } };
    $('#list').onclick = e => {
        const b = e.target.closest('.row'); if (!b || +b.dataset.i === selected) return;
        selected = +b.dataset.i; show(selected); renderCard();
    };

    /* ---------- вращение и размеры ---------- */
    const stage = $('#stage');
    let controls, dragX = null;
    if (matchMedia('(pointer:fine)').matches) {
        controls = new THREE.OrbitControls(camera, stage);
        controls.enableZoom = controls.enablePan = false; controls.enableDamping = true;
    }
    stage.style.touchAction = 'pan-y';
    stage.onpointerdown = e => { if (!controls) { dragX = e.clientX; stage.setPointerCapture(e.pointerId); } };
    stage.onpointermove = e => { if (dragX !== null) { current.rotation.y += (e.clientX - dragX) * .012; dragX = e.clientX; } };
    stage.onpointerup = stage.onpointercancel = () => dragX = null;

    let scale = 1;
    function resize() {
        const w = $('#scene').clientWidth, h = $('#scene').clientHeight, mobile = w <= 768, open = !$('#menu').hidden;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.setViewOffset(w, h, open && !mobile ? w * .27 : 0, mobile ? h * (open ? .25 : .18) : open ? h * .12 : 0, w, h);
        scale = mobile ? (open ? .62 : .75) : (open ? .82 : 1);
    }
    addEventListener('resize', resize);

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
        trigger: '#below', start: 'top 70%', end: 'max',
        onToggle: t => $('#menu').hidden && document.body.classList.toggle('past', t.isActive)
    });
    renderHero(); renderList(); show(HERO[0][0]); resize();

    fetch('/api/menu').then(r => r.ok ? r.json() : Promise.reject()).then(data => {
        menu = mergeMenu(data.items);
        document.querySelectorAll('.slide h1').forEach((el, n) => el.textContent = menu[HERO[n][0]].name);
        renderList();
    }).catch(() => console.info('API недоступен, показано меню по умолчанию'));

    renderer.setAnimationLoop(ms => {
        const t = ms / 1000;
        lights.forEach((l, i) => {
            const a = t * .7 + i * 2.094;
            l.position.set(Math.cos(a) * 3.2, Math.sin(a * 1.3) * 1.6, Math.sin(a) * 3.2);
            l.color.setHSL((t * .05 + i / 3) % 1, 1, .6);
        });
        dust.rotation.y = t * .04; dust.position.y = Math.sin(t * .5) * .15;
        if (current) {
            current.scale.setScalar(scale);
            const drink = current.children[0];
            drink.position.y = Math.sin(t * 1.3) * .08;
            if (dragX === null) drink.rotation.y += .004;
        }
        if (controls) controls.update();
        renderer.render(scene, camera);
    });
}
