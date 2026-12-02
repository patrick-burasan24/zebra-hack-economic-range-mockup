# Raza de acțiune a agentului economic

Aplicație statică (HTML + CSS + JS, Leaflet din CDN) care arată rutele și zona de activitate a firmelor din industria lemnului, pe baza ZebraHack3.0 Data API (SUMAL 2.0).

## Pagini
- `index.html`: introducere (context, riscuri, SUMAL 2.0, cum funcționează)
- `harta.html`: căutare companii (`/companies`), hartă cu rute (`/routes`), rază de acoperire, tabel transporturi

## Rulare
Deschide `index.html` în browser sau servește folderul static, de ex. `python -m http.server`.

## Cheie API
Cheia din header-ul `X-App-Key` este numele echipei. Setează-o în `js/config.js` (`TEAM_KEY`) sau din pagina Hartă, cu butonul „Schimbă cheia”. Cheia se salvează în `localStorage`.

## Mod demo
`harta.html?demo=1` (sau butonul „Folosește date demo” afișat la eroare) folosește date generate local, fără API.
