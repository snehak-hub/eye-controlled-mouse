let help = document.querySelector("#help");


// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Button hover effects
document.querySelectorAll('.primary-btn, .secondary-btn').forEach(button => {
    button.addEventListener('mouseenter', e => {
        e.target.style.transform = 'translateY(-2px)';
    });
    button.addEventListener('mouseleave', e => {
        e.target.style.transform = 'translateY(0)';
    });
});