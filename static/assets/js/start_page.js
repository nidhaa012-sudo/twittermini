// Add subtle parallax effect on mouse move
document.addEventListener('mousemove', (e) => {
    const logo = document.querySelector('.logo svg');
    if (logo) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        logo.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// Simple button click feedback
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});


