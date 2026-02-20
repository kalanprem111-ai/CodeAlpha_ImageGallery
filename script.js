document.addEventListener('DOMContentLoaded', () => {
    const items = Array.from(document.querySelectorAll('.gallery-item'));
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const counter = document.getElementById('counter');
    const dlBtn = document.getElementById('download-btn');
    const closeBtn = document.querySelector('.close-btn');
    
    let currentIndex = 0;

    // 1. Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // UI Toggle
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            items.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 2. Lightbox Open
    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            updateLightbox();
            lightbox.style.display = 'flex';
        });
    });

    // 3. Navigation Functions
    const updateLightbox = () => {
        const imgSrc = items[currentIndex].querySelector('img').src;
        lbImg.src = imgSrc;
        dlBtn.href = imgSrc;
        counter.innerText = `${currentIndex + 1} / ${items.length}`;
    };

    document.querySelector('.next').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % items.length;
        updateLightbox();
    });

    document.querySelector('.prev').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateLightbox();
    });

    // 4. Close Logic
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    // Close on clicking background
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.style.display = 'none';
    });
});
