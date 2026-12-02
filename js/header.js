// Header comun: <header id="app-header" data-page="intro|harta"></header>
(function () {
  const el = document.getElementById('app-header');
  if (!el) return;
  const page = el.dataset.page;
  const links = [
    { id: 'intro', href: 'index.html', label: 'Introducere' },
    { id: 'harta', href: 'harta.html', label: 'Hartă / Rază de acțiune' },
  ];
  el.className = 'site-header';
  el.innerHTML = `
    <a class="brand" href="index.html" aria-label="Monitor transporturi, pagina principală">
      <span class="brand-logo" aria-hidden="true">
        <svg viewBox="0 0 36 36" width="36" height="36"><circle cx="18" cy="18" r="16" class="lg-ring"/><circle cx="18" cy="18" r="10.5" class="lg-ring2"/><path d="M18 4 22.5 18H13.5Z" class="lg-n"/><path d="M18 32 13.5 18H22.5Z" class="lg-s"/><circle cx="18" cy="18" r="2.2" class="lg-c"/></svg>
      </span>
      <span class="brand-text">
        <small><span translate="no">ZebraHack</span> · Monitor transporturi</small>
        <strong>Raza de acțiune a agentului economic</strong>
      </span>
    </a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Deschide meniul">
      <span></span><span></span><span></span>
    </button>
    <nav id="main-nav" class="main-nav" aria-label="Navigare principală">
      ${links.map(l => `<a href="${l.href}"${l.id === page ? ' class="active" aria-current="page"' : ''}>${l.label}</a>`).join('')}
    </nav>`;
  const btn = el.querySelector('.menu-toggle');
  btn.addEventListener('click', () => {
    const open = el.classList.toggle('nav-open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Închide meniul' : 'Deschide meniul');
  });
})();
