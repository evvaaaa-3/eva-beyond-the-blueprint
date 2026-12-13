const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.card')];
filters.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filters.forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
  cards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.category !== selected; if (card.hidden) card.querySelector('details').open = false; });
}));
document.querySelector('#year').textContent = new Date().getFullYear();
