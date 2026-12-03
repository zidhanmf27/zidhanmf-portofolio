// ============================================
// WEBSITE PORTOFOLIO - JAVASCRIPT UTAMA
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initSpotlight();
    initMobileMenu();
    initGreeting();
    initContactForm();
    initCopyEmail();
    initSmoothScroll();
    initScrollReveal();
    initCarousels();
    initLightbox();
    initCertAccordion();
});

// ============================================
// 1. EFEK SPOTLIGHT DESKTOP
// ============================================
function initSpotlight() {
    const body = document.body;

    setTimeout(() => {
        body.classList.add('spotlight-active');
    }, 100);

    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        body.style.setProperty('--mouse-x', `${x}%`);
        body.style.setProperty('--mouse-y', `${y}%`);
    });
}

// ============================================
// 2. MENU MOBILE
// ============================================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!mobileMenuBtn || !mobileMenu) return;

    mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
}

// ============================================
// 3. SAPAAN TYPEWRITER (HALAMAN BERANDA)
// ============================================
function initGreeting() {
    const userNameElement = document.getElementById('user-name');
    if (!userNameElement) return;

    const savedName = localStorage.getItem('userName');
    const greetingName = savedName && savedName.trim().length >= 2 ? savedName.trim() : 'Pengunjung';
    displayUserName(userNameElement, greetingName);
}

function displayUserName(element, userName) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.textContent = userName;
        return;
    }

    element.textContent = '';
    element.classList.add('typing-cursor');

    let index = 0;
    const speedMs = 110;

    function typeNextChar() {
        if (index < userName.length) {
            element.textContent += userName.charAt(index);
            index += 1;
            setTimeout(typeNextChar, speedMs);
        }
    }

    setTimeout(typeNextChar, 350);
}

// ============================================
// 4. FORM KONTAK & VALIDASI
// ============================================
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const sendAnotherBtn = document.getElementById('send-another');
    if (!contactForm) return;

    const fields = contactForm.querySelectorAll('input, select, textarea');
    fields.forEach((field) => {
        const eventName = field.tagName === 'SELECT' ? 'change' : 'input';
        field.addEventListener(eventName, () => clearFieldError(field));
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearAllErrors(contactForm);

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();

        let isValid = true;

        if (!name) {
            showFieldError('name', 'Nama wajib diisi.');
            isValid = false;
        } else if (name.length < 3) {
            showFieldError('name', 'Nama minimal 3 karakter.');
            isValid = false;
        } else if (!/^[a-zA-ZÀ-ÿ\s.'-]+$/.test(name)) {
            showFieldError('name', 'Nama hanya boleh berisi huruf, spasi, titik, apostrof, atau tanda hubung.');
            isValid = false;
        }

        if (!email) {
            showFieldError('email', 'Email wajib diisi.');
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showFieldError('email', 'Masukkan alamat email yang valid.');
            isValid = false;
        }

        if (!subject) {
            showFieldError('subject', 'Subjek pesan wajib dipilih.');
            isValid = false;
        }

        if (!message) {
            showFieldError('message', 'Pesan wajib diisi.');
            isValid = false;
        } else if (message.length < 10) {
            showFieldError('message', 'Pesan minimal 10 karakter.');
            isValid = false;
        }

        if (isValid) {
            displaySubmission(name, email, subject, message);
        }
    });

    if (sendAnotherBtn) {
        sendAnotherBtn.addEventListener('click', () => {
            contactForm.reset();
            contactForm.classList.remove('hidden');
            document.getElementById('submission-result').classList.add('hidden');
            clearAllErrors(contactForm);
            contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    const wrapper = field.closest('div');
    const errorElement = wrapper ? wrapper.querySelector('.error-message') : null;
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
    }
    field.classList.add('border-red-500');
}

function clearFieldError(field) {
    const wrapper = field.closest('div');
    const errorElement = wrapper ? wrapper.querySelector('.error-message') : null;
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.add('hidden');
    }
    field.classList.remove('border-red-500');
}

function clearAllErrors(form) {
    form.querySelectorAll('.error-message').forEach((error) => {
        error.textContent = '';
        error.classList.add('hidden');
    });
    form.querySelectorAll('input, select, textarea').forEach((field) => {
        field.classList.remove('border-red-500');
    });
}

function displaySubmission(name, email, subject, message) {
    const timestamp = new Date().toLocaleString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    // Menggunakan textContent mencegah XSS tanpa mengubah karakter asli (mis. &)
    document.getElementById('result-name').textContent = name;
    document.getElementById('result-subject').textContent = subject;
    document.getElementById('result-email').textContent = email;
    document.getElementById('result-message').textContent = message;
    document.getElementById('result-timestamp').textContent = timestamp;

    document.getElementById('contact-form').classList.add('hidden');
    const resultContainer = document.getElementById('submission-result');
    resultContainer.classList.remove('hidden');

    const emailSubjectLine = encodeURIComponent(`[Kontak Portofolio] ${subject} - dari ${name}`);
    const emailBodyText = encodeURIComponent(
        `Halo Zidhan,\n\n` +
        `Anda menerima pesan baru melalui form kontak portofolio:\n\n` +
        `- Nama: ${name}\n` +
        `- Email: ${email}\n` +
        `- Subjek: ${subject}\n\n` +
        `Pesan:\n${message}\n\n` +
        `Salam,\n${name}`
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=zidhanmaulafatih@gmail.com&su=${emailSubjectLine}&body=${emailBodyText}`;
    const gmailBtn = document.getElementById('gmail-redirect-btn');
    if (gmailBtn) {
        gmailBtn.href = gmailUrl;
    }

    const mailtoBtn = document.getElementById('mailto-fallback-btn');
    if (mailtoBtn) {
        mailtoBtn.href = `mailto:zidhanmaulafatih@gmail.com?subject=${emailSubjectLine}&body=${emailBodyText}`;
    }

    const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
    submissions.push({ name, email, subject, message, timestamp });
    localStorage.setItem('formSubmissions', JSON.stringify(submissions));

    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    }, 1200);
}

// ============================================
// 5. SALIN ALAMAT EMAIL SEKALI KLIK
// ============================================
function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    const feedback = document.getElementById('copy-email-text');
    if (!copyBtn || !feedback) return;

    const email = copyBtn.getAttribute('data-email');
    if (!email) return;

    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(email);
            const original = feedback.textContent;
            feedback.textContent = 'Email tersalin!';
            setTimeout(() => {
                feedback.textContent = original;
            }, 2000);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    });
}

// ============================================
// 6. SMOOTH SCROLL ANCHOR
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;

            const targetElement = document.getElementById(href.substring(1));
            if (!targetElement) return;

            e.preventDefault();
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });

            const mobileMenu = document.getElementById('mobile-menu');
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

// ============================================
// 7. ANIMASI FADE IN SAAT SCROLL
// ============================================
function initScrollReveal() {
    const elements = document.querySelectorAll('.glass-effect, .hover-lift');
    if (!elements.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
}

// ============================================
// 8. CAROUSEL PROYEK & LIGHTBOX PRATINJAU
// ============================================
const carouselState = {};
let openLightboxFn = null;

function setCarouselSlide(id, targetIndex) {
    const imgs = document.querySelectorAll(`.carousel-img[data-carousel="${id}"]`);
    const dots = document.querySelectorAll(`.carousel-dot[data-carousel="${id}"]`);
    if (!imgs.length) return;

    const total = imgs.length;
    const nextIndex = ((targetIndex % total) + total) % total;
    carouselState[id] = nextIndex;

    imgs.forEach((img, i) => {
        const isActive = i === nextIndex;
        img.style.opacity = isActive ? '1' : '0';
        img.style.pointerEvents = isActive ? 'auto' : 'none';
    });

    dots.forEach((dot, i) => {
        const isActive = i === nextIndex;
        dot.style.opacity = isActive ? '1' : '0.4';
        dot.classList.toggle('w-4', isActive);
        dot.classList.toggle('w-1.5', !isActive);
    });
}

function initCarousels() {
    const carousels = document.querySelectorAll('[data-carousel-container]');
    if (!carousels.length) return;

    carousels.forEach((container) => {
        const id = container.getAttribute('data-carousel-container');
        setCarouselSlide(id, 0);

        const prevBtn = container.querySelector('[data-carousel-prev]');
        const nextBtn = container.querySelector('[data-carousel-next]');

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                setCarouselSlide(id, (carouselState[id] || 0) - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                setCarouselSlide(id, (carouselState[id] || 0) + 1);
            });
        }

        container.querySelectorAll(`.carousel-dot[data-carousel="${id}"]`).forEach((dot) => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                setCarouselSlide(id, parseInt(dot.dataset.dot, 10));
            });
        });

        container.querySelectorAll(`.carousel-img[data-carousel="${id}"]`).forEach((img) => {
            img.addEventListener('click', () => {
                if (openLightboxFn) {
                    openLightboxFn(id, parseInt(img.dataset.index, 10));
                }
            });
        });

        // Dukungan swipe sentuh untuk mobile
        let touchStartX = 0;
        container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        container.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 40) {
                setCarouselSlide(id, (carouselState[id] || 0) + (diff < 0 ? 1 : -1));
            }
        }, { passive: true });
    });
}

function initLightbox() {
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCounter = document.getElementById('lightbox-counter');
    if (!lb || !lbImg || !lbCounter) return;

    let lbImages = [];
    let lbAlts = [];
    let lbIndex = 0;

    function updateLightbox() {
        lbImg.src = lbImages[lbIndex];
        lbImg.alt = lbAlts[lbIndex] || 'Pratinjau Proyek';
        lbCounter.textContent = `${lbAlts[lbIndex] || 'Pratinjau'} — ${lbIndex + 1} / ${lbImages.length}`;
    }

    function closeLightbox() {
        lb.classList.add('opacity-0', 'pointer-events-none');
        document.body.style.overflow = '';
    }

    function moveLightbox(dir) {
        if (!lbImages.length) return;
        lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
        updateLightbox();
    }

    openLightboxFn = (carouselId, startIndex) => {
        const imgs = Array.from(document.querySelectorAll(`.carousel-img[data-carousel="${carouselId}"]`));
        if (!imgs.length) return;

        lbImages = imgs.map((img) => img.src);
        lbAlts = imgs.map((img) => img.alt);
        lbIndex = startIndex || 0;
        updateLightbox();
        lb.classList.remove('opacity-0', 'pointer-events-none');
        document.body.style.overflow = 'hidden';
    };

    lb.addEventListener('click', (e) => {
        if (e.target === lb) closeLightbox();
    });

    const closeBtn = lb.querySelector('[data-lightbox-close]');
    const prevBtn = lb.querySelector('[data-lightbox-prev]');
    const nextBtn = lb.querySelector('[data-lightbox-next]');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => moveLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => moveLightbox(1));

    document.addEventListener('keydown', (e) => {
        if (lb.classList.contains('opacity-0')) return;
        if (e.key === 'ArrowLeft') moveLightbox(-1);
        if (e.key === 'ArrowRight') moveLightbox(1);
        if (e.key === 'Escape') closeLightbox();
    });

    let touchStartX = 0;
    lb.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lb.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
            moveLightbox(diff < 0 ? 1 : -1);
        }
    }, { passive: true });
}

// ============================================
// 9. AKORDEON SERTIFIKAT INTERAKTIF (PDF VIEWER)
// ============================================
function initCertAccordion() {
    const certCards = document.querySelectorAll('.cert-card');
    if (!certCards.length) return;

    certCards.forEach((card) => {
        const header = card.querySelector('.cert-toggle');
        const container = card.querySelector('.cert-pdf-container');
        const iframe = card.querySelector('iframe');
        const arrowIcon = card.querySelector('.arrow-icon');
        const pdfSrc = card.getAttribute('data-pdf');

        if (!header || !container || !iframe || !arrowIcon || !pdfSrc) return;

        header.addEventListener('click', () => {
            const isOpen = !container.classList.contains('h-0');

            certCards.forEach((otherCard) => {
                if (otherCard === card) return;
                const otherContainer = otherCard.querySelector('.cert-pdf-container');
                const otherIframe = otherCard.querySelector('iframe');
                const otherArrow = otherCard.querySelector('.arrow-icon');
                const otherHeader = otherCard.querySelector('.cert-toggle');

                if (otherContainer && !otherContainer.classList.contains('h-0')) {
                    otherContainer.classList.add('h-0');
                    otherContainer.style.height = '0px';
                    if (otherArrow) otherArrow.classList.remove('rotate-180');
                    if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
                    if (otherIframe) otherIframe.src = '';
                }
            });

            if (isOpen) {
                container.classList.add('h-0');
                container.style.height = '0px';
                arrowIcon.classList.remove('rotate-180');
                header.setAttribute('aria-expanded', 'false');
                setTimeout(() => {
                    if (container.classList.contains('h-0')) {
                        iframe.src = '';
                    }
                }, 500);
            } else {
                if (!iframe.src || iframe.src === window.location.href) {
                    iframe.src = `${pdfSrc}#toolbar=0`;
                }
                container.classList.remove('h-0');
                container.style.height = `${container.scrollHeight}px`;
                arrowIcon.classList.add('rotate-180');
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });
}
