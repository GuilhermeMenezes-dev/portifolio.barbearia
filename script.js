const header = document.querySelector('header');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        header.style.backgroundColor = '#0d0d0d';
    } else {
        header.style.backgroundColor = '#1a1a1a';
    }
});