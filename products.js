document.querySelectorAll('.rating').forEach(rating => {
    const stars = rating.querySelectorAll('i');

    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            
            stars.forEach((s, i) => {
                if (i <= index) {
                    s.classList.add('fa-solid');
                    s.classList.remove('fa-regular');
                } else {
                    s.classList.remove('fa-solid');
                    s.classList.add('fa-regular');
                }
            });
        });
    });
});
document.querySelectorAll('.product-card').forEach((productCard, index) => {
    const viewsElement = productCard.querySelector('.views');

    let currentViews = parseInt(viewsElement.dataset.views);
    currentViews++;
    viewsElement.dataset.views = currentViews;
    viewsElement.innerHTML = `<i class="fa-regular fa-eye"> ${currentViews} views</i>`;

    const buyButton = productCard.querySelector('.buy-now');
    buyButton.addEventListener('click', () => {
        currentViews++;
        viewsElement.dataset.views = currentViews;
        viewsElement.innerHTML = `<i class="fa-regular fa-eye"> ${currentViews} views</i>`;
    });
});

