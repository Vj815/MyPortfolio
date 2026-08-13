const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('closeBtn');

menuBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
});

document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if(window.innerWidth <= 768) {
            sidebar.classList.remove('active');
        }
        document.querySelectorAll('.sidebar-menu a').forEach(el => el.classList.remove('active'));
        link.classList.add('active');
    });
});