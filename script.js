// Toggle navbar menu
const navbarNav = document.querySelector('.navbar-nav');
const hamburgerMenu = document.querySelector('#hamburger-menu');
hamburgerMenu.onclick = () => {
    navbarNav.classList.toggle('active');
};

// hide navbar menu when clicked outside navbar
document.addEventListener('click', (e) => {
    if(!hamburgerMenu.contains(e.target) && !navbarNav.contains(e.target)) navbarNav.classList.remove('active');
});