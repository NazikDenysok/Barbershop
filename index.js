// ==========================
// Плавна прокрутка до секцій
// ==========================
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); // зупиняємо стандартну поведінку
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==========================
// Валідація форми контактів
// ==========================
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const message = contactForm.querySelector('textarea').value.trim();

    if (!name || !email || !message) {
        alert("Будь ласка, заповніть всі поля форми!");
        return;
    }

    // Проста перевірка email
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/i;
    if (!emailPattern.test(email)) {
        alert("Введіть правильну електронну пошту!");
        return;
    }

    alert(`Дякуємо, ${name}! Ваше повідомлення успішно відправлено.`);
    contactForm.reset();
});

// ==========================
// Легка анімація карток майстрів при наведенні
// ==========================
const masters = document.querySelectorAll('.masters .master');

masters.forEach(master => {
    master.addEventListener('mouseenter', () => {
        master.style.boxShadow = "0 0 20px #ff6f00";
    });
    master.addEventListener('mouseleave', () => {
        master.style.boxShadow = "none";
    });
});
