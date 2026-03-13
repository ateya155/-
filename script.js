// وظيفة الأسئلة الشائعة
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        answer.classList.toggle('show');
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-chevron-down')) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    });
});

// وظيفة الواتساب
function sendWhatsApp() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    if(!name || !phone || !message) {
        alert("يرجى إكمال البيانات");
        return;
    }

    const myNumber = "971547557303";
    const text = `*طلب فحص جديد*%0A*الاسم:* ${name}%0A*الهاتف:* ${phone}%0A*الرسالة:* ${message}`;
    window.open(`https://wa.me/${myNumber}?text=${text}`, '_blank');
}

// toast notification helper
function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    // trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    // remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => container.removeChild(toast), 300);
    }, 3000);
}

// attach call link notification
const callLink = document.querySelector('.btn-call-nav');
if (callLink) {
    callLink.addEventListener('click', (e) => {
        showToast('شكرًا لك! سنتواصل معك قريبًا.');
        // allow normal link behavior (tel:)
    });
}

// تحديث السنة تلقائياً في الفوتر
document.addEventListener('DOMContentLoaded', function() {
    const footerText = document.querySelector('.main-footer p');
    if (footerText) {
        const currentYear = new Date().getFullYear();
        footerText.innerHTML = footerText.innerHTML.replace('2026', currentYear);
    }

    // detect mobile browsers and add a class to body so styles can be scoped
    if (/Mobi|Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent)) {
        document.body.classList.add('mobile');
    }
});

// تشغيل الفيديوهات تلقائياً عند الوصول إلى قسم تنظيف الشاصي
document.addEventListener('DOMContentLoaded', function() {
    const chassisSection = document.getElementById('chassis-info');
    if (chassisSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const videos = chassisSection.querySelectorAll('video');
                    videos.forEach(video => {
                        video.play().catch(e => console.log('Video play failed:', e));
                    });
                }
            });
        }, { threshold: 0.5 }); // تشغيل عندما 50% من القسم مرئي
        observer.observe(chassisSection);
    }
});