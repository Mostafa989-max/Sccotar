const registerForm = document.getElementById("registerForm");
    const message = document.getElementById("message");

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // الحصول على القيم
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();

        // التحقق من البيانات
        if (username.length < 3) {
            showMessage("Username must be at least 3 characters long.", "error");
            return;
        }

        if (!validateEmail(email)) {
            showMessage("Invalid email format.", "error");
            return;
        }

        if (password.length < 6) {
            showMessage("Password must be at least 6 characters long.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Passwords do not match.", "error");
            return;
        }

        // نجاح التسجيل
        showMessage("Registration successful!", "success");
        console.log({ username, email, password });

        // تقدر تضيف هنا تخزين في localStorage مثلاً
    });

    // دالة عرض الرسالة
    function showMessage(msg, type) {
        message.textContent = msg;
        message.className = type;
    }

    // دالة التحقق من الإيميل
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }