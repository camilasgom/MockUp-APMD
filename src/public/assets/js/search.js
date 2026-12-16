const searchInput = document.querySelector('.mc-search-bar input');

searchInput.addEventListener('input', (event) => {
    const value = formatString(event.target.value);

    const cards = document.querySelectorAll('.mc-card-grid .mc-card');
    const noResults = document.getElementById('no_results');
    const mcCardGrid = document.querySelector('.mc-card-grid');

    let hasResults = false;

    cards.forEach(card => {
        const cardTittle = card.querySelector('h3').textContent;

        if(formatString(cardTittle).indexOf(value) !== -1) {
            card.style.display = 'grid';

            hasResults = true;
        } else {
            card.style.display = 'none';
        }
    })

    if (hasResults) {
        noResults.style.display = 'none';
        mcCardGrid.style.gridTemplateColumns = "repeat(auto-fit, 350px)";
    } else {
        noResults.style.display = 'grid';
        mcCardGrid.style.gridTemplateColumns = "auto";
    }
});

function formatString(value) {
    return value
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}