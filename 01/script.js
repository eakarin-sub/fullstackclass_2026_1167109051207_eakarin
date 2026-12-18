// 1. Dark / Light Mode Toggle (ใช้ได้ทั้งหน้า index.html และ contact.html)
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');
const themeIcon = document.getElementById('themeIcon');
const htmlEl = document.documentElement;

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('cv-theme', theme);
  if (themeLabel && themeIcon) {
    if (theme === 'dark') {
      themeLabel.textContent = 'Light Mode';
      themeIcon.innerHTML = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    } else {
      themeLabel.textContent = 'Dark Mode';
      themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
  }
}

applyTheme(localStorage.getItem('cv-theme') || 'light');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

// 2. Project Category Filter (หน้า index.html)
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// 3. Contact Form Validation (หน้า contact.html)
const contactForm = document.getElementById('contactForm');

function clearErrors() {
  ['senderName', 'senderEmail', 'messageSubject', 'messageBody'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('invalid');
  });
  ['errName', 'errEmail', 'errSubject', 'errBody'].forEach(id => {
    const err = document.getElementById(id);
    if (err) err.textContent = '';
  });
}

function resetContactForm() {
  if (contactForm) {
    contactForm.reset();
    clearErrors();
  }
}

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    clearErrors();

    const senderName = document.getElementById('senderName');
    const senderEmail = document.getElementById('senderEmail');
    const messageSubject = document.getElementById('messageSubject');
    const messageBody = document.getElementById('messageBody');

    const errName = document.getElementById('errName');
    const errEmail = document.getElementById('errEmail');
    const errSubject = document.getElementById('errSubject');
    const errBody = document.getElementById('errBody');

    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (senderName.value.trim() === '') {
      senderName.classList.add('invalid');
      errName.textContent = 'กรุณากรอกชื่อ - นามสกุล';
      isValid = false;
    }

    if (senderEmail.value.trim() === '') {
      senderEmail.classList.add('invalid');
      errEmail.textContent = 'กรุณากรอกอีเมลติดต่อกลับ';
      isValid = false;
    } else if (!emailPattern.test(senderEmail.value.trim())) {
      senderEmail.classList.add('invalid');
      errEmail.textContent = 'รูปแบบอีเมลไม่ถูกต้อง';
      isValid = false;
    }

    if (messageSubject.value.trim() === '') {
      messageSubject.classList.add('invalid');
      errSubject.textContent = 'กรุณากรอกหัวข้อเรื่อง';
      isValid = false;
    }

    if (messageBody.value.trim() === '') {
      messageBody.classList.add('invalid');
      errBody.textContent = 'กรุณากรอกรายละเอียดข้อความ';
      isValid = false;
    }

    if (isValid) {
      alert('ส่งข้อความเสร็จสิ้น');
      resetContactForm();
    }
  });
}