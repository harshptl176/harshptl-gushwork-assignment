document.addEventListener('DOMContentLoaded', () => {
    const zoomContainer = document.getElementById('zoom-container');
    const zoomLens = document.getElementById('zoom-lens');
    const zoomResult = document.getElementById('zoom-result');
    const mainImg = document.getElementById('main-product-img');
    const thumbnails = document.querySelectorAll('.thumbnail');

    // Zoom Effect
    if (zoomContainer && zoomLens && zoomResult) {
        zoomContainer.addEventListener('mousemove', moveLens);
        
        const showZoom = () => {
            if (window.innerWidth > 800) {
                zoomLens.style.display = 'flex';
                zoomResult.style.display = 'block';
                zoomResult.style.backgroundImage = `url('${mainImg.src}')`;
            }
        };

        const hideZoom = () => {
            zoomLens.style.display = 'none';
            zoomResult.style.display = 'none';
        };

        zoomContainer.addEventListener('mouseenter', showZoom);
        zoomContainer.addEventListener('mouseleave', hideZoom);

        function moveLens(e) {
            if (window.innerWidth <= 800) return;

            const rect = zoomContainer.getBoundingClientRect();
            let x = e.clientX - rect.left - (zoomLens.offsetWidth / 2);
            let y = e.clientY - rect.top - (zoomLens.offsetHeight / 2);

            // Boundary checks
            if (x > zoomContainer.offsetWidth - zoomLens.offsetWidth) x = zoomContainer.offsetWidth - zoomLens.offsetWidth;
            if (x < 0) x = 0;
            if (y > zoomContainer.offsetHeight - zoomLens.offsetHeight) y = zoomContainer.offsetHeight - zoomLens.offsetHeight;
            if (y < 0) y = 0;

            zoomLens.style.left = x + 'px';
            zoomLens.style.top = y + 'px';

            // Zoom result mapping
            const cx = zoomResult.offsetWidth / zoomLens.offsetWidth;
            const cy = zoomResult.offsetHeight / zoomLens.offsetHeight;
            
            zoomResult.style.backgroundSize = (zoomContainer.offsetWidth * cx) + "px " + (zoomContainer.offsetHeight * cy) + "px";
            zoomResult.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
        }
    }

    // Thumbnail Switching
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            const newSrc = thumb.querySelector('img').src;
            mainImg.src = newSrc;
            if (zoomResult) {
                zoomResult.style.backgroundImage = `url('${newSrc}')`;
            }
        });
    });

    // Gallery Arrows
    const nextBtn = document.querySelector('.gallery-nav-btn.next');
    const prevBtn = document.querySelector('.gallery-nav-btn.prev');

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            const active = document.querySelector('.thumbnail.active');
            const next = active.nextElementSibling || thumbnails[0];
            next.click();
        });

        prevBtn.addEventListener('click', () => {
            const active = document.querySelector('.thumbnail.active');
            const prev = active.previousElementSibling || thumbnails[thumbnails.length - 1];
            prev.click();
        });
    }
});
