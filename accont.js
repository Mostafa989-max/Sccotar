// ===== عند تحميل الصفحة =====
document.addEventListener('DOMContentLoaded', () => {

    // مثال: تفاعل مع بطاقات الحساب
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            alert(لقد ضغطت على البطاقة: "${card.querySelector('h3').textContent}");
        });
    });

    // مثال: تحديث بيانات المستخدم (مؤقت على الصفحة)
    const userInfo = {
        name: "مصطفى حلافاوي",
        email: "mostafa@example.com",
        address: "شارع المثال، مصر"
    };

    const infoCard = cards[0]; // بطاقة "معلوماتي"
    if (infoCard) {
        infoCard.innerHTML = `
            <h3>معلوماتي</h3>
            <p>الاسم: ${userInfo.name}</p>
            <p>البريد الإلكتروني: ${userInfo.email}</p>
            <p>العنوان: ${userInfo.address}</p>
        `;
    }

    // مثال: تفاعل مع إعدادات الحساب
    const settingsCard = cards[2]; // بطاقة "إعدادات"
    if (settingsCard) {
        const btn = document.createElement('button');
        btn.textContent = "تغيير كلمة المرور";
        btn.classList.add('btn');
        settingsCard.appendChild(btn);

        btn.addEventListener('click', () => {
            const newPass = prompt("أدخل كلمة المرور الجديدة:");
            if(newPass) alert("تم تحديث كلمة المرور بنجاح!");
        });
    }

});