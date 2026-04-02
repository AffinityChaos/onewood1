const dropdownWrapper = document.getElementById('dropdown-wrapper');
const dropdown = document.getElementById('dropdown');
const angleDown = document.querySelector('.js-angle-down');

dropdownWrapper.addEventListener('mouseenter', () => {
    dropdown.classList.add('show');
    angleDown.classList.add('rotate')
});

dropdownWrapper.addEventListener('mouseleave', () => {

    dropdown.classList.remove('show');
    angleDown.classList.remove('rotate')

});

// optional click for mobile
dropdownWrapper.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('show');
});


// CLICK OUTSIDE
document.addEventListener('click', (e) => {
    if (!dropdownWrapper.contains(e.target)) {
        dropdown.classList.add('d-none');
    }
});

// ESC CLOSE
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        dropdown.classList.add('d-none');
    }
});

const hamburger = document.querySelector('.js-hamburger-menu');
const mobileNavbar = document.querySelector('.js-mobile-navbar')
hamburger.addEventListener('click', () => {
    const icon = hamburger.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-x');
    } else {
        icon.classList.remove('fa-x');
        icon.classList.add('fa-bars');
    }
    mobileNavbar.classList.toggle('show');
})
