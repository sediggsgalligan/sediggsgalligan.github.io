// Touch screens have no hover, so projects take turns being highlighted as the page scrolls.
// A focus line travels from the first screenful to the last row, so it stays in view and every row gets a turn.
function highlightProjectRow() {
  const cards = [...document.querySelectorAll('.projects-grid .project-card')];
  if (cards.length === 0) return;

  const centres = cards.map((card) => {
    const box = card.getBoundingClientRect();
    return (box.top + box.bottom) / 2 + window.scrollY;
  });
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
  const start = Math.min(centres[0], window.innerHeight / 2);
  const line = start + (centres[centres.length - 1] - start) * progress;
  const nearest = centres.reduce((best, centre) => (Math.abs(centre - line) < Math.abs(best - line) ? centre : best));

  cards.forEach((card, index) => {
    card.classList.toggle('is-visible', Math.abs(centres[index] - nearest) < 2);
  });
}

if (window.matchMedia('(hover: none)').matches) {
  window.addEventListener('scroll', highlightProjectRow, { passive: true });
  window.addEventListener('resize', highlightProjectRow);
  document.addEventListener('DOMContentLoaded', highlightProjectRow);
  swup.hooks.on('page:view', highlightProjectRow);
}
