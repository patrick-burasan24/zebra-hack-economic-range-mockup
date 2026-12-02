(function () {
  const cfg = window.APP_CONFIG;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = d => {
    if (!d) return '—';
    const x = new Date(d);
    return isNaN(x) ? esc(d) : x.toLocaleString('ro-RO', { dateStyle: 'medium', timeStyle: 'short' });
  };
  const plural = (n, one, many) => `${n.toLocaleString('ro-RO')} ${n === 1 ? one : (n % 100 >= 1 && n % 100 <= 19) || n < 20 ? many : `de ${many}`}`;
  const fmtKm = m => `${(m / 1000).toLocaleString('ro-RO', { maximumFractionDigits: 1 })} km`;
  const fmtVol = v => (v == null ? '—' : `${v.toLocaleString('ro-RO', { maximumFractionDigits: 2 })} m³`);

  // ---------- Hartă ----------
  const ROMANIA = [[43.6, 20.2], [48.3, 29.7]];
  const map = L.map('map', { zoomControl: true }).fitBounds(ROMANIA);
  // Tile-uri OpenStreetMap; CSS-ul le estompează ca rutele să iasă în evidență.
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  L.control.scale({ imperial: false, position: 'topright', maxWidth: 120 }).addTo(map);
  const layers = L.featureGroup().addTo(map);
  const STYLE = { color: '#34408f', weight: 2.5, opacity: 0.8, className: 'route' };
  const STYLE_ACTIVE = { color: '#c1401f', weight: 6, opacity: 1 };
  const reduceMotionNow = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mapWrap = document.getElementById('map-wrap');
  // Cât timp harta zboară, Leaflet scalează stratul SVG (linii îngroșate): îl ascundem și îl readucem la aterizare.
  // La aterizare cercul razei e reproiectat explicit, ca să nu rămână un cadru la poziția zoom-ului vechi.
  let zoneCircle = null;
  map.on('moveend', () => {
    if (zoneCircle && zoneCircle._map) zoneCircle.redraw();
    mapWrap.classList.remove('flying');
  });
  function fit(bounds, opts) {
    mapWrap.classList.add('flying');
    if (reduceMotionNow()) return map.fitBounds(bounds, { ...opts, animate: false });
    map.flyToBounds(bounds, { ...opts, duration: 0.9, easeLinearity: 0.2 });
  }
  // Rulează fn după ce harta s-a oprit (cu plasă de siguranță dacă nu există mișcare).
  function afterMove(fn) {
    let done = false;
    const go = () => { if (done) return; done = true; map.off('moveend', go); fn(); };
    map.on('moveend', go);
    setTimeout(go, 1400);
  }
  // Desenează rutele noi după aterizare: pathLength=1 face animația independentă de lungimea pe ecran.
  function drawIn(zone) {
    mapWrap.classList.remove('pending');
    if (reduceMotionNow()) return;
    if (zone) growZone(zone.circle, zone.radius);
    if (zone && zone.marker.getElement()) zone.marker.getElement().classList.add('pin-in');
    let i = 0;
    routeLayers.forEach(l => l.eachLayer(p => {
      const el = p.getElement && p.getElement();
      if (!el) return;
      el.setAttribute('pathLength', '1');
      el.style.setProperty('--n', i++);
      el.classList.add('drawing');
      el.addEventListener('animationend', () => { el.classList.remove('drawing'); el.removeAttribute('pathLength'); }, { once: true });
    }));
  }
  // Specie -> clasă de culoare (aceleași nuanțe ca în legenda hărții de amenajament)
  const SPECIES = { molid: 'mo', brad: 'br', fag: 'fa', stejar: 'st', gorun: 'st', pin: 'pi', carpen: 'ca' };
  const spClass = n => {
    const k = String(n || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().split(/\s+/)[0];
    return SPECIES[k] || 'xx';
  };

  // ---------- Stare ----------
  // Starea (rol, căutare, companie) se păstrează în URL, ca linkul să poată fi distribuit.
  const params = new URLSearchParams(location.search);
  let role = params.get('role') === 'destinatar' ? 'destinatar' : 'emitent';
  let search = params.get('q') || '';
  let pendingCompany = params.get('company');
  let selected = null, routeLayers = new Map(), activeKey = null;
  $('#search').value = search;
  document.querySelector(`input[name="role"][value="${role}"]`).checked = true;
  function syncUrl() {
    const p = new URLSearchParams();
    p.set('role', role);
    if (search) p.set('q', search);
    if (selected) p.set('company', selected.name);
    if (cfg.DEMO) p.set('demo', '1');
    history.replaceState(null, '', `${location.pathname}?${p}`);
  }
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollTo = el => el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest' });
  let listCtrl, routesCtrl;

  // ---------- Banner mod demo / cheie ----------
  function renderMode() {
    $('#mode-info').innerHTML = cfg.DEMO
      ? `<span class="badge badge-warn">Date demonstrative</span> <button class="link-btn" id="demo-off">Folosește API-ul real</button>`
      : `Cheie API: <code translate="no">${esc(cfg.TEAM_KEY)}</code> <button class="link-btn" id="set-key">Schimbă cheia</button>`;
  }
  $('#mode-info').addEventListener('click', e => {
    if (e.target.id === 'set-key') {
      const k = prompt('Numele echipei (cheia X-App-Key):', cfg.TEAM_KEY);
      if (k && k.trim()) { cfg.TEAM_KEY = k.trim(); localStorage.setItem('teamKey', cfg.TEAM_KEY); renderMode(); loadCompanies(); }
    }
    if (e.target.id === 'demo-off') setDemo(false);
  });
  function setDemo(on) {
    cfg.DEMO = on;
    localStorage.setItem('demo', on ? '1' : '0');
    renderMode(); clearSelection(); syncUrl(); loadCompanies();
  }

  // ---------- Listă companii (/companies) ----------
  const listEl = $('#company-list');
  const status = (html, cls = '') => (listEl.innerHTML = `<li class="state ${cls}">${html}</li>`);

  async function loadCompanies() {
    listCtrl?.abort();
    listCtrl = new AbortController();
    status('<span class="spinner"></span> Se încarcă…');
    try {
      const items = await Api.companies(role, search, listCtrl.signal);
      $('#result-count').textContent = items.length ? plural(items.length, 'rezultat', 'rezultate') : '';
      if (!items.length) return status(`Niciun rezultat. <small>${search ? `Pentru «${esc(search)}» ca ${role}. ` : ''}Încearcă un singur cuvânt din nume sau schimbă rolul.</small>`);
      listEl.innerHTML = items.map((c, i) => `
        <li><button class="company-card${selected && selected.name === c.name ? ' selected' : ''}" data-i="${i}">
          <span class="company-name" translate="no">${esc(c.name)}</span>
          <span class="company-meta">
            <span class="badge badge-${esc(c.role)}">${esc(c.role)}</span>
            <span>${plural(c.transport_count, 'transport', 'transporturi')}</span>
          </span>
        </button></li>`).join('');
      listEl._items = items;
      if (pendingCompany) {
        const i = items.findIndex(c => c.name === pendingCompany);
        pendingCompany = null;
        if (i >= 0) {
          listEl.querySelector(`[data-i="${i}"]`).classList.add('selected');
          selectCompany(items[i], { fromUrl: true });
        }
      }
    } catch (err) {
      if (err.name === 'AbortError') return;
      $('#result-count').textContent = '';
      status(`Eroare la încărcare <small>${esc(err.message)}. Verifică cheia API și conexiunea, apoi reîncearcă.</small>
        <button class="btn btn-small" id="retry">Reîncearcă</button>
        ${cfg.DEMO ? '' : '<button class="btn btn-small btn-ghost" id="use-demo">Folosește datele demo</button>'}`, 'error');
    }
  }
  listEl.addEventListener('click', e => {
    if (e.target.id === 'retry') return loadCompanies();
    if (e.target.id === 'use-demo') return setDemo(true);
    const card = e.target.closest('.company-card');
    if (!card) return;
    listEl.querySelectorAll('.company-card.selected').forEach(x => x.classList.remove('selected'));
    card.classList.add('selected');
    selectCompany(listEl._items[card.dataset.i]);
  });

  let t;
  $('#search').addEventListener('input', e => {
    clearTimeout(t);
    t = setTimeout(() => { search = e.target.value.trim(); syncUrl(); loadCompanies(); }, 300);
  });
  document.querySelectorAll('input[name="role"]').forEach(r => r.addEventListener('change', e => {
    role = e.target.value; clearSelection(); syncUrl(); loadCompanies();
  }));

  // ---------- Selecție companie (/routes) ----------
  function clearSelection() {
    routesCtrl?.abort();
    selected = null; activeKey = null; zoneCircle = null; routeLayers.clear(); layers.clearLayers();
    $('#details').hidden = true;
    $('#details-empty').hidden = false;
  }

  async function selectCompany(c, { fromUrl = false } = {}) {
    clearSelection();
    selected = c;
    routesCtrl = new AbortController();
    $('#details-empty').hidden = true;
    $('#details').hidden = false;
    syncUrl();
    renderCompany(c);
    $('#transports').innerHTML = `<p class="state"><span class="spinner"></span> Se încarcă transporturile…</p>`;
    $('#map-wrap').classList.add('loading');
    if (!fromUrl && window.matchMedia('(max-width: 900px)').matches) scrollTo($('#map-wrap'));
    try {
      const { routes, company } = await Api.routes(c.name, c.role, routesCtrl.signal);
      if (selected !== c) return;
      if (company) { Object.keys(company).forEach(k => company[k] == null && delete company[k]); Object.assign(c, company); renderCompany(c); }
      drawCompany(c, routes);
      renderTable(routes);
    } catch (err) {
      if (err.name === 'AbortError') return;
      $('#transports').innerHTML = `<p class="state error">Eroare la încărcare <small>${esc(err.message)}. Alege din nou firma ca să reîncerci.</small></p>`;
      drawCompany(c, []);
    } finally {
      $('#map-wrap').classList.remove('loading');
    }
  }

  function renderCompany(c) {
    const km = c.radius_meters != null ? (c.radius_meters / 1000).toLocaleString('ro-RO', { maximumFractionDigits: 1 }) : null;
    replay($('#details'));
    $('#company-info').innerHTML = `
      <h2 translate="no">${esc(c.name)}</h2>
      <dl class="facts">
        <div><dt>Rol</dt><dd><span class="badge badge-${esc(c.role)}">${esc(c.role)}</span></dd></div>
        <div><dt>Rază</dt><dd>${km ? `${km} km` : '—'}</dd></div>
        <div><dt>Centrul activității</dt><dd>${c.center ? `<span class="nowrap">${c.center[0].toFixed(4)}° N</span>, <span class="nowrap">${c.center[1].toFixed(4)}° E</span>` : '—'}</dd></div>
        <div><dt>Ultima activitate</dt><dd>${fmtDate(c.last_activity)}</dd></div>
        <div><dt>Transporturi</dt><dd>${c.transport_count.toLocaleString('ro-RO')}</dd></div>
      </dl>
      <p class="fact-note">Raza e o estimare din transporturile declarate în <span translate="no">SUMAL 2.0</span>. Un tipar neobișnuit nu înseamnă, singur, o ilegalitate.</p>`;
  }

  // Repornește animația de intrare a unui panou (fără să mute layout-ul).
  function replay(el) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }

  // Raza „crește” din centru (rAF + setRadius): Leaflet redesenează cercul la fiecare cadru, cu linia și hașura curate.
  function growZone(circle, R, ms = 500) {
    const t0 = performance.now(), ease = t => 1 - Math.pow(1 - t, 3);
    circle.setRadius(0);
    (function step(now) {
      const t = Math.min(1, (now - t0) / ms);
      circle.setRadius(R * ease(t));
      if (t < 1 && circle._map) requestAnimationFrame(step);
    })(t0);
  }

  function drawCompany(c, routes) {
    let zone = null;
    if (c.center && c.radius_meters) {
      const circle = L.circle(c.center, {
        radius: c.radius_meters, color: '#c1401f', weight: 1.6, dashArray: '8 6', fillOpacity: 1, className: 'zone',
      }).bindTooltip(`Raza de acțiune ≈ ${fmtKm(c.radius_meters)}`).addTo(layers);
      const marker = L.marker(c.center, {
        keyboard: false,
        icon: L.divIcon({ className: 'depot-icon', iconSize: [24, 24], html: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M7 12h10M12 7v10"/></svg>' }),
      }).bindTooltip('Centrul activității').addTo(layers);
      zone = { circle, marker, radius: c.radius_meters };
      zoneCircle = circle;
    }
    routes.forEach(r => {
      if (!r.geometry) return;
      const layer = L.geoJSON(r.geometry, { style: STYLE })
        .bindTooltip(`${esc(r.transport_id)} · ${fmtVol(r.volume)}`, { sticky: true })
        .on('click', () => activate(r.key, false, true))
        .addTo(layers);
      routeLayers.set(r.key, layer);
    });
    const b = layers.getBounds();
    if (!b.isValid()) return;
    mapWrap.classList.add('pending');
    afterMove(() => drawIn(zone));
    fit(b, { padding: [36, 36], maxZoom: 11 });
  }

  // ---------- Tabel transporturi ----------
  function renderTable(routes) {
    if (!routes.length) { $('#transports').innerHTML = '<p class="state">Firma nu are transporturi în datele disponibile.</p>'; return; }
    const maxVol = Math.max(...routes.map(r => r.volume || 0)) || 1;
    const totalVol = routes.reduce((t, r) => t + (r.volume || 0), 0);
    routes = [...routes].sort((a, b) => (b.volume || 0) - (a.volume || 0));
    $('#transports').innerHTML = `
      <div class="table-head">
        <h3>Transporturi <span class="muted">(${routes.length} · ${fmtVol(totalVol)})</span></h3>
        <button class="btn btn-small btn-ghost" id="toggle-table" aria-expanded="true" aria-controls="table-wrap">Ascunde transporturile</button>
      </div>
      <div class="table-wrap" id="table-wrap">
        <div class="table-clip">
        <table class="transport-table">
          <thead><tr><th>Transport</th><th>Nr. aviz</th><th>Specii și volum</th><th>Puncte GPS</th><th>Actualizat</th></tr></thead>
          <tbody>${routes.map((r, i) => `
            <tr data-key="${esc(r.key)}" tabindex="0" style="--n:${i};--pct:${(((r.volume || 0) / maxVol) * 100).toFixed(1)}%">
              <td data-label="Transport"><div><strong>${esc(r.transport_id)}</strong><span class="vol">${fmtVol(r.volume)}</span><span class="vbar" aria-hidden="true"><i></i></span></div></td>
              <td data-label="Nr. aviz" translate="no">${esc(r.notice_id)}</td>
              <td data-label="Specii"><div>${r.species.map(s => `<span class="chip"><i class="sw sw-${spClass(s.name)}"></i>${esc(s.name)}${s.volume != null ? ` · ${fmtVol(s.volume)}` : ''}</span>`).join(' ') || '—'}</div></td>
              <td data-label="Puncte GPS">${esc(r.point_count)}</td>
              <td data-label="Actualizat">${fmtDate(r.updated_at)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
        </div>
      </div>`;
  }

  $('#transports').addEventListener('click', e => {
    if (e.target.id === 'toggle-table') {
      const wrap = $('#table-wrap');
      const open = wrap.classList.toggle('collapsed') === false;
      wrap.inert = !open;
      e.target.textContent = open ? 'Ascunde transporturile' : 'Arată transporturile';
      e.target.setAttribute('aria-expanded', open);
      return;
    }
    const tr = e.target.closest('tr[data-key]');
    if (tr) activate(tr.dataset.key, true, false);
  });
  $('#transports').addEventListener('keydown', e => {
    const tr = e.target.closest('tr[data-key]');
    if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); activate(tr.dataset.key, true, false); }
  });

  // Evidențiere sincronizată hartă <-> tabel
  function activate(key, zoom, scrollRow) {
    if (activeKey && routeLayers.has(activeKey)) routeLayers.get(activeKey).setStyle(STYLE);
    document.querySelectorAll('tr.active').forEach(x => x.classList.remove('active'));
    activeKey = key;
    const layer = routeLayers.get(key);
    if (layer) {
      layer.setStyle(STYLE_ACTIVE).bringToFront();
      if (zoom) {
        fit(layer.getBounds(), { padding: [48, 48], maxZoom: 12 });
        if (window.matchMedia('(max-width: 900px)').matches) scrollTo($('#map-wrap'));
      }
    }
    const row = document.querySelector(`tr[data-key="${CSS.escape(key)}"]`);
    if (row) {
      row.classList.add('active');
      if (scrollRow) {
        const wrap = $('#table-wrap');
        if (wrap.classList.contains('collapsed')) $('#toggle-table').click();
        scrollTo(row);
      }
    }
  }

  renderMode();
  loadCompanies();
})();
