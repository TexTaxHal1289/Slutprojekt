//  LOGO -> STARTSIDA 
const homebutton = document.getElementById('logo');
homebutton.addEventListener('click', function () {
    window.location.href = 'Index.html';
});


function updateEarnPoints() {
    const earnPointsLink = document.getElementById('earn-points-link');
    if (!earnPointsLink) return;
    if (localStorage.getItem('pepsi_loggedin') === 'true') {
        earnPointsLink.parentElement.style.display = 'block';
    } else {
        earnPointsLink.parentElement.style.display = 'none';
    }
}

// ---------- KOLLA OM REDAN INLOGGAD ----------
function checkLoginStatus() {
    const loggedIn = localStorage.getItem('pepsi_loggedin');
    const user = JSON.parse(localStorage.getItem('pepsi_user') || '{}');
    if (loggedIn === 'true' && user.name) {
        updateNavbar(user.name);
    }
    updateEarnPoints();
}

function updateNavbar(name) {
    const btn = document.getElementById('Create-account');
    const points = localStorage.getItem('pepsi_points') || '0';
    btn.textContent = '👤 ' + name;
    btn.style.background = '#004B93';
    btn.style.color = 'white';
    btn.style.borderColor = '#004B93';

    btn.onclick = function () {
        if (confirm('Vill du logga ut?')) {
            localStorage.removeItem('pepsi_loggedin');
            btn.textContent = 'Create Account';
            btn.style.background = '';
            btn.style.color = '';
            btn.style.borderColor = '';
            btn.onclick = null;
            updateEarnPoints();
            location.reload();
        }
    };
}

checkLoginStatus();


const createBtn = document.getElementById('Create-account');
const overlay = document.getElementById('login-overlay');
const closeBtn = document.getElementById('modal-close');

createBtn.addEventListener('click', function () {
    overlay.classList.remove('hidden');
});

closeBtn.addEventListener('click', function () {
    overlay.classList.add('hidden');
});

overlay.addEventListener('click', function (e) {
    if (e.target === overlay) overlay.classList.add('hidden');
});

// ---------- VÄXLA REGISTER/LOGIN ----------
const loginForm = document.getElementById('login-form');
const modalTitle = document.querySelector('.login-modal h2');

document.getElementById('go-login').addEventListener('click', function () {
    document.querySelector('.login-modal').querySelectorAll('.field').forEach(f => f.style.display = 'none');
    document.getElementById('btn-register').style.display = 'none';
    document.querySelector('.switch-link').style.display = 'none';
    loginForm.classList.remove('hidden');
    modalTitle.textContent = 'Logga in';
});

document.getElementById('go-register').addEventListener('click', function () {
    document.querySelector('.login-modal').querySelectorAll('.field').forEach(f => f.style.display = 'block');
    document.getElementById('btn-register').style.display = 'block';
    document.querySelector('.switch-link').style.display = 'block';
    loginForm.classList.add('hidden');
    modalTitle.textContent = 'Skapa konto';
});

// ---------- TOAST ----------
function showToast(msg, isError = false) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.style.background = isError ? '#E32636' : '#004B93';
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
}

// ---------- FELMEDDELANDEN ----------
function showError(inputId, msg) {
    const input = document.getElementById(inputId);
    input.style.borderColor = '#E32636';
    const existing = input.parentElement.querySelector('.error-msg');
    if (existing) existing.remove();
    const err = document.createElement('p');
    err.className = 'error-msg';
    err.textContent = msg;
    err.style.cssText = 'color:#E32636;font-size:11px;margin-top:4px;';
    input.parentElement.appendChild(err);
}

function clearError(inputId) {
    const input = document.getElementById(inputId);
    input.style.borderColor = '';
    const existing = input.parentElement.querySelector('.error-msg');
    if (existing) existing.remove();
}

function clearAllErrors(ids) {
    ids.forEach(id => clearError(id));
}


function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return pattern.test(email);
}

function isValidPassword(pass) {
    return pass.length >= 6;
}

function isValidUsername(name) {
    return name.length >= 2;
}

// ---------- REGISTRERING ----------
document.getElementById('btn-register').addEventListener('click', function () {
    const name  = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass  = document.getElementById('reg-password').value.trim();

    clearAllErrors(['reg-username', 'reg-email', 'reg-password']);

    let hasError = false;

    if (name === '') {
        showError('reg-username', 'Användarnamn får inte vara tomt.');
        hasError = true;
    } else if (!isValidUsername(name)) {
        showError('reg-username', 'Användarnamnet måste vara minst 2 tecken.');
        hasError = true;
    }

    if (email === '') {
        showError('reg-email', 'E-post får inte vara tomt.');
        hasError = true;
    } else if (!isValidEmail(email)) {
        showError('reg-email', 'Ange en giltig e-post, t.ex. namn@gmail.com');
        hasError = true;
    }

    if (pass === '') {
        showError('reg-password', 'Lösenord får inte vara tomt.');
        hasError = true;
    } else if (!isValidPassword(pass)) {
        showError('reg-password', 'Lösenordet måste vara minst 6 tecken.');
        hasError = true;
    }

    if (hasError) return;

    localStorage.setItem('pepsi_user', JSON.stringify({ name, email, pass }));
    localStorage.setItem('pepsi_loggedin', 'true');
    showToast('Konto skapat! Välkommen ' + name + '  good luck! 🎉');
    setTimeout(() => {
        overlay.classList.add('hidden');
        updateNavbar(name);
        updateEarnPoints();
    }, 1500);
});

// ---------- INLOGGNING ----------
document.getElementById('btn-login').addEventListener('click', function () {
    const name = document.getElementById('login-username').value.trim();
    const pass = document.getElementById('login-password').value.trim();

    clearAllErrors(['login-username', 'login-password']);

    let hasError = false;

    if (name === '') {
        showError('login-username', 'Användarnamn får inte vara tomt.');
        hasError = true;
    }

    if (pass === '') {
        showError('login-password', 'Lösenord får inte vara tomt.');
        hasError = true;
    }

    if (hasError) return;

    const stored = JSON.parse(localStorage.getItem('pepsi_user') || '{}');

    if (name === stored.name && pass === stored.pass) {
        localStorage.setItem('pepsi_loggedin', 'true');
        showToast('Välkommen tillbaka ' + name + '! 🎉');
        setTimeout(() => {
            overlay.classList.add('hidden');
            updateNavbar(stored.name);
            updateEarnPoints();
        }, 1200);
    } else {
        showError('login-username', 'Fel användarnamn eller lösenord.');
        showError('login-password', ' ');
        showToast('Fel uppgifter, försök igen.', true);
    }
});

['reg-username', 'reg-email', 'reg-password', 'login-username', 'login-password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('input', function () {
            clearError(id);
        });
    }
});

function refreshPoints() {
    const loggedIn = localStorage.getItem('pepsi_loggedin');
    const user = JSON.parse(localStorage.getItem('pepsi_user') || '{}');
    if (loggedIn === 'true' && user.name) {
        const btn = document.getElementById('Create-account');
        const points = localStorage.getItem('pepsi_points') || '0';
        btn.innerHTML = ' ' + user.name + ' &nbsp;⭐ ' + points;
    }
}
refreshPoints();