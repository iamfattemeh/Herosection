document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('menu');
    const closeBtn = document.getElementById('closeBtn');

    hamburger.addEventListener('click', () => {
        menu.classList.remove('hidden');
    });

    closeBtn.addEventListener('click', () => {
        menu.classList.add('hidden');
    });
});
