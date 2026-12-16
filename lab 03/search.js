// Drill 2 - live search: filter a hardcoded list of 10 products while the user types
const products = [
  'Galaxy S26 Ultra',
  'Galaxy S26',
  'Galaxy Z Fold8',
  'Galaxy Z Flip8',
  'Galaxy A57 5G',
  'Galaxy Watch8',
  'Galaxy Watch8 Classic',
  'Galaxy Watch Ultra',
  'Galaxy Watch FE',
  'Galaxy Watch7'
];

const searchInput = document.getElementById('search');
const resultsList = document.getElementById('results');
const countText = document.getElementById('count');

// wrap the matching part of a name in <mark> so the user sees why it matched
function highlight(name, term) {
  if (!term) return name;
  const start = name.toLowerCase().indexOf(term);
  return name.slice(0, start) + '<mark>' + name.slice(start, start + term.length) + '</mark>' + name.slice(start + term.length);
}

function showResults() {
  const term = searchInput.value.trim().toLowerCase();
  const matches = products.filter(name => name.toLowerCase().includes(term));

  resultsList.innerHTML = matches.length
    ? matches.map(name => `<li>${highlight(name, term)}</li>`).join('')
    : '<li class="empty">No products match "' + searchInput.value + '".</li>';
  countText.textContent = `Showing ${matches.length} of ${products.length} products`;
}

searchInput.addEventListener('input', showResults);   // runs on every key press
showResults();
