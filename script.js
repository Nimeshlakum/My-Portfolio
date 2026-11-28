
// Dark Mode - Dark by default
let darkmode = document.querySelector('#darkmode');

// Show sun icon initially
darkmode.classList.replace('bx-moon', 'bx-sun');

// Toggle theme
darkmode.onclick = () => {
    document.body.classList.toggle('active');

    if (document.body.classList.contains('active')) {
        darkmode.classList.replace('bx-sun', 'bx-moon');
    } else {
        darkmode.classList.replace('bx-moon', 'bx-sun');
    }
};
