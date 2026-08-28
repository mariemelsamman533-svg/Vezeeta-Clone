document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
    link.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = this.href;
    });
});

// ── Modal ──────────────────────────────────
const signupModal     = document.getElementById('signupModal');
const heroSignupBtn   = document.getElementById('heroSignupBtn');
const navbarSignupBtn = document.getElementById('navbarSignupBtn');
const closeModalBtn   = document.getElementById('closeModalBtn');
const formBox         = document.querySelector('.form-box');

const originalFormHTML = formBox.innerHTML;

function openModal() {
    formBox.innerHTML = originalFormHTML;
    attachFormListener();
    signupModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    signupModal.classList.remove('show');
    document.body.style.overflow = '';
}

function attachFormListener() {
    const signupForm = document.querySelector('.form');
    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameInput     = this.querySelector('input[type="text"]');
        const emailInput    = this.querySelector('input[type="email"]');
        const passwordInput = this.querySelector('input[type="password"]');

        [nameInput, emailInput, passwordInput].forEach(i => i.style.borderBottom = '');

        let valid = true;

        if (!nameInput.value.trim()) {
            nameInput.style.borderBottom = '2px solid red';
            valid = false;
        }
        if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
            emailInput.style.borderBottom = '2px solid red';
            valid = false;
        }
        if (passwordInput.value.length < 6) {
            passwordInput.style.borderBottom = '2px solid red';
            valid = false;
        }

        if (!valid) return;

        const fullName  = nameInput.value.trim();
        const firstName = fullName.split(' ')[0];
        localStorage.setItem('loggedInUser', fullName);

        updateNavbarUser();
        closeModal();
    });
}

// ── Navbar user display ────────────────────
function updateNavbarUser() {
    const user = localStorage.getItem('loggedInUser');

    // Update navbar area
    const navArea = document.getElementById('navbarUserArea');
    if (navArea) {
        if (user) {
            const initial   = user.charAt(0).toUpperCase();
            const firstName = user.split(' ')[0];
            navArea.innerHTML = `
                <div class="d-flex align-items-center gap-2 mt-3 mt-lg-0">
                    <div style="width:36px;height:36px;border-radius:50%;background:white;
                                color:#0B65C3;font-weight:700;font-size:15px;
                                display:flex;align-items:center;justify-content:center;
                                border:2px solid #0B65C3;flex-shrink:0;">
                        ${initial}
                    </div>
                    <span style="color:white;font-weight:500;font-size:14px;">${firstName}</span>
                    <button onclick="logoutUser()"
                        style="background:transparent;color:white;border:1.5px solid white;
                               border-radius:20px;padding:5px 14px;font-size:13px;
                               cursor:pointer;white-space:nowrap;">
                        Logout
                    </button>
                </div>`;
        } else {
            navArea.innerHTML = `
                <a href="#" id="navbarSignupBtn"
                   class="btn-primary-custom navbar-signup-btn rounded-pill mt-3 mt-lg-0">
                    Sign up
                </a>`;
            // Re-attach click listener for the new sign up button
            const newBtn = document.getElementById('navbarSignupBtn');
            if (newBtn) newBtn.addEventListener('click', e => { e.preventDefault(); openModal(); });
        }
    }

    // Update hero button
    const heroBtn = document.getElementById('heroSignupBtn');
    if (heroBtn) {
        if (user) {
            const firstName = user.split(' ')[0];
            heroBtn.textContent = `Hi, ${firstName} `;
            heroBtn.style.pointerEvents = 'none';
            heroBtn.style.opacity = '0.85';
        } else {
            heroBtn.textContent = 'Sign up';
            heroBtn.style.pointerEvents = '';
            heroBtn.style.opacity = '';
        }
    }
}

function logoutUser() {
    localStorage.removeItem('loggedInUser');
    location.reload();
}

// ── Event listeners ────────────────────────
heroSignupBtn.addEventListener('click', e => {
    e.preventDefault();
    if (!localStorage.getItem('loggedInUser')) openModal();
});

// navbarSignupBtn may be replaced by updateNavbarUser, so attach via navbarUserArea
const initialNavBtn = document.getElementById('navbarSignupBtn');
if (initialNavBtn) {
    initialNavBtn.addEventListener('click', e => { e.preventDefault(); openModal(); });
}

closeModalBtn.addEventListener('click',   closeModal);
signupModal.addEventListener('click',     e => { if (e.target === signupModal) closeModal(); });
document.addEventListener('keydown',      e => { if (e.key === 'Escape') closeModal(); });

updateNavbarUser();