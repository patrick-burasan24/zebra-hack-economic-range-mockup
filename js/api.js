// Acces la ZebraHack3.0 Data API + normalizarea răspunsurilor.
// Formatul exact al răspunsurilor nu e garantat, așa că acceptăm câteva variante uzuale.
window.Api = (function () {
  const cfg = window.APP_CONFIG;

  async function get(path, params, signal) {
    const url = new URL(cfg.API_BASE + path);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v ?? ''));
    let res;
    try {
      res = await fetch(url, { headers: { 'X-App-Key': cfg.TEAM_KEY }, signal });
    } catch (err) {
      if (err.name === 'AbortError') throw err;
      throw new Error('Serverul de date nu răspunde');
    }
    if (res.status === 401 || res.status === 403) throw new Error('Cheia API nu este acceptată');
    if (!res.ok) throw new Error(`Serverul a răspuns cu eroarea ${res.status}`);
    return res.json();
  }

  // Extrage lista din {data:[...]}, {companies:[...]}, {routes:[...]}, {items:[...]} sau direct [...]
  function list(json, key) {
    if (Array.isArray(json)) return json;
    if (json && typeof json === 'object') {
      for (const k of [key, 'data', 'items', 'results']) if (Array.isArray(json[k])) return json[k];
    }
    return [];
  }

  // Returnează [lat, lng] din {lat,lng|lon}, [lng,lat] (GeoJSON), [lat,lng] sau GeoJSON Point.
  function latLng(c) {
    if (!c) return null;
    if (typeof c === 'string') c = c.split(',').map(Number);
    if (c.type === 'Point') c = c.coordinates;
    if (Array.isArray(c)) {
      const [a, b] = c.map(Number);
      if (!isFinite(a) || !isFinite(b)) return null;
      // În România lat ∈ [43,49], lng ∈ [20,30] – intervalele nu se suprapun, deci putem detecta ordinea.
      return a > 40 && b < 35 ? [a, b] : [b, a];
    }
    const lat = Number(c.lat ?? c.latitude);
    const lng = Number(c.lng ?? c.lon ?? c.longitude);
    return isFinite(lat) && isFinite(lng) ? [lat, lng] : null;
  }

  // Specii -> [{name, volume}]
  function species(s) {
    if (!s) return [];
    if (typeof s === 'string') return s.split(/[,;]/).map(n => ({ name: n.trim(), volume: null })).filter(x => x.name);
    if (Array.isArray(s)) {
      return s.map(x => typeof x === 'string'
        ? { name: x, volume: null }
        : { name: x.name ?? x.species ?? x.specie ?? '?', volume: num(x.volume ?? x.volume_m3 ?? x.quantity) });
    }
    return Object.entries(s).map(([name, volume]) => ({ name, volume: num(volume) }));
  }

  const num = v => (v == null || v === '' || !isFinite(Number(v)) ? null : Number(v));

  function normCompany(c, role) {
    return {
      name: c.name ?? c.company ?? '',
      role: c.role ?? role,
      transport_count: num(c.transport_count ?? c.transports) ?? 0,
      center: latLng(c.center),
      radius_meters: num(c.radius_meters ?? c.radius),
      last_activity: c.last_activity ?? c.lastActivity ?? null,
    };
  }

  function normRoute(r, i) {
    const sp = species(r.species);
    const spVol = sp.reduce((t, x) => t + (x.volume || 0), 0);
    return {
      key: String(r.transport_id ?? r.id ?? i),
      transport_id: r.transport_id ?? r.id ?? '—',
      notice_id: r.notice_id ?? r.aviz ?? '—',
      species: sp,
      volume: num(r.volume ?? r.total_volume ?? r.volume_m3) ?? spVol,
      point_count: num(r.point_count ?? r.points) ?? '—',
      updated_at: r.updated_at ?? r.updatedAt ?? null,
      geometry: r.geometry ?? null,
    };
  }

  async function companies(role, search, signal) {
    if (cfg.DEMO) return Demo.companies(role, search);
    return list(await get('/companies', { role, search }, signal), 'companies').map(c => normCompany(c, role));
  }

  async function routes(company, role, signal) {
    if (cfg.DEMO) return Demo.routes(company, role);
    const json = await get('/routes', { company, role }, signal);
    // Unele API-uri pot întoarce și meta-date despre companie lângă rute.
    return { routes: list(json, 'routes').map(normRoute), company: json && json.company ? normCompany(json.company, role) : null };
  }

  return { companies, routes, normCompany, normRoute };
})();

// Date demonstrative (generare deterministă), folosite doar în modul demo.
window.Demo = (function () {
  const names = [
    'SC Lemn Carpați SRL', 'Forest Prod Bucovina SRL', 'Holz Transilvania SA', 'Silva Exim Vâlcea SRL',
    'Cherestea Maramureș SRL', 'Timber Trans Argeș SRL', 'Ocolul Lemnului Neamț SRL', 'Bradul Verde Harghita SRL',
  ];
  const centers = [[45.6, 25.6], [47.6, 25.9], [46.5, 24.6], [45.1, 24.1], [47.6, 24.0], [45.0, 24.9], [47.0, 26.2], [46.4, 25.7]];
  const spList = ['molid', 'fag', 'brad', 'stejar', 'pin', 'carpen'];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const wait = ms => new Promise(r => setTimeout(r, ms));

  const data = names.map((name, i) => {
    const [lat, lng] = centers[i];
    const radius = 30000 + Math.round(rnd() * 120000);
    const n = 6 + Math.floor(rnd() * 14);
    const routes = Array.from({ length: n }, (_, k) => {
      const ang = rnd() * Math.PI * 2, d = (radius / 111000) * (0.3 + rnd() * 0.7);
      const end = [lng + Math.cos(ang) * d * 1.4, lat + Math.sin(ang) * d];
      const coords = Array.from({ length: 6 }, (_, j) => {
        const t = j / 5;
        return [lng + (end[0] - lng) * t + (j && j < 5 ? (rnd() - 0.5) * 0.08 : 0), lat + (end[1] - lat) * t + (j && j < 5 ? (rnd() - 0.5) * 0.08 : 0)];
      });
      const sp = spList.filter(() => rnd() > 0.6).slice(0, 3);
      if (!sp.length) sp.push(spList[k % spList.length]);
      return {
        transport_id: `T-${1000 + i * 100 + k}`,
        notice_id: `AV${String(Math.floor(rnd() * 1e8)).padStart(8, '0')}`,
        species: sp.map(s => ({ name: s, volume: +(rnd() * 30 + 2).toFixed(2) })),
        point_count: 20 + Math.floor(rnd() * 400),
        updated_at: new Date(Date.UTC(2026, 10, 1 + Math.floor(rnd() * 30), Math.floor(rnd() * 24), Math.floor(rnd() * 60))).toISOString(),
        geometry: { type: 'LineString', coordinates: coords },
      };
    });
    return {
      company: { name, transport_count: n, center: { lat, lng }, radius_meters: radius, last_activity: routes[0].updated_at },
      routes,
    };
  });

  return {
    async companies(role, search) {
      await wait(300);
      const q = (search || '').toLowerCase();
      return data
        .filter((d, i) => (role === 'emitent' ? i % 2 === 0 : i % 2 === 1 || i < 3))
        .filter(d => d.company.name.toLowerCase().includes(q))
        .map(d => Api.normCompany(d.company, role));
    },
    async routes(company) {
      await wait(300);
      const d = data.find(x => x.company.name === company);
      return { routes: d ? d.routes.map(Api.normRoute) : [], company: null };
    },
  };
})();
