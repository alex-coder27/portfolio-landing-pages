(function () {
    const SELECTORS = [
        '.service-card',
        '.testimonial-item',
        '.about__content',
        '.section-title',
    ];

    const elements = document.querySelectorAll(SELECTORS.join(', '));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    elements.forEach(el => {
        el.classList.add('fade-hidden');
        observer.observe(el);
    });
})();