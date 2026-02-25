// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const enterBtn = document.getElementById('enter-btn');
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const musicIcon = musicToggle.querySelector('i');

// Force reflow on page load to fix responsive issues
function checkViewport() {
    const width = window.innerWidth;
    const body = document.body;
    const galleryGrid = document.querySelector('.gallery-grid');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const hero = document.getElementById('hero');
    const containers = document.querySelectorAll('.container');
    
    console.log('Checking viewport:', width, 'Gallery found:', !!galleryGrid, 'Items:', galleryItems.length);
    
    // Force body to be full width
    body.style.width = '100%';
    body.style.margin = '0';
    body.style.padding = '0';
    
    // Force hero to be centered
    if (hero) {
        hero.style.display = 'flex';
        hero.style.flexDirection = 'column';
        hero.style.justifyContent = 'center';
        hero.style.alignItems = 'center';
        hero.style.width = '100%';
    }
    
    // Force containers to be centered
    containers.forEach(container => {
        container.style.width = '100%';
        container.style.maxWidth = '1200px';
        container.style.margin = '0 auto';
    });
    
    // Remove all viewport classes
    body.classList.remove('mobile-view', 'tablet-view', 'desktop-view');
    
    // Add appropriate class and apply styles directly
    if (width <= 768) {
        body.classList.add('mobile-view');
        console.log('Applying mobile view');
        
        // Apply mobile styles directly
        if (galleryGrid) {
            galleryGrid.style.gridTemplateColumns = '1fr';
            galleryGrid.style.gridTemplateRows = 'auto';
            galleryGrid.style.display = 'grid';
        }
        
        galleryItems.forEach((item, index) => {
            item.style.gridColumn = '1';
            item.style.gridRow = 'auto';
            item.style.height = '250px';
        });
        
    } else if (width <= 1024) {
        body.classList.add('tablet-view');
        console.log('Applying tablet view');
        
        // Apply tablet styles directly
        if (galleryGrid) {
            galleryGrid.style.gridTemplateColumns = 'repeat(2, 1fr)';
            galleryGrid.style.gridTemplateRows = 'auto';
            galleryGrid.style.display = 'grid';
        }
        
        galleryItems.forEach((item, index) => {
            item.style.gridColumn = 'auto';
            item.style.gridRow = 'auto';
            item.style.height = '220px';
        });
        
    } else {
        body.classList.add('desktop-view');
        console.log('Applying desktop view');
        
        // Apply desktop styles directly
        if (galleryGrid) {
            galleryGrid.style.gridTemplateColumns = 'repeat(4, 1fr)';
            galleryGrid.style.gridTemplateRows = 'repeat(3, 250px)';
            galleryGrid.style.display = 'grid';
        }
        
        galleryItems.forEach((item, index) => {
            item.style.height = '250px';
            
            switch(index) {
                case 0: // Item 1
                    item.style.gridColumn = '1';
                    item.style.gridRow = '1';
                    break;
                case 1: // Item 2
                    item.style.gridColumn = '2';
                    item.style.gridRow = '1';
                    break;
                case 2: // Item 3 (large)
                    item.style.gridColumn = '3 / 5';
                    item.style.gridRow = '1 / 3';
                    item.style.height = 'auto';
                    break;
                case 3: // Item 4
                    item.style.gridColumn = '1';
                    item.style.gridRow = '2';
                    break;
                case 4: // Item 5
                    item.style.gridColumn = '2';
                    item.style.gridRow = '2';
                    break;
            }
        });
    }
}

// Run immediately when script loads
checkViewport();

window.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded fired');
    // Check viewport immediately
    checkViewport();
    
    // Trigger reflow
    document.body.offsetHeight;
    
    // Force recalculation of viewport units
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    
    // Check again after a short delay to ensure everything is loaded
    setTimeout(() => {
        console.log('Delayed check');
        checkViewport();
    }, 100);
    
    // Check again after images might have loaded
    setTimeout(() => {
        console.log('Final check');
        checkViewport();
    }, 500);
});

// Also run on load event
window.addEventListener('load', () => {
    console.log('Load event fired');
    checkViewport();
});

// Update viewport height on resize
window.addEventListener('resize', () => {
    console.log('Resize event fired');
    checkViewport();
    
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
});

// --- 1. Welcome & Music Control ---
enterBtn.addEventListener('click', () => {
    // Hide welcome screen
    welcomeScreen.style.transform = 'translateY(-100%)';
    
    // Play music
    playMusic();
    
    // Trigger initial confetti
    triggerConfetti();
});

let isPlaying = false;

function playMusic() {
    bgMusic.play().then(() => {
        isPlaying = true;
        musicToggle.classList.add('playing');
        musicIcon.classList.remove('fa-play');
        musicIcon.classList.add('fa-pause');
    }).catch(error => {
        console.log("Audio play blocked until interaction");
    });
}

function pauseMusic() {
    bgMusic.pause();
    isPlaying = false;
    musicToggle.classList.remove('playing');
    musicIcon.classList.remove('fa-pause');
    musicIcon.classList.add('fa-play');
}

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
});

// --- 2. Countdown Timer ---
// Set the date we're counting down to (Month Day, Year Time)
// BIRTHDAY: 27 Februari 2026
const countDownDate = new Date("Feb 27, 2026 00:00:00").getTime();

const countdownFunction = setInterval(() => {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    // Special messages based on remaining time
    const countdownElement = document.getElementById("countdown");
    if (days === 0 && hours === 0 && minutes === 0 && seconds <= 10 && seconds > 0) {
        // Final countdown
        countdownElement.style.animation = 'pulse 0.5s infinite';
    } else if (days === 0) {
        // Same day
        countdownElement.style.background = 'linear-gradient(45deg, var(--primary), var(--secondary))';
    } else if (days <= 7) {
        // One week or less
        countdownElement.style.borderColor = 'var(--primary)';
    }

    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById("countdown").innerHTML = "<h2>🎉 HAPPY BIRTHDAY SAYANG! 🎉</h2>";
        // Trigger celebration confetti
        triggerConfetti();
        setTimeout(() => triggerConfetti(), 2000);
        setTimeout(() => triggerConfetti(), 4000);
    }
}, 1000);

// --- 3. Confetti Effect ---
function triggerConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#FF8C69', '#7AC1B9', '#BFA2DB']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#FF8C69', '#7AC1B9', '#BFA2DB']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// Add click event for random confetti popup
document.addEventListener('click', (e) => {
    // Only trigger if not clicking buttons or interactive elements
    if(e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && e.target.tagName !== 'INPUT') {
        confetti({
            particleCount: 30,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
});

// --- 4. Scroll Reveal Animations ---
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((reveal) => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('visible');
        } else {
            // Optional: Remove class to re-animate on scroll up
            // reveal.classList.remove('visible'); 
        }
    });

    // Parallax Effect for shapes
    const scrolled = window.scrollY;
    document.querySelector('.shape-1').style.transform = `translateY(${scrolled * 0.5}px)`;
    document.querySelector('.shape-2').style.transform = `translateY(${-scrolled * 0.3}px)`;
};

window.addEventListener('scroll', revealOnScroll);

// --- 5. Lightbox ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.close-lightbox');

function openLightbox(imgSrc, caption) {
    lightbox.style.display = "block";
    lightboxImg.src = imgSrc;
    lightboxCaption.innerText = caption;
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeLightbox() {
    lightbox.style.display = "none";
    document.body.style.overflow = 'auto'; // Restore scrolling
}

document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
        const caption = img.nextElementSibling ? img.nextElementSibling.innerText : '';
        openLightbox(img.src, caption);
    });
});

closeBtn.addEventListener('click', closeLightbox);

// Close lightbox when clicking outside the image
window.onclick = function(event) {
    if (event.target == lightbox) {
        closeLightbox();
    }
}

// Close lightbox with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && lightbox.style.display === 'block') {
        closeLightbox();
    }
});

// --- 6. Interactive Games ---

// Candle Blowing Game
const blowButton = document.getElementById('blow-candles');
const candles = document.querySelectorAll('.candle');
let candlesLit = 5;

blowButton.addEventListener('click', () => {
    if (candlesLit > 0) {
        // Blow out random candle
        const litCandles = document.querySelectorAll('.candle.lit');
        if (litCandles.length > 0) {
            const randomCandle = litCandles[Math.floor(Math.random() * litCandles.length)];
            randomCandle.classList.remove('lit');
            randomCandle.classList.add('blown');
            candlesLit--;
            
            if (candlesLit === 0) {
                setTimeout(() => {
                    triggerConfetti();
                    alert('🎉 Selamat! Semua lilin sudah ditiup! Make a wish! 🌟');
                    // Reset game
                    setTimeout(() => {
                        candles.forEach(candle => {
                            candle.classList.remove('blown');
                            candle.classList.add('lit');
                        });
                        candlesLit = 5;
                    }, 3000);
                }, 500);
            }
        }
    }
});

// Gift Opening Game
const giftBoxes = document.querySelectorAll('.gift-box');
const giftResult = document.getElementById('gift-result');
const giftTimerBar = document.getElementById('gift-timer-bar');
let currentGiftTimeout = null; // Variable to store current timeout
let currentOpenedBox = null; // Variable to track currently opened box

const gifts = [
    {
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300',
        text: 'Kue ulang tahun spesial untukmu! 🎂'
    },
    {
        image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=300', 
        text: 'Hadiah istimewa di hari spesialmu! 🎁'
    },
    {
        image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=300',
        text: 'Balon warna-warni untuk perayaanmu! 🎈'
    },
    {
        image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=300',
        text: 'Cupcake manis untuk hari manismu! 🧁'
    }
];

function resetAllGifts() {
    // Clear any existing timeout
    if (currentGiftTimeout) {
        clearTimeout(currentGiftTimeout);
        currentGiftTimeout = null;
    }
    
    // Reset all gift boxes
    giftBoxes.forEach(box => {
        box.classList.remove('opened');
        box.textContent = '🎁';
    });
    
    // Reset gift result and timer bar
    giftResult.innerHTML = '<div class="gift-timer-bar" id="gift-timer-bar"></div>Klik kotak hadiah untuk membuka surprise!';
    giftResult.style.background = 'var(--accent)';
    
    // Reset timer bar
    const timerBar = document.getElementById('gift-timer-bar');
    if (timerBar) {
        timerBar.classList.remove('active');
        timerBar.style.width = '0%';
    }
    
    currentOpenedBox = null;
}

giftBoxes.forEach((box, index) => {
    box.addEventListener('click', () => {
        // If clicking a different box while one is already opened, reset first
        if (currentOpenedBox && currentOpenedBox !== box) {
            resetAllGifts();
        }
        
        if (!box.classList.contains('opened')) {
            box.classList.add('opened');
            box.textContent = '✨';
            currentOpenedBox = box;
            
            const gift = gifts[index];
            giftResult.innerHTML = `
                <div class="gift-timer-bar active" id="gift-timer-bar"></div>
                <img src="${gift.image}" alt="Gift ${index + 1}" onerror="this.style.display='none'">
                <div class="gift-text">${gift.text}</div>
            `;
            giftResult.style.background = 'linear-gradient(45deg, var(--primary), var(--secondary))';
            
            // Reset after 15 seconds
            currentGiftTimeout = setTimeout(() => {
                resetAllGifts();
            }, 15000);
        }
    });
});

// --- 7. Birthday Quiz ---
const quizQuestions = [
    {
        question: "Apa kepanjangan dari ASEAN?",
        options: ["🌏 Association of Southeast Asian Nations", "🌍 Asian Southeast Economic Alliance", "🌎 Alliance of South East Asian Nations", "🗺️ Association of South East Asian Network"],
        correct: 0
    },
    {
        question: "Sebutkan sila ke-3 Pancasila!",
        options: ["⚖️ Keadilan sosial bagi seluruh rakyat Indonesia", "🤝 Persatuan Indonesia", "🙏 Ketuhanan Yang Maha Esa", "👥 Kemanusiaan yang adil dan beradab"],
        correct: 1
    },
    {
        question: "Siapa proklamator kemerdekaan Indonesia?",
        options: ["🎖️ Soekarno dan Mohammad Hatta", "📜 Soekarno dan Soeharto", "🏛️ Mohammad Hatta dan Sjahrir", "⭐ Soekarno dan Tan Malaka"],
        correct: 0
    },
    {
        question: "Berapa jumlah provinsi di Indonesia saat ini?",
        options: ["📊 32 Provinsi", "🗺️ 34 Provinsi", "📍 36 Provinsi", "🏝️ 38 Provinsi"],
        correct: 3
    },
    {
        question: "Apa nama mata uang Indonesia?",
        options: ["💰 Ringgit", "💵 Rupiah", "💴 Baht", "💶 Peso"],
        correct: 1
    },
    {
        question: "Kapan Indonesia merdeka?",
        options: ["📅 17 Agustus 1945", "🗓️ 17 Agustus 1944", "📆 18 Agustus 1945", "🎌 16 Agustus 1945"],
        correct: 0
    },
    {
        question: "Siapa presiden pertama Indonesia?",
        options: ["👤 Mohammad Hatta", "🎖️ Soekarno", "🏛️ Soeharto", "⭐ Rival Ramadhan"],
        correct: 1
    },
    {
        question: "Apa nama lagu kebangsaan Indonesia?",
        options: ["🎵 Indonesia Raya", "🎶 Garuda Pancasila", "🎼 Bagimu Negeri", "🎤 Rayuan Pulau Kelapa"],
        correct: 0
    },
    {
        question: "Apa nama ibukota Indonesia?",
        options: ["🏙️ Surabaya", "🌆 Bandung", "🏛️ Jakarta", "🌃 Medan"],
        correct: 2
    },
    {
        question: "Berapa banyak pulau di Indonesia?",
        options: ["🏝️ Sekitar 13.000 pulau", "🌊 Sekitar 15.000 pulau", "⛵ Sekitar 17.000 pulau", "🚢 Sekitar 19.000 pulau"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let quizCompleted = false;

const quizQuestion = document.getElementById('quiz-question');
const quizResult = document.getElementById('quiz-result');
const restartBtn = document.getElementById('restart-quiz');

function displayQuestion() {
    if (!quizQuestion) {
        console.error('Quiz question element not found');
        return;
    }
    
    const q = quizQuestions[currentQuestion];
    const questionText = quizQuestion.querySelector('p');
    
    if (questionText) {
        questionText.textContent = q.question;
    }
    
    const options = quizQuestion.querySelectorAll('.quiz-option');
    options.forEach((option, index) => {
        if (q.options[index]) {
            option.textContent = q.options[index];
            option.className = 'quiz-option';
            option.onclick = () => selectAnswer(index, option);
        }
    });
}

function selectAnswer(selectedIndex, selectedButton) {
    const q = quizQuestions[currentQuestion];
    const options = quizQuestion.querySelectorAll('.quiz-option');
    
    // Track activity for quiz
    trackActivity('quiz');
    
    // Disable all buttons
    options.forEach(option => option.onclick = null);
    
    if (selectedIndex === q.correct) {
        selectedButton.classList.add('correct');
        score++;
        triggerConfetti();
    } else {
        selectedButton.classList.add('wrong');
        options[q.correct].classList.add('correct');
    }
    
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
            displayQuestion();
        } else {
            showQuizResult();
        }
    }, 2000);
}

function showQuizResult() {
    quizQuestion.style.display = 'none';
    quizResult.classList.remove('hidden');
    
    const scoreText = document.getElementById('quiz-score');
    scoreText.textContent = `Skor: ${score}/${quizQuestions.length}`;
    
    let message = '';
    if (score === quizQuestions.length) {
        message = '🏆 Hebat eyy ahahahha';
        triggerConfetti();
    } else if (score >= quizQuestions.length / 2) {
        message = '👍 Cukup bagusss tingkatkan supaya bisa jadi presiden';
    } else {
        message = '😅 yehhh kebanyakan main robloxxx kuranginn!';
    }
    
    scoreText.innerHTML += `<br><em>${message}</em>`;
    quizCompleted = true;
}

restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    quizCompleted = false;
    quizQuestion.style.display = 'block';
    quizResult.classList.add('hidden');
    displayQuestion();
});

// Initialize quiz
if (quizQuestion && restartBtn) {
    displayQuestion();
}

// --- 8. Enhanced Greeting Form ---
const greetingForm = document.getElementById('greeting-form');
const newWishesContainer = document.getElementById('new-wishes');

greetingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = greetingForm.querySelector('input[type="text"]');
    const messageInput = greetingForm.querySelector('textarea');
    
    if (nameInput.value.trim() && messageInput.value.trim()) {
        // Create new wish element
        const wishElement = document.createElement('div');
        wishElement.className = 'new-wish-item';
        wishElement.innerHTML = `
            <p>"${messageInput.value.trim()}"</p>
            <h4>- ${nameInput.value.trim()}</h4>
        `;
        
        // Add to container
        newWishesContainer.appendChild(wishElement);
        
        // Clear form
        nameInput.value = '';
        messageInput.value = '';
        
        // Show success message
        triggerConfetti();
        
        // Track activity
        trackActivity('greeting');
        
        // Auto scroll to new wish
        setTimeout(() => {
            wishElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 300);
    }
});

// --- 9. Activity Tracking & Surprise System ---
let userActivities = {
    visitedSections: new Set(),
    gamesPlayed: new Set(),
    interactionsCount: 0
};

function trackActivity(activity) {
    userActivities.interactionsCount++;
    
    switch(activity) {
        case 'candle':
            userActivities.gamesPlayed.add('candle');
            break;
        case 'gift':
            userActivities.gamesPlayed.add('gift');
            break;
        case 'quiz':
            userActivities.gamesPlayed.add('quiz');
            break;
        case 'greeting':
            userActivities.gamesPlayed.add('greeting');
            break;
    }
    
    checkForSurprise();
}

function checkForSurprise() {
    // Show surprise if user has interacted with multiple features
    if (userActivities.gamesPlayed.size >= 3 && userActivities.interactionsCount >= 5) {
        setTimeout(() => {
            showSurpriseModal();
        }, 1000);
    }
}

// Surprise Modal
const surpriseModal = document.getElementById('surprise-modal');
const closeSurprise = document.querySelector('.close-surprise');
const claimSurprise = document.getElementById('claim-surprise');

function showSurpriseModal() {
    if (!localStorage.getItem('birthdaySurpriseShown')) {
        surpriseModal.style.display = 'block';
        localStorage.setItem('birthdaySurpriseShown', 'true');
    }
}

closeSurprise.addEventListener('click', () => {
    surpriseModal.style.display = 'none';
});

claimSurprise.addEventListener('click', () => {
    // Epic confetti celebration
    const duration = 5000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 10,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#FF8C69', '#7AC1B9', '#BFA2DB', '#FFD1DC', '#E2F0CB']
        });
        confetti({
            particleCount: 10,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#FF8C69', '#7AC1B9', '#BFA2DB', '#FFD1DC', '#E2F0CB']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
    
    surpriseModal.style.display = 'none';
});

// --- 10. Enhanced Interactions ---

// Track candle game
const originalBlowHandler = blowButton.onclick;
blowButton.addEventListener('click', () => {
    trackActivity('candle');
});

// Track gift game
giftBoxes.forEach(box => {
    box.addEventListener('click', () => {
        trackActivity('gift');
    });
});

// Section visibility tracking
const sections = document.querySelectorAll('section[id]');
const observerOptions = {
    threshold: 0.3
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            userActivities.visitedSections.add(entry.target.id);
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// --- 11. Floating Hearts Trigger ---
function startFloatingHearts() {
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
        setTimeout(() => {
            heart.style.animationPlayState = 'running';
        }, index * 1000);
    });
}

// Start hearts after welcome screen
setTimeout(() => {
    startFloatingHearts();
}, 3000);

// --- 12. Easter Eggs ---
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Secret easter egg!
        triggerConfetti();
        alert('🎮 Konami Code activated! You found the secret! 🎉');
        
        // Change background temporarily
        document.body.style.background = 'linear-gradient(45deg, #FF8C69, #7AC1B9, #BFA2DB)';
        document.body.style.backgroundSize = '400% 400%';
        document.body.style.animation = 'gradientShift 3s ease infinite';
        
        setTimeout(() => {
            document.body.style.background = '';
            document.body.style.animation = '';
        }, 10000);
        
        konamiCode = [];
    }
});

// Add gradient animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
`;
document.head.appendChild(style);

// --- 13. Love Letter Envelope ---
const loveEnvelope = document.getElementById('love-envelope');
const loveLetterModal = document.getElementById('love-letter-modal');
const closeLoveLetter = document.getElementById('close-love-letter');
const closeLetterBtn = document.getElementById('close-letter-btn');

function openLoveLetter() {
    loveLetterModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    triggerConfetti();
}

function closeLoveLetterModal() {
    loveLetterModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

loveEnvelope.addEventListener('click', openLoveLetter);
closeLoveLetter.addEventListener('click', closeLoveLetterModal);
closeLetterBtn.addEventListener('click', closeLoveLetterModal);

// Close love letter modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === loveLetterModal) {
        closeLoveLetterModal();
    }
});

// Close love letter modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && loveLetterModal.style.display === 'block') {
        closeLoveLetterModal();
    }
});
