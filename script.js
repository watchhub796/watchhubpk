
const PHONE = '923274961552';

function orderOnWhatsApp(productName, price) {
  let msg = `Hi! I'm interested in ordering the ${productName}`;
  if (price) msg += ` (Rs. ${price})`;
  msg += `. Please provide more details.`;
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

const search = document.getElementById('search');
const grid = document.getElementById('grid');
if (search && grid) {
  search.addEventListener('input', () => {
    const q = search.value.toLowerCase();
    grid.querySelectorAll('.watch-card').forEach(card => {
      const text = card.querySelector('h3')?.textContent.toLowerCase() || '';
      card.style.display = text.includes(q) ? '' : 'none';
    });
  });
}
