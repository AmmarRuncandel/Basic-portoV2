document.addEventListener("DOMContentLoaded", () => {
    
    const burger = document.querySelector(".burger");
    const navList = document.querySelector("nav");

    if (burger && navList) {
        burger.addEventListener("click", () => {
            navList.classList.toggle("nav-active");
            burger.classList.toggle("toggle-burger");
        });
    }

    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;

    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'light') {
        body.classList.remove('dark-mode');
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
        
            body.classList.toggle('dark-mode');
        
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                console.log("Mode: Dark Tersimpan"); 
            } else {
                localStorage.setItem('theme', 'light');
                console.log("Mode: Light Tersimpan"); 
            }
        });
    } else {
        console.error("Tombol dengan ID 'theme-toggle' tidak ditemukan! Cek index.html.");
    }

});

window.onbeforeunload = () => {
    for (const form of document.getElementsByTagName("form")) {
        form.reset();
    }
};