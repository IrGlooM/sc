/**
 * Global Navigation System - CyberSec
 */
const NavigationSystem = {
    // Fungsi untuk pindah halaman tanpa refresh
    init: function() {
        const navLinks = document.querySelectorAll('.nav-item, .dropdown-item');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetPage = link.getAttribute('data-page');
                if (targetPage) {
                    e.preventDefault();
                    this.switchPage(targetPage);
                }
            });
        });
    },

    switchPage: function(pageId) {
        // 1. Sembunyikan semua section konten
        document.querySelectorAll('.content-section').forEach(section => {
            section.style.display = 'none';
            section.classList.remove('fade-in');
        });

        // 2. Tampilkan section yang dituju
        const target = document.getElementById(pageId);
        if (target) {
            target.style.display = 'block';
            target.classList.add('fade-in'); // Animasi halus
        }

        // 3. Update status aktif di Navbar (Visual)
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        // Tambahkan logic untuk menandai menu mana yang aktif
    }
};

document.addEventListener('DOMContentLoaded', () => NavigationSystem.init());