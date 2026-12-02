// Configurare aplicație. Cheia X-App-Key = numele echipei.
// Poate fi suprascrisă din pagina Hartă (butonul „Cheie API”), salvată în localStorage.
window.APP_CONFIG = {
  API_BASE: 'https://zebrahack.iqnox.tech/api',
  TEAM_KEY: localStorage.getItem('teamKey') || 'nume-echipa',
  // Date demonstrative: activate cu ?demo=1 sau din butonul afișat la eroare.
  DEMO: new URLSearchParams(location.search).has('demo') || localStorage.getItem('demo') === '1',
};
