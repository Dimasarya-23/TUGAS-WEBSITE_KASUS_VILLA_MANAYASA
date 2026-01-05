document.addEventListener('DOMContentLoaded', () => {
    // ===================================================
    // 1. LANGUAGE SWITCHER (EN/ID)
    // ===================================================
    const langEn = document.querySelectorAll('.text-en');
    const langId = document.querySelectorAll('.text-id');
    const langSwitcherLinks = document.querySelectorAll('.language-switcher a');

    // Default language is English (EN)
    let currentLang = 'en';

    function updateLanguageDisplay() {
        langEn.forEach(el => el.classList.toggle('hidden', currentLang !== 'en'));
        langId.forEach(el => el.classList.toggle('hidden', currentLang !== 'id'));

        // Update active class on switcher links
        langSwitcherLinks.forEach(link => {
            if (link.classList.contains(`lang-${currentLang}`)) {
                link.classList.add('active-lang');
            } else {
                link.classList.remove('active-lang');
            }
        });
    }

    langSwitcherLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (link.classList.contains('lang-en')) {
                currentLang = 'en';
            } else if (link.classList.contains('lang-id')) {
                currentLang = 'id';
            }
            updateLanguageDisplay();
        });
    });

    // Initialize display
    updateLanguageDisplay();


    // ===================================================
    // 2. HERO BACKGROUND SLIDER (Index & About)
    // ===================================================
    const heroImages = [
        'assets/hero-1.jpg', // Ganti dengan path gambar Anda
        'assets/hero-2.jpg', // Ganti dengan path gambar Anda
        'assets/hero-3.png' // Ganti dengan path gambar Anda
    ];
    let currentHeroIndex = 0;

    // Logic for index.html hero slider
    const heroSlider = document.getElementById('hero-slider');
    if (heroSlider) {
        heroSlider.style.backgroundImage = `url(${heroImages[currentHeroIndex]})`;

        function changeHeroSlide() {
            currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
            heroSlider.style.backgroundImage = `url(${heroImages[currentHeroIndex]})`;
        }

        // Change every 5 seconds
        setInterval(changeHeroSlide, 5000);
    }

    // Logic for about.html hero slider (if element exists)
    const heroSliderAbout = document.getElementById('hero-slider-about');
    if (heroSliderAbout) {
        heroSliderAbout.style.backgroundImage = `url(${heroImages[currentHeroIndex]})`;

        function changeHeroSlideAbout() {
            currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
            heroSliderAbout.style.backgroundImage = `url(${heroImages[currentHeroIndex]})`;
        }

        // Change every 5 seconds
        setInterval(changeHeroSlideAbout, 5000);
    }


// ===================================================
// 3. ROOM & GALLERY CAROUSEL SLIDER (FIXED)
// ===================================================

const slideIndexes = {};

// Fungsi Inisialisasi
function initializeSlider(sliderId, dotsId, slideCount) {
    slideIndexes[sliderId] = 0;
    const dotsContainer = document.getElementById(dotsId);

    if (!dotsContainer) return; 

    // Bersihkan dots jika sudah ada (mencegah duplikasi)
    dotsContainer.innerHTML = '';

    // Create dots secara dinamis
    for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        dot.dataset.slideIndex = i;
        dot.addEventListener('click', () => {
            currentSlide(i, sliderId);
        });
        dotsContainer.appendChild(dot);
    }

    showSlides(0, sliderId);
}

function showSlides(n, sliderId) {
    const sliderInner = document.getElementById(`${sliderId}-slider-inner`);
    // Perbaikan selektor agar lebih spesifik
    const slides = sliderInner ? sliderInner.querySelectorAll('.slide') : [];
    const dotsContainer = document.getElementById(`dots-${sliderId}`);
    const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];

    if (slides.length === 0) return;

    if (n >= slides.length) { slideIndexes[sliderId] = 0; }
    else if (n < 0) { slideIndexes[sliderId] = slides.length - 1; }
    else { slideIndexes[sliderId] = n; }

    // Logic Sembunyikan/Tampilkan
    slides.forEach(slide => slide.style.display = 'none');
    dots.forEach(dot => dot.classList.remove('active'));

    slides[slideIndexes[sliderId]].style.display = 'block';
    if (dots[slideIndexes[sliderId]]) {
        dots[slideIndexes[sliderId]].classList.add('active');
    }
}

// INI KUNCINYA: Nama harus moveRoomSlide agar sinkron dengan HTML index kamu
window.moveRoomSlide = function(n, sliderId) {
    slideIndexes[sliderId] += n;
    showSlides(slideIndexes[sliderId], sliderId);
}

// Tambahkan juga alias moveSlide jika di About.html kamu pakai nama itu
window.moveSlide = window.moveRoomSlide;

function currentSlide(n, sliderId) {
    slideIndexes[sliderId] = n;
    showSlides(slideIndexes[sliderId], sliderId);
}

// --- Re-Inisialisasi agar ID sesuai dengan HTML ---
// --- Inisialisasi Slider Kamar (Hanya jika elemennya ada/Index) ---
const roomSliders = [
    { id: 'room1', count: 6 },
    { id: 'room2', count: 6 },
    { id: 'room3', count: 6 },
    { id: 'room4', count: 6 }
];

roomSliders.forEach(slider => {
    // Cek apakah elemen slider ini ada di halaman sekarang
    if (document.getElementById(`${slider.id}-slider-inner`)) {
        initializeSlider(slider.id, `dots-${slider.id}`, slider.count);
    }
});

// --- Inisialisasi Slider Galeri (Hanya jika elemennya ada/About) ---
const gallerySliders = [
    { id: 'pool', count: 3 },
    { id: 'dining', count: 3 },
    { id: 'garden', count: 2 },
    { id: 'surroundings', count: 3 }
];

gallerySliders.forEach(slider => {
    // Cek apakah elemen slider ini ada di halaman sekarang
    if (document.getElementById(`${slider.id}-slider-inner`)) {
        initializeSlider(slider.id, `dots-${slider.id}`, slider.count);
    }
});

    // ===================================================
    // 4. GOOGLE MAPS EMBED (Contact Page Only)
    // ===================================================
    const mapPlaceholder = document.getElementById('google-map-embed');
    if (mapPlaceholder) {
        // Embed code untuk Villa Manayasa Lovina
        const iframe = document.createElement('iframe');
        iframe.setAttribute('src', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3947.514785461943!2d115.01377827506263!3d-8.172439591834907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd98013f9f44c4f%3A0xf60399d82121e780!2sVilla%20Manayasa%20Lovina!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid');
        iframe.setAttribute('width', '100%');
        iframe.setAttribute('height', '450');
        iframe.setAttribute('style', 'border:0;');
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('loading', 'lazy');
        iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');

        mapPlaceholder.appendChild(iframe);
    }

});