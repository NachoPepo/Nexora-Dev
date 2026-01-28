const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.25
    }
);

reveals.forEach(el => observer.observe(el));

/* Navbar toggle*/
const navbar = document.querySelector('.navbar');
const toggle = document.querySelector('.nav-toggle');

toggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
    });
});