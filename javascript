document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.getElementById('menu-icon');
    const mobileMenu = document.getElementById('mobile-menu');

    // 1. Mobile Menu Toggle
    if (menuIcon && mobileMenu) {
        menuIcon.addEventListener('click', () => {
            // Toggle class 'active' untuk menampilkan/menyembunyikan menu
            mobileMenu.classList.toggle('active');
            
            // Mengubah ikon burger menjadi close (X) untuk estetika
            if (mobileMenu.classList.contains('active')) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-times');
            } else {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            }
        });

        // Menutup menu mobile ketika tautan diklik (navigation)
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            });
        });
    }

    // 2. Shopping Cart Alert (Fungsi Sederhana)
    const cartIcon = document.getElementById('cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            alert('Your basket awaits! Start adding your favorite cheesecakes.');
            // Implementasi keranjang belanja nyata akan dilakukan di sini.
        });
    }

    // 3. Scroll Animation using Intersection Observer
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% elemen terlihat sebelum animasi dipicu
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Saat elemen terlihat, hapus dan tambahkan kelas untuk memicu animasi
                const classes = entry.target.className.split(' ').filter(c => c.startsWith('animate-'));
                entry.target.classList.remove(...classes);
                void entry.target.offsetWidth; // Force reflow (agar animasi ter-reset/terpanggil lagi)
                entry.target.classList.add(...classes);
                
                // Hentikan pengamatan setelah animasi berjalan (agar hanya terjadi sekali)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Amati semua elemen dengan kelas animasi
    document.querySelectorAll('.animate-slow-fade, .animate-pop-up').forEach(el => {
        observer.observe(el);
    });
});

// Fungsi untuk tombol 'Add to Basket'
function addToCart(itemName, price) {
    console.log(`${itemName} ($${price}) added to cart!`);
    alert(`"${itemName}" has been gracefully added to your basket.`);
    // Implementasi keranjang belanja nyata (misalnya, menambah item ke array atau lokal storage)
}