/* =========================================================
   LỊCH NÔNG NGHIỆP — SHARED SITE SCRIPT
   ========================================================= */

/* ---------- 1. Mobile menu toggle (dùng chung mọi trang) ---------- */
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            menuBtn.setAttribute('aria-expanded', mobileMenu.classList.contains('hidden') ? 'false' : 'true');
        });
        // Đóng menu khi bấm 1 link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        });
    }

    // ---------- 2. Khởi tạo AOS nếu có ----------
    if (window.AOS) {
        AOS.init({ duration: 900, once: true, offset: 60 });
    }
});

/* ---------- 3. Banner slider (chỉ chạy nếu trang có #banner-img) ---------- */
const slides = [
    {
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2000",
        title: "Giải pháp in ấn <br> chuyên nghiệp"
    },
    {
        image: "https://images.unsplash.com/photo-1503694978374-8a2fa686963a?q=80&w=2000",
        title: "Thiết kế bao bì <br> sáng tạo"
    },
    {
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000",
        title: "Chất lượng cao <br> giá thành rẻ"
    }
];

let currentIndex = 0;
let autoSlide;

function updateSlide(index) {
    const imgElement = document.getElementById('banner-img');
    const titleElement = document.getElementById('banner-title');
    const dots = document.querySelectorAll('.dot');
    if (!imgElement || !titleElement) return;

    imgElement.style.opacity = 0;
    setTimeout(() => {
        imgElement.src = slides[index].image;
        titleElement.innerHTML = slides[index].title;
        imgElement.style.opacity = 0.6;

        dots.forEach((dot, i) => {
            dot.classList.toggle('bg-white', i === index);
            dot.classList.toggle('bg-white/50', i !== index);
        });
    }, 300);
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlide(currentIndex);
}

function resetTimer() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 5000);
}

document.addEventListener('DOMContentLoaded', () => {
    const bannerImg = document.getElementById('banner-img');
    if (!bannerImg) return; // Trang không có banner thì bỏ qua

    autoSlide = setInterval(nextSlide, 5000);

    const prevBtn = document.querySelector('[data-slide="prev"]');
    const nextBtn = document.querySelector('[data-slide="next"]');
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });

    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.addEventListener('click', () => {
            currentIndex = i;
            updateSlide(currentIndex);
            resetTimer();
        });
    });
});