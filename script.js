// كود JavaScript للتفاعلية
document.addEventListener('DOMContentLoaded', function() {
    // مؤشر الماوس المخصص
    const cursor = document.querySelector('.custom-cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    // تحديث موقع المؤشر
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    });
    
    // تأثيرات المؤشر عند المرور على العناصر القابلة للنقر
    const clickableElements = document.querySelectorAll('a, button, .nav-toggle, .control-btn, .download-btn');
    
    clickableElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.2)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
    
    // تأثيرات المؤشر عند النقر
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    
    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
    
    // تنعيم التمرير للروابط
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                
                // إغلاق القائمة المتنقلة إذا كانت مفتوحة
                if (navLinks.classList.contains('active')) {
                    navToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // إضافة تأثير للشريط العلوي عند التمرير
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // تفعيل تأثيرات الظهور عند التمرير
        activateScrollAnimations();
    });
    
    // القائمة المتنقلة
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // تأثير الكتابة
    const typingText = document.querySelector('.typing-text');
    const texts = ['احترافي', 'مبتكر', 'جذاب'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeEffect() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(typeEffect, 500);
        } else {
            setTimeout(typeEffect, isDeleting ? 100 : 200);
        }
    }
    
    // بدء تأثير الكتابة
    setTimeout(typeEffect, 1000);
    
    // تأثيرات العدادات
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000; // مدة الحركة بالمللي ثانية
            const step = target / (duration / 16); // عدد الخطوات
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
    }
    
    // تأثيرات الظهور عند التمرير
    function activateScrollAnimations() {
        const elements = document.querySelectorAll('.presentation-viewer, .download-card, .info-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    // تفعيل العدادات عند ظهورها
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    // تفعيل تأثيرات الظهور عند التحميل
    activateScrollAnimations();
    
    // تأثيرات التحميل
    const downloadBtn = document.querySelector('.download-btn');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            if (this.classList.contains('downloading')) return;
            
            this.classList.add('downloading');
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحميل...';
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 10;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    
                    progressFill.style.width = '100%';
                    progressText.textContent = 'اكتمل التحميل!';
                    
                    setTimeout(() => {
                        this.classList.remove('downloading');
                        this.innerHTML = '<i class="fas fa-download"></i> تحميل الملف';
                        progressFill.style.width = '0%';
                        progressText.textContent = 'جاهز للتحميل';
                    }, 2000);
                } else {
                    progressFill.style.width = progress + '%';
                    progressText.textContent = 'جاري التحميل: ' + Math.floor(progress) + '%';
                }
            }, 200);
        });
    }
    
    // تأثيرات التحكم في العرض
    const controlBtns = document.querySelectorAll('.control-btn');
    
    controlBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('fa-expand')) {
                // تأثير التكبير
                const presentationViewer = document.querySelector('.presentation-viewer');
                presentationViewer.classList.toggle('fullscreen');
                
                if (presentationViewer.classList.contains('fullscreen')) {
                    icon.classList.remove('fa-expand');
                    icon.classList.add('fa-compress');
                } else {
                    icon.classList.remove('fa-compress');
                    icon.classList.add('fa-expand');
                }
            } else if (icon.classList.contains('fa-play')) {
                // تأثير التشغيل
                icon.classList.toggle('fa-play');
                icon.classList.toggle('fa-pause');
                
                // هنا يمكن إضافة منطق تشغيل/إيقاف العرض التقديمي
            }
        });
    });
    
    // تأثيرات إضافية للبطاقات
    const cards = document.querySelectorAll('.info-card, .download-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const angleX = (y - centerY) / 20;
            const angleY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
    
    // تأثيرات الصوت (اختياري)
    const buttons = document.querySelectorAll('button, .btn, .nav-link');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // يمكن إضافة صوت للنقر هنا
            // const clickSound = new Audio('click-sound.mp3');
            // clickSound.play();
        });
    });
    
    // تهيئة الصفحة
    window.dispatchEvent(new Event('scroll'));
});