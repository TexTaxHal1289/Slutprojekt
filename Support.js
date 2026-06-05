document.getElementById('logo').addEventListener('click', function () {
    window.location.href = 'index.html';
});
 // 
function showToast(msg, isError = false) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.style.background = isError ? '#E32636' : '#004B93';
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
}

document.getElementById('btn-send').addEventListener('click', function () {
    const name    = document.getElementById('support-name').value.trim();
    const email   = document.getElementById('support-email').value.trim();
    const subject = document.getElementById('support-subject').value;
    const message = document.getElementById('support-message').value.trim();

    // Validering
    if (!name) { showToast('Ange ditt namn.', true); return; }
    if (!email || !email.includes('@')) { showToast('Ange en giltig e-post.', true); return; }
    if (!subject) { showToast('Välj ett ämne.', true); return; }
    if (!message) { showToast('Skriv ditt meddelande.', true); return; }

    // Visa sin bekräftelse
    document.getElementById('support-form').classList.add('hidden');
    document.getElementById('support-confirm').classList.remove('hidden');
});
// support
document.getElementById('btn-new').addEventListener('click', function () {
    document.getElementById('support-name').value = '';
    document.getElementById('support-email').value = '';
    document.getElementById('support-subject').value = '';
    document.getElementById('support-message').value = '';
    document.getElementById('support-confirm').classList.add('hidden');
    document.getElementById('support-form').classList.remove('hidden');
});