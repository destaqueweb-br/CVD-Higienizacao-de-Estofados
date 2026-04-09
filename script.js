// Header Scroll Effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '5px 0';
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.padding = '10px 0';
        header.style.boxShadow = 'none';
    }
});

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const nav = document.getElementById('nav');

mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        nav.classList.remove('active'); // Close mobile menu if open
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Offset for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Before and After Slider Logic
const sliders = document.querySelectorAll('.ba-images');

sliders.forEach(slider => {
    const sliderHandle = slider.querySelector('.ba-slider-handle');
    const rightImage = slider.querySelector('.ba-img-right');
    let isDragging = false;

    // Mouse Events
    slider.addEventListener('mousedown', (e) => {
        isDragging = true;
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        moveHandle(e.clientX, slider, sliderHandle, rightImage);
    });

    // Touch Events
    slider.addEventListener('touchstart', (e) => {
        isDragging = true;
    });

    window.addEventListener('touchend', () => {
        isDragging = false;
    });

    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        moveHandle(e.touches[0].clientX, slider, sliderHandle, rightImage);
    });
});

function moveHandle(clientX, slider, handle, rightImage) {
    const rect = slider.getBoundingClientRect();
    let x = clientX - rect.left; // x position within the element.

    // Limit boundaries
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percentage = (x / rect.width) * 100;
    
    handle.style.left = percentage + '%';
    // Update clip-path to show left/right image proportion
    rightImage.style.clipPath = `polygon(${percentage}% 0, 100% 0, 100% 100%, ${percentage}% 100%)`;
}

// Carousel Controls (Simple Sliding)
const carousel = document.getElementById('carousel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slides = document.querySelectorAll('.carousel-slide');
let currentSlide = 0;

function updateCarousel() {
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
}

if(nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        }
    });
}
