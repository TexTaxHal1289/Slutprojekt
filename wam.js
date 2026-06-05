const wamstart   = document.getElementById('wam-start');
const wamArea    = document.getElementById('wam-area');
const wamResult  = document.getElementById('wam-result');
const wamRestart = document.getElementById('wam-restart');
const holes      = document.querySelectorAll('.hole');

let score = 0;
let timeLeft = 30;
let moleTimer;
let countdownTimer;
let activeMole = null;


wamstart.addEventListener('click', function () {
    wamstart.classList.add('hidden');
    wamArea.classList.remove('hidden');
    startWAM();
});

if (wamRestart) {
    wamRestart.addEventListener('click', function () {
        wamResult.classList.add('hidden');
        wamArea.classList.remove('hidden');
        startWAM();
    });
}

//start delen, antalet sekunder, börja ALLTID på 0 poäng, starta timer och mole-timer

function startWAM() {
    score = 0;
    timeLeft = 30;
    updateScore();
    updateTimer();
    clearInterval(moleTimer);
    clearInterval(countdownTimer);

   
    moleTimer = setInterval(showMole, 800);

    
    countdownTimer = setInterval(function () {
        timeLeft--;
        updateTimer();
        if (timeLeft <= 0) {
            endWAM();
        }
    }, 1000);
}

//  WHACKAMOLE - LOGIK FÖR SPELET
function showMole() {
    
    holes.forEach(h => h.classList.remove('active'));

    
    const random = Math.floor(Math.random() * holes.length);
    holes[random].classList.add('active');
    activeMole = random;
}


holes.forEach(function (hole) {
    hole.addEventListener('click', function () {
        if (hole.classList.contains('active')) {
            score++;
            updateScore();
            hole.classList.remove('active');
            activeMole = null;

            
            hole.classList.add('hit');
            setTimeout(() => hole.classList.remove('hit'), 200);
        }
    });
});

//  SCORES & TIMER FÖR WHACKAMOLE 
function updateScore() {
    const el = document.getElementById('wam-score');
    if (el) el.textContent = 'Poäng: ' + score;
}

function updateTimer() {
    const el = document.getElementById('wam-timer');
    if (el) el.textContent = 'Tid: ' + timeLeft + 's';
}

function endWAM() {
    clearInterval(moleTimer);
    clearInterval(countdownTimer);
    holes.forEach(h => h.classList.remove('active'));

    const earned = score * 5;
    const current = parseInt(localStorage.getItem('pepsi_points') || '0');
    localStorage.setItem('pepsi_points', current + earned);

    wamArea.classList.add('hidden');
    wamResult.classList.remove('hidden');

    document.getElementById('wam-final-score').textContent = score;
    document.getElementById('wam-earned').textContent = earned;
}