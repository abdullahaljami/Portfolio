const cards = document.querySelectorAll('.card');

function animateCards() {
  const windowHeight = window.innerHeight;
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top <= windowHeight - 100) {
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    } else {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
    }
  });
}

window.addEventListener('load', animateCards);
window.addEventListener('scroll', animateCards);
