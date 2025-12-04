const quizData = {
    math: [
        {
            question: "Berapakah hasil dari 15 + 27?",
            options: ["A. 40", "B. 42", "C. 45", "D. 52"],
            correct: 1
        },
        {
            question: "Berapakah hasil dari 8 × 7?",
            options: ["A. 54", "B. 56", "C. 58", "D. 60"],
            correct: 1
        },
        {
            question: "Berapakah hasil dari 100 ÷ 4?",
            options: ["A. 20", "B. 25", "C. 30", "D. 35"],
            correct: 1
        },
        {
            question: "Berapakah hasil dari 12² (12 pangkat 2)?",
            options: ["A. 124", "B. 134", "C. 144", "D. 154"],
            correct: 2
        },
        {
            question: "Berapakah hasil dari 45 - 18?",
            options: ["A. 25", "B. 27", "C. 29", "D. 31"],
            correct: 1
        }
    ],
    history: [
        {
            question: "Siapa proklamator kemerdekaan Indonesia?",
            options: ["A. Soekarno dan Hatta", "B. Sudirman dan Hatta", "C. Soekarno dan Sjahrir", "D. Diponegoro dan Hatta"],
            correct: 0
        },
        {
            question: "Kapan Indonesia merdeka?",
            options: ["A. 17 Agustus 1944", "B. 17 Agustus 1945", "C. 17 Agustus 1946", "D. 17 Agustus 1947"],
            correct: 1
        },
        {
            question: "Siapa presiden pertama Indonesia?",
            options: ["A. Soeharto", "B. BJ Habibie", "C. Soekarno", "D. Megawati"],
            correct: 2
        },
        {
            question: "Dimana teks proklamasi dibacakan?",
            options: ["A. Jalan Pegangsaan Timur 56", "B. Jalan Merdeka 17", "C. Istana Negara", "D. Gedung Joang 45"],
            correct: 0
        },
        {
            question: "Siapa pencipta lagu Indonesia Raya?",
            options: ["A. Ismail Marzuki", "B. WR Supratman", "C. Gesang", "D. Ibu Sud"],
            correct: 1
        }
    ],
    english: [
        {
            question: "What is the past tense of 'go'?",
            options: ["A. Goed", "B. Gone", "C. Went", "D. Going"],
            correct: 2
        },
        {
            question: "Which word is a synonym of 'happy'?",
            options: ["A. Sad", "B. Angry", "C. Joyful", "D. Tired"],
            correct: 2
        },
        {
            question: "What is the plural form of 'child'?",
            options: ["A. Childs", "B. Childes", "C. Children", "D. Childrens"],
            correct: 2
        },
        {
            question: "Which is the correct sentence?",
            options: ["A. She go to school", "B. She goes to school", "C. She going to school", "D. She gone to school"],
            correct: 1
        },
        {
            question: "What does 'beautiful' mean?",
            options: ["A. Jelek", "B. Cantik/Indah", "C. Besar", "D. Kecil"],
            correct: 1
        }
    ]
};

let currentCategory = '';
let currentQuestion = 0;
let score = 0;
let answered = false;
let musicEnabled = true;

// ▼▼▼ VARIABEL GLOBAL BARU UNTUK LED DANCE FLOOR (OPTIMIZED) ▼▼▼
const NUM_LED_COLUMNS = 10;
const NUM_LED_ROWS = 8;
let ledGridContainer = null;
let lastHoveredLed = null; // Untuk melacak LED terakhir yang di-hover
// ▲▲▲ AKHIR VARIABEL GLOBAL BARU ▲▲▲

document.body.classList.add('opening');

function moveArrow(choice) {
    document.getElementById('yesBtn').classList.remove('active');
    document.getElementById('noBtn').classList.remove('active');
    
    if (choice === 'yes') {
        document.getElementById('yesBtn').classList.add('active');
    } else if (choice === 'no') {
        document.getElementById('noBtn').classList.add('active');
    }
}

function removeArrow() {
    document.getElementById('yesBtn').classList.remove('active');
    document.getElementById('noBtn').classList.remove('active');
}

function toggleMusic() {
    musicEnabled = !musicEnabled;
    
    const menuMusic = document.getElementById('menuMusic');
    const goMusic = document.getElementById('gameOverMusic'); 
    const scoreMusic = document.getElementById('goodScoreMusic');
    const btn = document.getElementById('musicToggleBtn');
    
    if (musicEnabled) {
        if (menuMusic) menuMusic.play().catch(e => console.log("Play diblokir"));
        btn.textContent = '🎵';
    } else {
        if (menuMusic) menuMusic.pause();
        if (goMusic) goMusic.pause(); 
        if (scoreMusic) scoreMusic.pause();
        btn.textContent = '🔇';
    }
}

function startGame() {
    document.getElementById('openingScreen').style.display = 'none';
    document.getElementById('mainContainer').style.display = 'block';
    
    document.getElementById('catGif').style.display = 'block';
    document.getElementById('categorySelection').style.display = 'flex';
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultImageContainer').style.display = 'none';
    document.getElementById('loadingScreen').style.display = 'none';

    document.body.classList.remove('opening');
    
    const pixelGif1 = document.getElementById('pixelGif1');
    const pixelGif2 = document.getElementById('pixelGif2');
    if (pixelGif1) pixelGif1.style.display = 'block';
    if (pixelGif2) pixelGif2.style.display = 'block';

    const menuDecorLeftBottom = document.getElementById('menuDecorLeftBottom');
    if (menuDecorLeftBottom) menuDecorLeftBottom.style.display = 'block';
    
    const menuDecorRightBottom2 = document.getElementById('menuDecorRightBottom2');
    if (menuDecorRightBottom2) menuDecorRightBottom2.style.display = 'block';

    const ledContainer = document.getElementById('ledGridContainer');
    if (ledContainer) ledContainer.style.display = 'none';

    const music = document.getElementById('menuMusic');
    const btn = document.getElementById('musicToggleBtn');
    
    btn.style.display = 'block';
    
    if (music && musicEnabled) {
        music.play().catch(error => {
            console.log("Pemutaran musik otomatis diblokir oleh browser.");
        });
    }
    btn.textContent = musicEnabled ? '🎵' : '🔇';
}

function exitGame() {
    alert('Thank you for your visit, see u next time! 👋');
    window.close();
}

function startQuiz(category) {
    currentCategory = category;
    currentQuestion = 0;
    score = 0;
    
    const music = document.getElementById('menuMusic');
    if (music) {
        music.pause();
        music.currentTime = 0;
    }
    
    document.getElementById('musicToggleBtn').style.display = 'none';
    
    document.getElementById('categorySelection').style.display = 'none';
    document.getElementById('loadingScreen').style.display = 'block';
    document.getElementById('catGif').style.display = 'none';
    
    const pixelGif1 = document.getElementById('pixelGif1');
    const pixelGif2 = document.getElementById('pixelGif2');
    if (pixelGif1) pixelGif1.style.display = 'none';
    if (pixelGif2) pixelGif2.style.display = 'none';

    const menuDecorLeftBottom = document.getElementById('menuDecorLeftBottom');
    if (menuDecorLeftBottom) menuDecorLeftBottom.style.display = 'none';
    
    const menuDecorRightBottom2 = document.getElementById('menuDecorRightBottom2');
    if (menuDecorRightBottom2) menuDecorRightBottom2.style.display = 'none';
    
    document.body.classList.add('quiz-active');
    
    // ▼▼▼ MODIFIKASI: Buat & tampilkan LED Dance Floor ▼▼▼
    createLedDanceFloor(); // Panggil fungsi untuk membuat LED
    // ▲▲▲ AKHIR MODIFIKASI ▲▲▲

    setTimeout(() => {
        document.getElementById('loadingScreen').style.display = 'none';
        document.getElementById('quizContainer').style.display = 'block';
        loadQuestion();
    }, 4000);
}

function loadQuestion() {
    answered = false;
    // Perbaikan kecil: ganti nama variabel agar tidak bentrok
    const questionData = quizData[currentCategory][currentQuestion]; 
    document.getElementById('question').textContent = `Soal ${currentQuestion + 1}: ${questionData.question}`;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    questionData.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => checkAnswer(index, btn);
        optionsDiv.appendChild(btn);
    });
    
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('resultImageContainer').style.display = 'none';
    document.getElementById('tryAgainGifScreen').style.display = 'none'; 
    updateScore();
}

function checkAnswer(selected, btn) {
    if (answered) return;
    
    answered = true;
    const question = quizData[currentCategory][currentQuestion];
    const buttons = document.querySelectorAll('.option-btn');
    
    buttons.forEach((button, index) => {
        button.disabled = true;
        if (index === question.correct) {
            button.classList.add('correct');
        }
    });
    
    if (selected === question.correct) {
        score++;
        btn.classList.add('correct');
    } else {
        btn.classList.add('wrong');
    }
    
    updateScore();
    document.getElementById('nextBtn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData[currentCategory].length) {
        loadQuestion();
    } else {
        showFinalScore();
    }
}

function updateScore() {
    document.getElementById('score').textContent = `Skor: ${score} / ${quizData[currentCategory].length}`;
}

function showFinalScore() {
    const percentage = (score / quizData[currentCategory].length) * 100;
    let message = '';
    let resultImgSrc = ''; 

    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('mainContainer').style.display = 'none';
    document.getElementById('catGif').style.display = 'none';

    // ▼▼▼ MODIFIKASI: Hapus LED Dance Floor ▼▼▼
    removeLedDanceFloor();
    // ▲▲▲ AKHIR MODIFIKASI ▲▲▲

    if (percentage >= 60) {
        const scoreMusic = document.getElementById('goodScoreMusic');
        if (scoreMusic && musicEnabled) { 
            scoreMusic.play().catch(e => console.log("Play diblokir"));
        }
        
        if (percentage === 100) {
            message = 'Oh woow, youve reached the high score!';
            resultImgSrc = 'stiker meme 3.jpg';
        } else if (percentage >= 80) {
            message = 'Excellent!';
            resultImgSrc = 'stiker meme 2.jpg';
        } else { 
            message = 'Perfect!';
            resultImgSrc = 'stiker meme 1.jpg';
        }
        
        document.getElementById('mainContainer').style.display = 'block';
        document.getElementById('quizContainer').style.display = 'block';
        
        document.getElementById('question').textContent = message;
        document.getElementById('options').innerHTML = '';
        document.getElementById('nextBtn').style.display = 'none';
        
        const resultImg = document.getElementById('resultImage');
        const resultImgContainer = document.getElementById('resultImageContainer');
        resultImg.src = resultImgSrc;
        resultImgContainer.style.display = 'block';

        document.body.classList.add('quiz-active');
        document.body.style.background = ''; 

    } else {
        const goMusic = document.getElementById('gameOverMusic');
        if (goMusic && musicEnabled) {
            goMusic.play().catch(e => console.log("Play diblokir"));
        }

        document.getElementById('tryAgainGifScreen').style.display = 'flex';
        
        document.body.classList.remove('quiz-active'); 
        document.body.style.background = '#000'; 
    }
}

function backToMenuFromTryAgain() {
    const goMusic = document.getElementById('gameOverMusic');
    if (goMusic) {
        goMusic.pause();
        goMusic.currentTime = 0; 
    }
    document.getElementById('tryAgainGifScreen').style.display = 'none'; 
    backToMenu();
    document.body.style.background = ''; 
}

function backToMenu() {
    const scoreMusic = document.getElementById('goodScoreMusic');
    if (scoreMusic) {
        scoreMusic.pause();
        scoreMusic.currentTime = 0; 
    }

    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('catGif').style.display = 'none';
    document.getElementById('resultImageContainer').style.display = 'none';
    document.getElementById('categorySelection').style.display = 'none';
    
    document.getElementById('loadingScreen').style.display = 'block';
    
    document.getElementById('mainContainer').style.display = 'block';
    
    const pixelGif1 = document.getElementById('pixelGif1');
    const pixelGif2 = document.getElementById('pixelGif2');
    if (pixelGif1) pixelGif1.style.display = 'none';
    if (pixelGif2) pixelGif2.style.display = 'none';
    
    document.getElementById('musicToggleBtn').style.display = 'none';

    const menuDecorLeftBottom = document.getElementById('menuDecorLeftBottom');
    if (menuDecorLeftBottom) menuDecorLeftBottom.style.display = 'none';

    const menuDecorRightBottom2 = document.getElementById('menuDecorRightBottom2');
    if (menuDecorRightBottom2) menuDecorRightBottom2.style.display = 'none';
    
    document.body.classList.remove('quiz-active');
    document.body.style.background = ''; 

    // ▼▼▼ MODIFIKASI: Hapus LED Dance Floor ▼▼▼
    removeLedDanceFloor();
    // ▲▲▲ AKHIR MODIFIKASI ▲▲▲

    setTimeout(() => {
        document.getElementById('loadingScreen').style.display = 'none';
        
        document.getElementById('categorySelection').style.display = 'flex'; 
        document.getElementById('catGif').style.display = 'block'; 
        
        if (pixelGif1) pixelGif1.style.display = 'block';
        if (pixelGif2) pixelGif2.style.display = 'block';
        if (menuDecorLeftBottom) menuDecorLeftBottom.style.display = 'block';
        if (menuDecorRightBottom2) menuDecorRightBottom2.style.display = 'block';

        const music = document.getElementById('menuMusic');
        const btn = document.getElementById('musicToggleBtn');
        btn.style.display = 'block'; 
        
        if (music && musicEnabled) { 
            music.play().catch(error => {
                console.log("Pemutaran musik otomatis diblokir oleh browser.");
            });
        }
        btn.textContent = musicEnabled ? '🎵' : '🔇';
        
        document.getElementById('tryAgainGifScreen').style.display = 'none'; 

    }, 4000);
}

// ▼▼▼ FUNGSI BARU UNTUK LED DANCE FLOOR (OPTIMIZED) ▼▼▼

function createLedDanceFloor() {
    ledGridContainer = document.getElementById('ledGridContainer');
    if (!ledGridContainer) return;

    // Atur properti CSS Grid secara dinamis
    ledGridContainer.style.gridTemplateColumns = `repeat(${NUM_LED_COLUMNS}, 1fr)`;
    ledGridContainer.style.gridTemplateRows = `repeat(${NUM_LED_ROWS}, 1fr)`;

    // Gunakan DocumentFragment untuk efisiensi DOM
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < NUM_LED_COLUMNS * NUM_LED_ROWS; i++) {
        const cell = document.createElement('div');
        cell.className = 'led-cell';
        cell.style.animationDelay = `${Math.random() * 10}s`; 
        fragment.appendChild(cell);
    }
    ledGridContainer.appendChild(fragment); // Hanya 1x operasi DOM
    ledGridContainer.style.display = 'grid'; // Tampilkan grid

    // Tambahkan SATU event listener ke PARENT (Event Delegation)
    ledGridContainer.addEventListener('mousemove', handleLedHover);
    ledGridContainer.addEventListener('mouseleave', handleGridLeave); // Untuk membersihkan saat mouse keluar grid
}

function removeLedDanceFloor() {
    if (ledGridContainer) {
        // Hapus event listener dari PARENT
        ledGridContainer.removeEventListener('mousemove', handleLedHover);
        ledGridContainer.removeEventListener('mouseleave', handleGridLeave);
        
        ledGridContainer.innerHTML = ''; // Hapus semua sel LED
        ledGridContainer.style.display = 'none';
        lastHoveredLed = null; // Reset pelacak
    }
}

// SATU FUNGSI UNTUK MENGATUR SEMUA HOVER
function handleLedHover(event) {
    const target = event.target;

    // Pastikan target adalah .led-cell dan bukan .led-grid-container
    if (target && target.classList.contains('led-cell')) {
        
        // Jika mouse masih di sel yang sama, jangan lakukan apa-apa
        if (target === lastHoveredLed) return;

        // Matikan hover di sel SEBELUMNYA
        if (lastHoveredLed) {
            lastHoveredLed.classList.remove('hover-effect');
        }

        // Nyalakan hover di sel BARU
        target.classList.add('hover-effect');
        lastHoveredLed = target; // Simpan sel ini sebagai sel "sebelumnya"
    }
}

// Fungsi untuk membersihkan saat mouse keluar dari seluruh grid
function handleGridLeave() {
    if (lastHoveredLed) {
        lastHoveredLed.classList.remove('hover-effect');
        lastHoveredLed = null;
    }
}
// ▲▲▲ AKHIR FUNGSI BARU ▲▲▲