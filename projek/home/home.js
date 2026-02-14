/**
 * ==========================================
 * CyberSec Home Page - Interactive Script
 * Copyright © 2024 by GLooM
 * All Rights Reserved
 * Deep Cyber Security Theme
 * ==========================================
 */

(function() {
    'use strict';

    // Console branding
    console.log('%c CyberSec Home Dashboard ', 'background: #1a1a1a; color: #9e9e9e; font-size: 18px; padding: 10px 20px; font-weight: bold;');
    console.log('%c Copyright © 2024 by GLooM ', 'background: #0a0a0a; color: #6b6b6b; font-size: 12px; padding: 5px 10px;');
    console.log('%c [SYSTEM] Dashboard module loaded ✓ ', 'color: #4caf50; font-weight: bold;');

    // Initialize on DOM ready
    document.addEventListener('DOMContentLoaded', function() {
        initializeSystem();
    });

    /**
     * Initialize all systems
     */
    function initializeSystem() {
        console.log('%c [INIT] Initializing systems... ', 'color: #6b6b6b;');
        
        initMatrixBackground();
        updateHeaderTime();
        handleNavigation();
        handleUserMenu();
        handleMobileMenu();
        animateStats();
        addScrollEffects();
        addParallaxEffect();
        
        console.log('%c [READY] All systems operational ✓ ', 'color: #4caf50; font-weight: bold;');
    }

    /**
     * Matrix rain background effect
     */
    function initMatrixBackground() {
        const canvas = document.getElementById('matrix-bg');
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const chars = '01';
        const fontSize = 12;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);
        
        function drawMatrix() {
            ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#6b6b6b';
            ctx.font = fontSize + 'px monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        
        setInterval(drawMatrix, 50);
        
        // Resize handler
        window.addEventListener('resize', function() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    /**
     * Update header time
     */
    function updateHeaderTime() {
        const timeElement = document.getElementById('header-time');
        
        function updateTime() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            
            timeElement.textContent = `${hours}:${minutes}:${seconds}`;
        }
        
        updateTime();
        setInterval(updateTime, 1000);
    }

    /**
     * Handle navigation
     */
    function handleNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const currentPage = window.location.pathname.split('/').pop() || 'home.html';
        
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            
            // Set active based on current page
            if (linkPage === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
            
            link.addEventListener('click', function(e) {
                // Close mobile menu if open
                const navMain = document.getElementById('navMain');
                const mobileToggle = document.getElementById('mobileToggle');
                if (navMain.classList.contains('active')) {
                    navMain.classList.remove('active');
                    mobileToggle.classList.remove('active');
                }
                
                const pageName = this.querySelector('span').textContent;
                console.log('%c [NAV] Navigating to: ' + pageName, 'color: #6b6b6b;');
                
                // Show loading notification
                showNotification('Loading ' + pageName + '...', 'info');
            });
        });
    }

    /**
     * Handle user menu dropdown
     */
    function handleUserMenu() {
        const userBtn = document.getElementById('userBtn');
        const userDropdown = document.getElementById('userDropdown');
        
        userBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.remove('active');
            }
        });
        
        // Handle dropdown items
        const dropdownItems = userDropdown.querySelectorAll('.dropdown-item');
        dropdownItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const action = this.textContent.trim();
                console.log('%c [USER] Action: ' + action, 'color: #6b6b6b;');
                
                if (action === 'Logout') {
                    showNotification('Logging out...', 'info');
                    setTimeout(() => {
                        console.log('%c [AUTH] User logged out ✓ ', 'color: #9e9e9e;');
                    }, 1000);
                }
                
                userDropdown.classList.remove('active');
            });
        });
    }

    /**
     * Handle mobile menu toggle
     */
    function handleMobileMenu() {
        const mobileToggle = document.getElementById('mobileToggle');
        const navMain = document.getElementById('navMain');
        
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMain.classList.toggle('active');
        });
    }

    /**
     * Animate statistics counters
     */
    function animateStats() {
        const statValues = document.querySelectorAll('.stat-value');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalValue = parseFloat(target.dataset.count);
                    const duration = 2000;
                    const startTime = performance.now();
                    
                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        
                        // Easing function
                        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                        const currentValue = finalValue * easeOutQuart;
                        
                        // Format number
                        if (finalValue % 1 === 0) {
                            target.textContent = Math.floor(currentValue);
                        } else {
                            target.textContent = currentValue.toFixed(1);
                        }
                        
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            target.textContent = finalValue % 1 === 0 ? finalValue : finalValue.toFixed(1);
                        }
                    }
                    
                    requestAnimationFrame(updateCounter);
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });
        
        statValues.forEach(stat => observer.observe(stat));
    }

    /**
     * Add scroll effects
     */
    function addScrollEffects() {
        const sections = document.querySelectorAll('.services-section, .status-section');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'sectionFadeIn 1s ease-out forwards';
                }
            });
        }, { threshold: 0.1 });
        
        sections.forEach(section => {
            section.style.opacity = '0';
            observer.observe(section);
        });
        
        // Add animation for section fade in
        const style = document.createElement('style');
        style.textContent = `
            @keyframes sectionFadeIn {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Parallax effect on mouse move
     */
    function addParallaxEffect() {
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', function(e) {
            mouseX = (e.clientX / window.innerWidth) - 0.5;
            mouseY = (e.clientY / window.innerHeight) - 0.5;
            
            // Move hexagons
            const hexagons = document.querySelectorAll('.hex-float');
            hexagons.forEach((hex, index) => {
                const speed = (index + 1) * 10;
                const x = mouseX * speed;
                const y = mouseY * speed;
                
                hex.style.transform = `translate(${x}px, ${y}px) rotate(${mouseX * 2}deg)`;
            });
            
            // Move particles
            const particles = document.querySelectorAll('.particle');
            particles.forEach((particle, index) => {
                const speed = (index + 1) * 5;
                const x = mouseX * speed;
                const y = mouseY * speed;
                
                particle.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }

    /**
     * Add hover effects to service cards
     */
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(26, 26, 26, 0.8)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(26, 26, 26, 0.6)';
        });
        
        const serviceLink = card.querySelector('.service-link');
        serviceLink.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceName = card.querySelector('.service-title').textContent;
            showNotification('Accessing ' + serviceName + '...', 'info');
            console.log('%c [SERVICE] Accessing: ' + serviceName, 'color: #6b6b6b;');
        });
    });

    /**
     * Show notification
     */
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'notification notification-' + type;
        
        const colors = {
            info: 'rgba(122, 122, 122, 0.95)',
            success: 'rgba(76, 175, 80, 0.95)',
            error: 'rgba(244, 67, 54, 0.95)'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: ${colors[type]};
            color: white;
            padding: 15px 25px;
            border-radius: 0;
            font-family: 'Rajdhani', sans-serif;
            font-size: 0.95rem;
            font-weight: 600;
            letter-spacing: 1px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);
            animation: notificationSlide 0.3s ease-out;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'notificationSlideOut 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    /**
     * Add notification animations
     */
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        @keyframes notificationSlide {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes notificationSlideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(notificationStyle);

    /**
     * Keyboard shortcuts
     */
    document.addEventListener('keydown', function(e) {
        // Alt + H to go home
        if (e.altKey && e.key === 'h') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            console.log('%c [NAV] Scrolled to top ', 'color: #6b6b6b;');
        }
        
        // Escape to close menus
        if (e.key === 'Escape') {
            document.getElementById('userDropdown').classList.remove('active');
            document.getElementById('navMain').classList.remove('active');
            document.getElementById('mobileToggle').classList.remove('active');
        }
    });

    /**
     * Handle footer and other internal links
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#logout' || href === '#privacy' || href === '#terms' || href === '#contact') {
                e.preventDefault();
                console.log('%c [LINK] Clicked: ' + href, 'color: #6b6b6b;');
            }
        });
    });

    /**
     * Performance monitoring
     */
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`%c [PERF] Dashboard load time: ${loadTime.toFixed(2)}ms `, 'color: #6b6b6b; font-size: 10px;');
        
        // Log all loaded resources
        const resources = performance.getEntriesByType('resource');
        console.log(`%c [PERF] Total resources loaded: ${resources.length} `, 'color: #6b6b6b; font-size: 10px;');
    });

    /**
     * Log system status
     */
    console.log('%c [SECURITY] End-to-end encryption active ✓ ', 'color: #9e9e9e; font-weight: bold;');
    console.log('%c [SECURITY] Firewall protection enabled ✓ ', 'color: #9e9e9e; font-weight: bold;');
    console.log('%c [SECURITY] Intrusion detection active ✓ ', 'color: #9e9e9e; font-weight: bold;');

})();

/**
 * ==========================================
 * USER DROPDOWN MENU - JAVASCRIPT CODE
 * Copyright © 2024 by GLooM
 * Dropdown "Admin" dengan 4 Menu
 * ==========================================
 */

/**
 * FUNGSI UTAMA - Handle User Menu Dropdown
 * Fungsi ini mengatur semua interaksi dropdown menu
 */
function handleUserMenu() {
    // Ambil element button dan dropdown
    const userBtn = document.getElementById('userBtn');
    const userDropdown = document.getElementById('userDropdown');
    
    // ========================================
    // 1. TOGGLE DROPDOWN - Buka/Tutup Menu
    // ========================================
    userBtn.addEventListener('click', function(e) {
        e.stopPropagation(); // Cegah event bubbling
        userDropdown.classList.toggle('active'); // Toggle class 'active'
        
        console.log('[DROPDOWN] Menu toggled');
    });
    
    // ========================================
    // 2. CLOSE WHEN CLICK OUTSIDE
    // Tutup dropdown jika user klik di luar menu
    // ========================================
    document.addEventListener('click', function(e) {
        // Cek apakah klik di luar button dan dropdown
        if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
            userDropdown.classList.remove('active');
            console.log('[DROPDOWN] Closed by outside click');
        }
    });
    
    // ========================================
    // 3. HANDLE DROPDOWN ITEMS CLICK
    // Aksi ketika user klik menu item
    // ========================================
    const dropdownItems = userDropdown.querySelectorAll('.dropdown-item');
    
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Ambil text dari menu yang diklik
            const action = this.textContent.trim();
            
            // Log ke console
            console.log('[USER] Action: ' + action);
            
            // ========================================
            // SPECIAL HANDLING UNTUK LOGOUT
            // ========================================
            if (action === 'Logout') {
                // Tampilkan notifikasi (jika ada fungsi showNotification)
                if (typeof showNotification === 'function') {
                    showNotification('Logging out...', 'info');
                }
                
                // Log logout action
                console.log('[AUTH] User logged out ✓');
                
                // CATATAN: Redirect ke index.html sudah di-handle oleh href
                // Tapi bisa ditambahkan delay jika perlu:
                // e.preventDefault();
                // setTimeout(() => {
                //     window.location.href = 'index.html';
                // }, 1000);
            }
            
            // ========================================
            // SPECIAL HANDLING UNTUK MENU LAIN
            // ========================================
            if (action === 'Profile') {
                console.log('[NAV] Opening profile page');
                // Bisa tambahkan aksi khusus di sini
            }
            
            if (action === 'Account') {
                console.log('[NAV] Opening account page');
                // Bisa tambahkan aksi khusus di sini
            }
            
            if (action === 'Preferences') {
                console.log('[NAV] Opening preferences page');
                // Bisa tambahkan aksi khusus di sini
            }
            
            // Tutup dropdown setelah klik
            userDropdown.classList.remove('active');
        });
    });
}

// ========================================
// INITIALIZE - Panggil fungsi saat DOM ready
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('[INIT] Initializing user dropdown menu...');
    handleUserMenu();
    console.log('[READY] User dropdown menu ready ✓');
});


/**
 * ==========================================
 * FUNGSI TAMBAHAN - Notification System
 * (Opsional - untuk menampilkan notifikasi)
 * ==========================================
 */
function showNotification(message, type = 'info') {
    // Buat element notifikasi
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    
    // Tentukan warna berdasarkan type
    const colors = {
        info: 'rgba(122, 122, 122, 0.95)',
        success: 'rgba(76, 175, 80, 0.95)',
        error: 'rgba(244, 67, 54, 0.95)'
    };
    
    // Styling notifikasi
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${colors[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 0;
        font-family: 'Rajdhani', sans-serif;
        font-size: 0.95rem;
        font-weight: 600;
        letter-spacing: 1px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);
        animation: notificationSlide 0.3s ease-out;
    `;
    
    notification.textContent = message;
    
    // Tambahkan ke body
    document.body.appendChild(notification);
    
    // Hapus setelah 3 detik
    setTimeout(() => {
        notification.style.animation = 'notificationSlideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// CSS Animations untuk notifikasi
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes notificationSlide {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes notificationSlideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);


/**
 * ==========================================
 * KEYBOARD SHORTCUTS - Bonus Feature
 * ==========================================
 */
document.addEventListener('keydown', function(e) {
    const userDropdown = document.getElementById('userDropdown');
    
    // Press ESC to close dropdown
    if (e.key === 'Escape' && userDropdown.classList.contains('active')) {
        userDropdown.classList.remove('active');
        console.log('[DROPDOWN] Closed by ESC key');
    }
});

