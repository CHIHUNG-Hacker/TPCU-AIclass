document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('productContactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            // 阻擋表單預設的重整整理行為
            event.preventDefault();

            // 獲取使用者輸入的欄位值
            const name = document.getElementById('userName').value.trim();
            const email = document.getElementById('userEmail}').value.trim();
            const message = document.getElementById('userMessage').value.trim();

            // 簡單的前端防呆驗證
            if (name === '' || email === '' || message === '') {
                alert('請填寫所有必要欄位！');
                return;
            }

            // 模擬資料送出成功的視覺回饋
            formFeedback.textContent = `感謝您，${name}！您的預購諮詢表單已成功送出。我們將會寄信至 ${document.getElementById('userEmail').value} 與您聯繫。`;
            formFeedback.classList.remove('hidden');
            formFeedback.classList.add('success');

            // 送出後清空表單欄位
            contactForm.reset();

            // 3秒後自動隱藏提示訊息
            setTimeout(() => {
                formFeedback.classList.add('hidden');
                formFeedback.classList.remove('success');
            }, 5000);
        });
    }
});