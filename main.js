document.querySelectorAll('.faq-item__question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const answer = item.querySelector('.faq-item__answer');

        item.classList.toggle('active');

        if (item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = null;
        }
    });
});

// ---------------------------
const cookie = document.getElementById('cookie');
const accept = document.getElementById('cookieAccept');
const reject = document.getElementById('cookieReject');

if (localStorage.getItem('cookie-consent')) {
    cookie.classList.add('hidden');
}

accept.addEventListener('click', () => {
    localStorage.setItem('cookie-consent', 'accepted');
    cookie.classList.add('hidden');
});

reject.addEventListener('click', () => {
    localStorage.setItem('cookie-consent', 'rejected');
    cookie.classList.add('hidden');
});

// ----------------------------
const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');
const closeBtn = document.querySelector('.mobile-menu__close');

function closeMenu() {
    burger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.classList.remove('menu-open');
}

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
});

closeBtn.addEventListener('click', closeMenu);

document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', closeMenu);
});
