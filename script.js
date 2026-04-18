// script.js
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');

    // Change navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = '#0f172a';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Simple Registration Alert
    const regBtn = document.querySelector('.btn-primary');
    regBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Registration will open in a separate modal or page!');
    });
});