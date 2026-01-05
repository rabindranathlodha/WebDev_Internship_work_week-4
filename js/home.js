document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate (add .animate-on-scroll class to HTML if needed, or select existing)
    // For now, let's animate the sections
    const hiddenElements = document.querySelectorAll('.about-text, .image-frame, .card');
    hiddenElements.forEach(el => {
        el.style.opacity = '0'; // Hide initially
        el.style.transform = 'translateY(20px)';
        el.classList.add('fade-in-on-scroll'); // We'll add a class to handle the animation application
        observer.observe(el);
    });
});
