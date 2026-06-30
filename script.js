document.addEventListener('DOMContentLoaded', () => {
  
  // ===== 1. الوضع الليلي/النهاري =====
  const themeBtn = document.getElementById('themeBtn');
  const body = document.body;
  
  if (themeBtn) {
    // 1. تحميل الثيم المحفوظ اول ما يفتح الموقع
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      body.classList.add('dark-mode');
      themeBtn.textContent = '☀️ الوضع النهاري';
    } else {
      themeBtn.textContent = '🌙 الوضع الليلي'; // 1. عشان ما يبقى فاضي
    }

    themeBtn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      if (body.classList.contains('dark-mode')) {
        themeBtn.textContent = '☀️ الوضع النهاري';
        localStorage.setItem('theme', 'dark');
      } else {
        themeBtn.textContent = '🌙 الوضع الليلي';
        localStorage.setItem('theme', 'light');
      }
    });
  }

  // ===== 2. انيميشن المطر - بس في الرئيسية =====
  const rain = document.getElementById('rain');
  if(rain){
    for(let i = 0; i < 20; i++){
      let drop = document.createElement('div');
      drop.classList.add('drop');
      drop.style.left = Math.random() * 100 + 'vw';
      drop.style.animationDelay = Math.random() * 5 + 's';
      rain.appendChild(drop);
    }
  }

  // ===== 3. انيميشن الكروت عند السكرول =====
  const cards = document.querySelectorAll('.card');
  if(cards.length > 0){
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // 2. يوقف المراقبة بعد ما يظهر مرة وحدة
          }, index * 100); // خففت التاخير من 150 الى 100
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }); // يشتغل قبل شوي

    cards.forEach(card => observer.observe(card));
  }

  // ===== 4. زر الرجوع للأعلى =====
  const backToTopBtn = document.getElementById("backToTop");
  if(backToTopBtn){
    window.addEventListener('scroll', () => {
      backToTopBtn.classList.toggle("show", window.scrollY > 300);
    });
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({top: 0, behavior: 'smooth'});
    });
  }

  // ===== 5. منيو الهامبرغر Slide =====
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  if(menuToggle && navLinks && navOverlay){
    function toggleMenu() {
      navLinks.classList.toggle('show');
      navOverlay.classList.toggle('show');
      // شلنا تغيير النص لانك مستخدم span، الافضل CSS
      menuToggle.classList.toggle('active');
    }

    menuToggle.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', toggleMenu);
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        if(navLinks.classList.contains('show')) toggleMenu(); // يقفل بس اذا مفتوح
      });
    });
  }

});