document.addEventListener('DOMContentLoaded', () => {

    const cursor = document.getElementById('cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });

    const links = document.querySelectorAll('a, button, .project-item');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => cursor.style.transform += ' scale(3)');
        link.addEventListener('mouseleave', () => cursor.style.transform = cursor.style.transform.replace(' scale(3)', ''));
    });

    const projectItems = document.querySelectorAll('.project-item');
    const hoverReveal = document.querySelector('.hover-reveal');
    const hoverImg = document.querySelector('.hover-reveal__img');

    projectItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            hoverImg.src = item.getAttribute('data-img');
            hoverReveal.style.opacity = '1';
        });

        item.addEventListener('mouseleave', () => {
            hoverReveal.style.opacity = '0';
        });

        item.addEventListener('mousemove', (e) => {
            let x = e.clientX + 20;
            let y = e.clientY - 150;
            hoverReveal.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    const themeBtn = document.getElementById('theme-toggle');
    const themeText = document.getElementById('theme-text');
    const html = document.documentElement;

    themeBtn.addEventListener('click', () => {
        const isDark = html.getAttribute('data-theme') === 'dark';
        const newTheme = isDark ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        if (themeText) {
            themeText.innerText = newTheme === 'dark' ? 'Dark Mode' : 'Light Mode';
        }
    });

    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    if (themeText) {
        themeText.innerText = savedTheme === 'dark' ? 'Dark Mode' : 'Light Mode';
    }
});