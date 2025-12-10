document.addEventListener('DOMContentLoaded', () => {
    // 1. Select all images marked for lazy loading
    const lazyImages = document.querySelectorAll('.lazy');

    // 2. Define the observer's callback function
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const actualSrc = img.getAttribute('data-src');

                // Load the image and update the console
                if (actualSrc) {
                    img.src = actualSrc;
                    img.style.opacity = '1';
                    console.log(`Loaded: ${img}`);
                }
                        
                // Stop observing this image
                observer.unobserve(img);
            }
        });
    };

    // 3. Create and configure the observer
    const imageObserver = new IntersectionObserver(observerCallback);

    // 4. Start watching all the images
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
});