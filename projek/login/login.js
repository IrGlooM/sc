/**
 * ==========================================
 * CyberSec Login Page - Interactive Script
 * Copyright © 2024 by GLooM
 * All Rights Reserved
 * Deep Cyber Security Theme
 * ==========================================
 */

(function() {
    'use strict';

    // Console branding
    console.log('%c CyberSec Login System ', 'background: #1a1a1a; color: #9e9e9e; font-size: 16px; padding: 8px 15px; font-weight: bold;');
    console.log('%c Copyright © 2024 by GLooM ', 'background: #0a0a0a; color: #6b6b6b; font-size: 12px; padding: 5px 10px;');
    console.log('%c [SYSTEM] Authentication module loaded ', 'color: #9e9e9e; font-size: 10px;');

    // Wait for DOM
    document.addEventListener('DOMContentLoaded', function() {
        initializeSystem();
    });

    /**
     * Initialize all systems
     */
    function initializeSystem() {
        console.log('%c [INIT] Initializing security systems... ', 'color: #6b6b6b;');
        
        initMatrixEffect();
        updateSystemTime();
        handleFormSubmit();
        handlePasswordToggle();
        addInputEffects();
        addParallaxEffect();
        addTypingEffect();
        
        console.log('%c [READY] All systems operational ✓ ', 'color: #4caf50; font-weight: bold;');
    }

    /**
     * Matrix rain effect on canvas
     */
    function initMatrixEffect() {
        const canvas = document.getElementById('matrix-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const chars = '01';
        const fontSize = 14;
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
        
        window.addEventListener('resize', function() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    /**
     * Update system time display
     */
    function updateSystemTime() {
        const timeElement = document.getElementById('system-time');
        if (!timeElement) return;
        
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
     * Handle form submission - REDIRECT TO HOME.HTML ADDED
     */
    function handleFormSubmit() {
        const form = document.getElementById('loginForm');
        const loadingBar = document.getElementById('loadingBar');
        if (!form) return;
        const button = form.querySelector('.btn-login');
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (!username || !password) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            console.log('%c [AUTH] Initiating authentication sequence... ', 'color: #6b6b6b;');
            
            // Disable button
            button.disabled = true;
            button.style.opacity = '0.5';
            
            // Show loading
            if (loadingBar) loadingBar.classList.add('active');
            
            // Simulate authentication
            setTimeout(function() {
                console.log('%c [AUTH] Authentication successful ✓ ', 'color: #4caf50; font-weight: bold;');
                
                if (loadingBar) loadingBar.classList.remove('active');
                showNotification('Access Granted! Welcome, ' + username, 'success');
                
                // SAVE SESSION (Optional)
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("username", username);

                // REDIRECT TO HOME.HTML AFTER 1.5 SECONDS
                setTimeout(function() {
                    window.location.href = 'home.html';
                }, 1500);
                
            }, 2000);
        });
    }

    /**
     * Toggle password visibility
     */
    function handlePasswordToggle() {
        const toggleBtn = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');
        if (!toggleBtn || !passwordInput) return;
        const eyeOpen = toggleBtn.querySelector('.eye-open');
        const eyeClose = toggleBtn.querySelector('.eye-close');
        
        toggleBtn.addEventListener('click', function() {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            
            if (isPassword) {
                if (eyeOpen) eyeOpen.style.display = 'none';
                if (eyeClose) eyeClose.style.display = 'block';
            } else {
                if (eyeOpen) eyeOpen.style.display = 'block';
                if (eyeClose) eyeClose.style.display = 'none';
            }
        });
    }

    /**
     * Add input focus effects
     */
    function addInputEffects() {
        const inputs = document.querySelectorAll('.cyber-input');
        
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'translateX(2px)';
                playSound('focus');
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'translateX(0)';
            });
            
            input.addEventListener('input', function() {
                this.style.boxShadow = '0 0 20px rgba(158, 158, 158, 0.1)';
                setTimeout(() => {
                    this.style.boxShadow = '';
                }, 200);
            });
        });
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
            
            const hexagons = document.querySelectorAll('.hex-float');
            hexagons.forEach((hex, index) => {
                const speed = (index + 1) * 12;
                const x = mouseX * speed;
                const y = mouseY * speed;
                hex.style.transform = `translate(${x}px, ${y}px) rotate(${mouseX * 3}deg)`;
            });
            
            const particles = document.querySelectorAll('.circuit-particle');
            particles.forEach((particle, index) => {
                const speed = (index + 1) * 6;
                const x = mouseX * speed;
                const y = mouseY * speed;
                particle.style.transform = `translate(${x}px, ${y}px)`;
            });
            
            const loginBox = document.querySelector('.login-box');
            if (loginBox) {
                const tiltX = mouseY * 2;
                const tiltY = mouseX * 2;
                loginBox.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
            }
        });
    }

    /**
     * Typing effect for title
     */
    function addTypingEffect() {
        const title = document.querySelector('.login-title');
        if (!title) return;
        const originalText = title.textContent;
        
        setInterval(() => {
            if (Math.random() > 0.97) {
                const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
                const randomChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
                const randomIndex = Math.floor(Math.random() * originalText.length);
                
                title.textContent = 
                    originalText.substring(0, randomIndex) + 
                    randomChar + 
                    originalText.substring(randomIndex + 1);
                
                setTimeout(() => {
                    title.textContent = originalText;
                }, 50);
            }
        }, 2000);
    }

    /**
     * Show notification
     */
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'notification notification-' + type;
        notification.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            background: ${type === 'success' ? 'rgba(76, 175, 80, 0.9)' : 'rgba(244, 67, 54, 0.9)'};
            color: white;
            padding: 15px 25px;
            border-radius: 4px;
            font-family: 'Rajdhani', sans-serif;
            font-size: 0.95rem;
            letter-spacing: 1px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    function playSound(type) {
        console.log('%c [SOUND] ' + type, 'color: #6b6b6b; font-size: 9px;');
    }

    document.addEventListener('keydown', function(e) {
        const form = document.getElementById('loginForm');
        if (e.ctrlKey && e.key === 'Enter' && form) {
            form.dispatchEvent(new Event('submit'));
        }
        if (e.key === 'Escape' && form) {
            form.reset();
            console.log('%c [SYSTEM] Form cleared ', 'color: #6b6b6b;');
        }
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn { from { transform: translateX(400px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(400px); opacity: 0; } }
    `;
    document.head.appendChild(style);

})();