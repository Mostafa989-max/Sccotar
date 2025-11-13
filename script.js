// ===== Function: Buy Now button =====
function buyNow(productId) {
    alert("تم اضافه منتج#" + productId + " إلى سلة الشراء!");
}

// ===== Function: Hero Shop Now =====
document.addEventListener('DOMContentLoaded', function() {
    const heroBtn = document.querySelector('.hero .btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', function(e){
            e.preventDefault(); // يمنع إعادة التحميل
            alert("انتقل إلى صفحة التسوق الآن!");
            window.location.href = "shop.html"; // تحويل لصفحة التسوق
        });
    }
});

// ===== Function: Contact Buttons (مثال) =====
const contactButtons = document.querySelectorAll('.contact-buttons .btn');
contactButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        console.log("تم الضغط على:", btn.textContent);
        // يمكن إضافة أي تفاعل هنا، مثل فتح نافذة دردشة
    });
});