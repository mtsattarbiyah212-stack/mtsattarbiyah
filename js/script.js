
// Fungsi untuk menampilkan halaman yang dipilih
function showPage(pageId) {
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    
    // Sembunyikan menu navigasi di perangkat mobile setelah halaman dipilih
    const navLinks = document.getElementById('nav-links-overlay');
    if (navLinks && !navLinks.classList.contains('hidden')) {
        navLinks.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksOverlay = document.getElementById('nav-links-overlay');
    const closeMenu = document.getElementById('close-menu');

    // Tangani klik pada tombol menu hamburger untuk menampilkan overlay
    menuToggle.addEventListener('click', () => {
        navLinksOverlay.classList.remove('hidden');
    });
    
    // Tangani klik pada tombol tutup untuk menyembunyikan overlay
    closeMenu.addEventListener('click', () => {
        navLinksOverlay.classList.add('hidden');
    });

    // Set halaman beranda sebagai default saat dimuat
    showPage('home');
});

let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.gallery-slide');
    if (index >= slides.length) {
        currentSlide = 0; // Kembali ke slide pertama
    } else if (index < 0) {
        currentSlide = slides.length - 1; // Kembali ke slide terakhir
    } else {
        currentSlide = index;
    }
    
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === currentSlide) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Menampilkan slide pertama saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    showSlide(currentSlide);
});
