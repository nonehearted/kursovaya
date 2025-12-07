// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Fade-in animation on scroll
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Main slider functionality (для главной страницы)
const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('dots');
const slides = document.querySelectorAll('.slide');

if (slider && slides.length > 0) {
    let currentSlide = 0;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider();
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-play slider
    setInterval(nextSlide, 5000);
}

// Gallery slider functionality (для страницы hartland.html)
const gallerySlider = document.getElementById('gallerySlider');
const galleryPrevBtn = document.getElementById('galleryPrevBtn');
const galleryNextBtn = document.getElementById('galleryNextBtn');
const galleryDotsContainer = document.getElementById('galleryDots');
const gallerySlides = document.querySelectorAll('.gallery-slide');

if (gallerySlider && gallerySlides.length > 0) {
    let currentGallerySlide = 0;

    // Создаем точки для галереи
    gallerySlides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('gallery-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToGallerySlide(index));
        galleryDotsContainer.appendChild(dot);
    });

    const galleryDots = document.querySelectorAll('.gallery-dot');

    function updateGallerySlider() {
        gallerySlider.style.transform = `translateX(-${currentGallerySlide * 100}%)`;
        galleryDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentGallerySlide);
        });
    }

    function goToGallerySlide(index) {
        currentGallerySlide = index;
        updateGallerySlider();
    }

    function nextGallerySlide() {
        currentGallerySlide = (currentGallerySlide + 1) % gallerySlides.length;
        updateGallerySlider();
    }

    function prevGallerySlide() {
        currentGallerySlide = (currentGallerySlide - 1 + gallerySlides.length) % gallerySlides.length;
        updateGallerySlider();
    }

    if (galleryNextBtn) galleryNextBtn.addEventListener('click', nextGallerySlide);
    if (galleryPrevBtn) galleryPrevBtn.addEventListener('click', prevGallerySlide);

    // Автопрокрутка слайдера галереи
    let galleryInterval = setInterval(nextGallerySlide, 4000);

    // Останавливаем автопрокрутку при наведении
    const galleryContainer = document.querySelector('.gallery-slider-container');
    if (galleryContainer) {
        galleryContainer.addEventListener('mouseenter', () => {
            clearInterval(galleryInterval);
        });

        galleryContainer.addEventListener('mouseleave', () => {
            galleryInterval = setInterval(nextGallerySlide, 4000);
        });
    }

    // Инициализация
    updateGallerySlider();
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Предотвращение перехода при клике на элементы слайдера
document.querySelectorAll('.slider a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (e.target.closest('.slider-btn') || e.target.closest('.slider-nav')) {
            e.preventDefault();
        }
        if (e.target.closest('.dot') || e.target.closest('.slider-dots')) {
            e.preventDefault();
        }
    });
});

document.querySelectorAll('.slider-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});

document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});
