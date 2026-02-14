/**
 * ==========================================
 * CyberSec Welcome Page - Interactive Script
 * Copyright © 2024 by GLooM
 * All Rights Reserved
 * ==========================================
 */

(function() {
    'use strict';

    // Console branding
    console.log('%c CyberSec Welcome Page ', 'background: #1a1a1a; color: #9e9e9e; font-size: 14px; padding: 5px 10px; font-weight: bold;');
    console.log('%c Copyright © 2024 by GLooM ', 'background: #0d0d0d; color: #6b6b6b; font-size: 12px; padding: 3px 8px;');

    // Wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', function() {
        initializePage();
    });

    /**
     * Initialize all page functionalities
     */
    function initializePage() {
        handleButtonClick();
        addParallaxEffect();
        addKeyboardNavigation();
        addDynamicEffects();
        
        console.log('%c Page Initialized Successfully ✓ ', 'color: #9e9e9e; font-size: 11px;');
    }

    /**
     * Handle main button click event - UPDATED to redirect to login.html
     */
    function handleButtonClick() {
        const button = document.querySelector('.btn-main');
        
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add click animation
                button.style.transform = 'scale(0.95)';
                button.style.filter = 'brightness(1.5)'; // Efek kilat saat diklik
                
                // Show welcome message in console (alert dihapus agar transisi lancar)
                console.log('%c Redirecting to Login... ', 'color: #00ff00; font-weight: bold;');

                setTimeout(() => {
                    button.style.transform = '';
                    
                    // PINDAH KE HALAMAN LOGIN
                    window.location.href = 'login.html';
                }, 300); // Jeda 300ms untuk feedback visual
            });
        }
    }

    /**
     * Show welcome alert or custom modal
     */
    function showWelcomeMessage() {
        const message = `
╔════════════════════════════════╗
║    SELAMAT DATANG DI CYBERSEC   ║
║                                ║
║    Modern & Minimalist Design  ║
║                                ║
║    © 2024 by GLooM             ║
╚════════════════════════════════╝
        `;
        
        console.log(message);
    }

    /**
     * Add parallax effect on mouse move
     */
    function addParallaxEffect() {
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', function(e) {
            mouseX = (e.clientX / window.innerWidth) - 0.5;
            mouseY = (e.clientY / window.innerHeight) - 0.5;
            
            // Move hexagon shapes
            const hexagons = document.querySelectorAll('.hex-shape');
            hexagons.forEach((hex, index) => {
                const speed = (index + 1) * 15;
                const x = mouseX * speed;
                const y = mouseY * speed;
                
                hex.style.transform = `translate(${x}px, ${y}px) rotate(${mouseX * 5}deg)`;
            });
            
            // Move particles slightly
            const particles = document.querySelectorAll('.particle');
            particles.forEach((particle, index) => {
                const speed = (index + 1) * 8;
                const x = mouseX * speed;
                const y = mouseY * speed;
                
                particle.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }

    /**
     * Add keyboard navigation support
     */
    function addKeyboardNavigation() {
        const button = document.querySelector('.btn-main');
        
        document.addEventListener('keydown', function(e) {
            // Enter key on focused button
            if (e.key === 'Enter' && document.activeElement === button) {
                button.click();
            }
            
            // Space key on focused button
            if (e.key === ' ' && document.activeElement === button) {
                e.preventDefault();
                button.click();
            }
        });
    }

    /**
     * Add dynamic visual effects
     */
    function addDynamicEffects() {
        const title = document.querySelector('.title');
        
        if (title) {
            setInterval(() => {
                if (Math.random() > 0.95) {
                    title.style.textShadow = `
                        ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #404040,
                        ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #6b6b6b
                    `;
                    
                    setTimeout(() => {
                        title.style.textShadow = '';
                    }, 100);
                }
            }, 3000);
        }
    }

    /**
     * Performance monitoring
     */
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`%c Page Load Time: ${loadTime.toFixed(2)}ms `, 'color: #6b6b6b; font-size: 10px;');
    });

})();