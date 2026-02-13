document.addEventListener("DOMContentLoaded", () => {
    
    /* --- 1. LOGIKA BURGER MENU --- */
    const burger = document.querySelector(".burger");
    const navList = document.querySelector("nav");

    if (burger && navList) {
        burger.addEventListener("click", () => {
            navList.classList.toggle("nav-active");
            burger.classList.toggle("toggle-burger");
        });
    }

    /* --- 2. LOGIKA TEMA (DARK/LIGHT) --- */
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
    }

    /* --- 3. FITUR BARU: SMART STICKY NAVBAR --- */
    const nav = document.querySelector('.nav');
    let lastScrollTop = 0;
    const delta = 10; // Toleransi sensitivitas scroll

    window.addEventListener('scroll', () => {
        // Jangan jalankan logika jika menu mobile sedang terbuka
        if (navList.classList.contains('nav-active')) return;

        const currentScroll = window.scrollY;

        // A. Logika Transparan vs Glassy (Background)
        // Jika scroll lebih dari 50px dari atas, aktifkan mode Sticky (Kaca)
        if (currentScroll > 50) {
            nav.classList.add('sticky');
        } else {
            nav.classList.remove('sticky');
        }

        // B. Logika Muncul/Hilang (Arah Scroll)
        // Cek selisih scroll agar tidak terlalu sensitif
        if (Math.abs(lastScrollTop - currentScroll) <= delta) return;

        // Jika Scroll KE BAWAH & posisi bukan di paling atas
        if (currentScroll > lastScrollTop && currentScroll > 100) {
            nav.classList.add('nav-hidden'); // Sembunyikan navbar
        } else {
            // Jika Scroll KE ATAS
            nav.classList.remove('nav-hidden'); // Munculkan navbar
        }

        lastScrollTop = currentScroll;
    });

});

/* --- RESET FORM --- */
window.onbeforeunload = () => {
    for (const form of document.getElementsByTagName("form")) {
        form.reset();
    }
};