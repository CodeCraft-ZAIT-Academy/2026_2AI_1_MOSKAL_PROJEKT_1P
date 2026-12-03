// Prepínač tmavého a svetlého režimu
const root = document.documentElement;
const btn = document.getElementById('theme-toggle');

// aktuálny režim: uložený výber, inak predvolený pre stránku
function aktualnyRezim() {
  return root.dataset.theme || (root.dataset.default === 'light' ? 'light' : 'dark');
}

// ikona na tlačidle ukazuje, na čo sa prepne
function nastavIkonu() {
  btn.textContent = aktualnyRezim() === 'dark' ? '☀' : '☾';
  btn.setAttribute('aria-label',
    aktualnyRezim() === 'dark' ? 'Zapnúť svetlý režim' : 'Zapnúť tmavý režim');
}

btn.addEventListener('click', () => {
  const novy = aktualnyRezim() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = novy;
  try { localStorage.setItem('theme', novy); } catch (e) {}
  nastavIkonu();
});

nastavIkonu();