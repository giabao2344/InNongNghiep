// Danh sách ảnh và nội dung tương ứng cho Banner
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

// Lấy các phần tử từ HTML
const imgElement = document.getElementById('banner-img');
const titleElement = document.getElementById('banner-title');
const dots = document.querySelectorAll('.dot');

// Hàm cập nhật Slide
function updateSlide(index) {
    if (!imgElement || !titleElement) return;

    // Hiệu ứng mờ dần
    imgElement.style.opacity = 0;
    
    setTimeout(() => {
        imgElement.src = slides[index].image;
        titleElement.innerHTML = slides[index].title;
        imgElement.style.opacity = 0.6; // Giữ độ mờ theo thiết kế
        
        // Cập nhật trạng thái các dấu chấm (Dots)
        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add('bg-white');
                dot.classList.remove('bg-white/50');
            } else {
                dot.classList.add('bg-white/50');
                dot.classList.remove('bg-white');
            }
        });
    }, 300);
}

// Hàm chuyển sang ảnh tiếp theo
function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlide(currentIndex);
}

// Hàm quay lại ảnh trước
function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlide(currentIndex);
}

// Tự động chuyển ảnh sau mỗi 5 giây
let autoSlide = setInterval(nextSlide, 5000);

// Dừng tự động chuyển khi người dùng tự nhấn nút (tránh bị nhảy ảnh liên tục)
function resetTimer() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 5000);
}

// Gán sự kiện cho các nút bấm (nếu bạn không dùng onclick trực tiếp trong HTML)
// Cách này sạch hơn là viết onclick trong thẻ HTML
document.querySelector('[onclick="prevSlide()"]').onclick = () => { prevSlide(); resetTimer(); };
document.querySelector('[onclick="nextSlide()"]').onclick = () => { nextSlide(); resetTimer(); };