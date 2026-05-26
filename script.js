/**
 * SCRIPT JAVASCRIPT MANDIRI NUSA EDUTRIP
 * Logika interaksi web sederhana agar mudah dipelajari oleh pemula.
 */

document.addEventListener("DOMContentLoaded", function() {

    // ==========================================================================
    // 1. KONTROL INTERAKSI NAVBAR MOBILE (HAMBURGER MENU)
    // ==========================================================================
    const mobileMenuBtn = document.getElementById("mobile-menu");
    const navMenu = document.querySelector(".nav-menu");

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener("click", function() {
            // Mengaktifkan/menonaktifkan status aktif menu dan bentuk tombol silang (X)
            mobileMenuBtn.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

    // Otomatis menutup menu drop-down ketika salah satu link navigasi diklik
    const navLinks = document.querySelectorAll(".nav-menu a");
    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            if (navMenu.classList.contains("active")) {
                mobileMenuBtn.classList.remove("active");
                navMenu.classList.remove("active");
            }
        });
    });

    // ==========================================================================
    // 2. SMOOTH SCROLL (NAVIGASI EFEK HALUS SAAT KLIK MENU)
    // ==========================================================================
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    smoothLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); // Mencegah perpindahan instan default browser
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==========================================================================
    // 3. REVEAL ANIMATION (EFEK MUNCUL SAAT ELEMENT DI-SCROLL)
    // ==========================================================================
    const animatedSections = document.querySelectorAll('.section-animate');

    function checkScrollAnimation() {
        // Titik pemicu munculnya objek (85% dari tinggi layar saat ini)
        const triggerPoint = window.innerHeight * 0.85; 

        animatedSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < triggerPoint) {
                section.classList.add('visible'); // Menyalakan animasi CSS (.visible)
            }
        });
    }

    // Jalankan satu kali saat web pertama dimuat
    checkScrollAnimation();
    // Jalankan terus setiap pengguna melakukan scroll halaman
    window.addEventListener('scroll', checkScrollAnimation);

    // ==========================================================================
    // 4. METODE FALLBACK OTOMATIS JIKA LINK GAMBAR RUSAK ATAU KOSONG
    // ==========================================================================
    const images = document.querySelectorAll('.img-load');
    
    images.forEach(img => {
        // Deteksi jika link gambar mengembalikan error pemuatan
        img.addEventListener('error', function() {
            this.style.display = 'none'; // Sembunyikan elemen gambar asli yang rusak
            
            // Tampilkan kotak abu-abu bertuliskan fallback teks di atasnya
            const fallbackBox = this.previousElementSibling;
            if (fallbackBox && fallbackBox.classList.contains('image-fallback')) {
                fallbackBox.style.display = 'block';
            }
        });

        // Deteksi pemicu manual apabila placeholder link masih bawaan sistem/kosong
        const currentSrc = img.getAttribute('src');
        if (!currentSrc || currentSrc.trim() === "" || currentSrc.includes('[GANTI')) {
            img.dispatchEvent(new Event('error'));
        }
    });

});