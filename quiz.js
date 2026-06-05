const questions = [
    { q: 'Vilket år lanserades Pepsi?', opts: ['1893', '1910', '1876', '1901'], ans: 0 },
    { q: 'Vad är Pepsis zero sugar version kallad?', opts: ['Pepsi zero', 'PEpsi MAx', 'Pepsi zero sugar', 'pepsi'], ans: 1 },
    { q: 'Vad heter Pepsis moderbolag?', opts: ['Coca-Cola Co.', 'PepsiCo', 'Nestle', 'Unilever'], ans: 1 },
    { q: 'Vilken Pepsi är Texas FAVORIT?', opts: ['PepsiLime', 'allihoppa', 'pepsi lemon', 'den vanliga'], ans: 1 },
    { q: 'Vad betyder "Max" i Pepsi Max?', opts: ['Maximum socker', 'Maximum smak, noll socker', 'Maximum storlek', 'Maximum pris'], ans: 1 }
];

let currentIndex = 0;
let correctCount = 0;
let answered = false;

const startBtn        = document.getElementById('start-quiz-button');
const startScreen     = document.getElementById('start-screen');
const quizArea        = document.getElementById('quiz-area');
const quizResult      = document.getElementById('quiz-result');
const questionText    = document.getElementById('question-text');
const optionsGrid     = document.getElementById('options-grid');
const feedback        = document.getElementById('feedback');
const progressFill    = document.getElementById('progress-fill');
const questionCounter = document.getElementById('question-counter');
const totalPointsEl   = document.getElementById('total-points');


function updatePointsDisplay() {
    const pts = parseInt(localStorage.getItem('pepsi_points') || '0');
    if (totalPointsEl) totalPointsEl.textContent = pts;
}

updatePointsDisplay();


if (localStorage.getItem('pepsi_loggedin') !== 'true') {
    document.body.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;color:white;font-family:sans-serif;text-align:center;">
            <h1 style="font-size:2rem;margin-bottom:1rem;">🔒 Ingen åtkomst</h1>
            <p style="color:#aaa;margin-bottom:2rem;">Du måste vara inloggad för att spela.</p>
            <a href="index.html" style="background:#004B93;color:white;padding:12px 28px;border-radius:10px;text-decoration:none;font-size:1rem;">Gå till inloggning</a>
        </div>
    `;
}

// ---------- LOGO ----------
const logo = document.getElementById('logo');
if (logo) {
    logo.addEventListener('click', function () {
        window.location.href = 'index.html';
    });
}


if (startBtn) {
    startBtn.addEventListener('click', function () {
        startScreen.classList.add('hidden');
        quizArea.classList.remove('hidden');
        loadQuestion();
    });
}


function loadQuestion() {
    answered = false;
    feedback.textContent = '';

    const q = questions[currentIndex];
    questionText.textContent = q.q;
    questionCounter.textContent = 'Fråga ' + (currentIndex + 1) + ' / ' + questions.length;
    progressFill.style.width = ((currentIndex / questions.length) * 100) + '%';

    optionsGrid.innerHTML = '';
    q.opts.forEach(function (opt, i) {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', function () {
            selectAnswer(i, btn, q.ans);
        });
        optionsGrid.appendChild(btn);
    });
}

function selectAnswer(selected, btn, correct) {
    if (answered) return;
    answered = true;

    const allBtns = optionsGrid.querySelectorAll('.option-btn');
    allBtns.forEach(function (b) { b.disabled = true; });

    if (selected === correct) {
        btn.classList.add('correct');
        feedback.textContent = '✅ Rätt! +50 poäng';
        feedback.style.color = '#a3d977';
        correctCount++;
    } else {
        btn.classList.add('wrong');
        allBtns[correct].classList.add('correct');
        feedback.textContent = '❌ Fel! Rätt svar markerat.';
        feedback.style.color = '#f08080';
    }

    setTimeout(function () {
        currentIndex++;
        if (currentIndex < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1400);
}


function showResult() {
    quizArea.classList.add('hidden');
    quizResult.classList.remove('hidden');

    const earned = correctCount * 50;
    const previous = parseInt(localStorage.getItem('pepsi_points') || '0');
    const newTotal = previous + earned;

    localStorage.setItem('pepsi_points', newTotal);

    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('earned-pts').textContent = earned;
    document.getElementById('total-after').textContent = newTotal;

    const icon = document.getElementById('result-icon');
    const title = document.getElementById('result-title');
    if (correctCount === questions.length) {
        icon.textContent = '🏆';
        title.textContent = 'Perfekt!';
    } else if (correctCount >= 3) {
        icon.textContent = '🎉';
        title.textContent = 'Bra jobbat!';
    } else {
        icon.textContent = '😅';
        title.textContent = 'Försök igen!';
    }

    updatePointsDisplay();
}

document.getElementById('restart-quiz').addEventListener('click', function () {
    currentIndex = 0;
    correctCount = 0;
    answered = false;
    quizResult.classList.add('hidden');
    startScreen.classList.remove('hidden');
});


