const grid = document.querySelector('.product-grid');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

function cardWidth() {
    const card = grid.querySelector('.product-card');
    return card.offsetWidth + 20; // card width + gap
}

nextBtn.addEventListener('click', () => {
    grid.scrollBy({ left: cardWidth(), behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    grid.scrollBy({ left: -cardWidth(), behavior: 'smooth' });
});