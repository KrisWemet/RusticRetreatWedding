/* ============================================
   MAIN JAVASCRIPT
   Interactive functionality for Rustic Retreat Weddings

   EDIT INSTRUCTIONS:
   - Mobile menu behavior: See mobileMenu section
   - Form submission: Update submitForm function
   - Scroll behavior: Adjust smoothScroll settings
   - Animation triggers: Modify observerOptions
   ============================================ */

// ============================================
// MOBILE MENU TOGGLE
// Edit: Change menu behavior
// ============================================
const mobileMenu = {
    init() {
        const toggle = document.querySelector('.mobile-menu-toggle');
        const menu = document.querySelector('.nav-menu');

        if (!toggle || !menu) return;

        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            menu.classList.toggle('active');

            // Prevent body scroll when menu is open
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                menu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!toggle.contains(e.target) && !menu.contains(e.target)) {
                toggle.classList.remove('active');
                menu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
};

// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// Edit: Adjust scroll behavior and offset
// ============================================
const smoothScroll = {
    init() {
        const links = document.querySelectorAll('a[href^="#"]');
        const headerOffset = 80; // Adjust based on fixed header height

        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                // Ignore empty hash
                if (href === '#') return;

                const target = document.querySelector(href);

                if (target) {
                    e.preventDefault();

                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = targetPosition - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

// ============================================
// STICKY HEADER ON SCROLL
// Edit: Change when header becomes sticky
// ============================================
const stickyHeader = {
    init() {
        const header = document.querySelector('.site-header');
        if (!header) return;

        let lastScroll = 0;
        const scrollThreshold = 100; // Pixels to scroll before header changes

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            // Add shadow when scrolled
            if (currentScroll > scrollThreshold) {
                header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
            }

            lastScroll = currentScroll;
        });
    }
};

// ============================================
// SCROLL TO TOP BUTTON
// Edit: Change visibility threshold
// ============================================
const scrollToTop = {
    init() {
        // Create scroll to top button
        const button = document.createElement('button');
        button.className = 'scroll-to-top';
        button.innerHTML = '↑';
        button.setAttribute('aria-label', 'Scroll to top');
        document.body.appendChild(button);

        const showButtonAt = 300; // Pixels from top

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > showButtonAt) {
                button.classList.add('visible');
            } else {
                button.classList.remove('visible');
            }
        });

        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
};

// ============================================
// FORM VALIDATION & SUBMISSION
// Edit: Add your form submission endpoint
// ============================================
const contactForm = {
    init() {
        const form = document.getElementById('wedding-inquiry-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            // Basic validation
            if (!this.validateForm(data)) {
                this.showMessage('Please fill in all required fields.', 'error');
                return;
            }

            // Show loading state
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            try {
                // EDIT THIS: Replace with your actual form submission endpoint
                // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })

                // Simulate form submission (remove this in production)
                await this.simulateSubmission(data);

                // Success
                this.showMessage('Thank you! We\'ll be in touch soon.', 'success');
                form.reset();
            } catch (error) {
                // Error
                this.showMessage('Oops! Something went wrong. Please try again.', 'error');
                console.error('Form submission error:', error);
            } finally {
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });
    },

    validateForm(data) {
        // Check required fields
        return data.name && data.email && data.message;
    },

    simulateSubmission(data) {
        // Simulated API call - REPLACE THIS with actual submission
        return new Promise((resolve) => {
            console.log('Form submitted with data:', data);
            setTimeout(resolve, 1500);
        });
    },

    showMessage(message, type) {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `alert alert-${type} form-message`;
        messageDiv.textContent = message;

        // Insert message
        const form = document.getElementById('wedding-inquiry-form');
        form.insertAdjacentElement('beforebegin', messageDiv);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);

        // Scroll to message
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
};

// ============================================
// LAZY LOADING IMAGES
// Improves performance by loading images as they enter viewport
// ============================================
const lazyLoadImages = {
    init() {
        const images = document.querySelectorAll('img[loading="lazy"]');

        if ('loading' in HTMLImageElement.prototype) {
            // Browser supports native lazy loading
            return;
        }

        // Fallback for browsers without native lazy loading
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('image-placeholder');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => {
            img.classList.add('image-placeholder');
            imageObserver.observe(img);
        });
    }
};

// ============================================
// FADE-IN ANIMATION ON SCROLL
// Elements fade in as they enter viewport
// Edit: Change animation threshold
// ============================================
const scrollAnimations = {
    init() {
        const observerOptions = {
            threshold: 0.1, // Trigger when 10% of element is visible
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Add animation to specific elements
        const animatedElements = document.querySelectorAll(`
            .feature-card,
            .venue-item,
            .gallery-item,
            .package-card,
            .testimonial-card
        `);

        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
};

// ============================================
// GALLERY LIGHTBOX (Optional)
// Click to enlarge gallery images
// ============================================
const galleryLightbox = {
    init() {
        const galleryItems = document.querySelectorAll('.gallery-item img');

        galleryItems.forEach(img => {
            img.addEventListener('click', () => {
                this.openLightbox(img.src, img.alt);
            });
        });
    },

    openLightbox(src, alt) {
        // Create lightbox overlay
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-overlay"></div>
            <div class="lightbox-content">
                <img src="${src}" alt="${alt}">
                <button class="lightbox-close" aria-label="Close">&times;</button>
            </div>
        `;

        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        // Add styles if not in CSS
        this.addLightboxStyles();

        // Close on click
        const close = () => {
            lightbox.remove();
            document.body.style.overflow = '';
        };

        lightbox.querySelector('.lightbox-close').addEventListener('click', close);
        lightbox.querySelector('.lightbox-overlay').addEventListener('click', close);

        // Close on escape key
        document.addEventListener('keydown', function escapeClose(e) {
            if (e.key === 'Escape') {
                close();
                document.removeEventListener('keydown', escapeClose);
            }
        });
    },

    addLightboxStyles() {
        if (document.getElementById('lightbox-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'lightbox-styles';
        styles.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            }
            .lightbox-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.9);
            }
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90vh;
                z-index: 1;
            }
            .lightbox-content img {
                max-width: 100%;
                max-height: 90vh;
                object-fit: contain;
            }
            .lightbox-close {
                position: absolute;
                top: -40px;
                right: 0;
                background: transparent;
                border: none;
                color: white;
                font-size: 40px;
                cursor: pointer;
                padding: 0;
                line-height: 1;
                transition: opacity 0.2s ease;
            }
            .lightbox-close:hover {
                opacity: 0.7;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
};

// ============================================
// UPDATE CURRENT YEAR IN FOOTER
// Automatically updates copyright year
// ============================================
const updateYear = {
    init() {
        const yearElements = document.querySelectorAll('.current-year');
        const currentYear = new Date().getFullYear();

        yearElements.forEach(el => {
            el.textContent = currentYear;
        });

        // Also update any hardcoded years in footer
        const footer = document.querySelector('.footer-bottom p');
        if (footer) {
            footer.innerHTML = footer.innerHTML.replace(/©\s*\d{4}/, `© ${currentYear}`);
        }
    }
};

// ============================================
// INITIALIZE ALL MODULES
// Edit: Comment out modules you don't want to use
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎉 Rustic Retreat Weddings - Website Loaded');

    // Initialize all modules
    mobileMenu.init();
    smoothScroll.init();
    stickyHeader.init();
    scrollToTop.init();
    contactForm.init();
    lazyLoadImages.init();
    scrollAnimations.init();
    galleryLightbox.init();
    updateYear.init();
});

// ============================================
// UTILITY FUNCTIONS
// Reusable helper functions
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export for use in other scripts if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        mobileMenu,
        smoothScroll,
        contactForm,
        debounce,
        throttle
    };
}
