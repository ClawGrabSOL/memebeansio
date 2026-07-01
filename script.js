// ===== Floating Beans Background =====
const beansBg = document.getElementById('beansBg');
const beanEmojis = ['🫘', '🥜', '🌱', '💚', '💛', '💖'];

function createFloatingBean() {
    const bean = document.createElement('div');
    bean.className = 'floating-bean';
    bean.textContent = beanEmojis[Math.floor(Math.random() * beanEmojis.length)];
    bean.style.left = Math.random() * 100 + '%';
    bean.style.animationDuration = (15 + Math.random() * 20) + 's';
    bean.style.fontSize = (1 + Math.random() * 2) + 'rem';
    beansBg.appendChild(bean);

    // Remove after animation
    setTimeout(() => bean.remove(), 35000);
}

// Create initial beans
for (let i = 0; i < 15; i++) {
    setTimeout(createFloatingBean, i * 500);
}

// Keep creating beans
setInterval(createFloatingBean, 2000);

// ===== Game Mode Selection =====
const modeCards = document.querySelectorAll('.mode-card');

modeCards.forEach(card => {
    card.addEventListener('click', () => {
        modeCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
    });
});

// ===== Play Button =====
const playBtn = document.getElementById('playBtn');
const playerNameInput = document.getElementById('playerName');
const loadingScreen = document.getElementById('loadingScreen');

playBtn.addEventListener('click', () => {
    // Show loading screen (infinite)
    loadingScreen.classList.add('active');
    
    // Cycle through loading messages
    const loadingTexts = [
        'Finding game...',
        'Connecting to server...',
        'Loading map...',
        'Waiting for players...',
        'Almost ready...',
        'Joining lobby...',
        'Syncing...'
    ];
    const loadingTextEl = document.querySelector('.loading-text');
    let textIndex = 0;
    
    setInterval(() => {
        textIndex = (textIndex + 1) % loadingTexts.length;
        loadingTextEl.textContent = loadingTexts[textIndex];
    }, 2500);
});

// Enter key to play
playerNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        playBtn.click();
    }
});

// ===== Player Count Animation =====
const playerCountEl = document.getElementById('playerCount');
let baseCount = 347;

function updatePlayerCount() {
    const change = Math.floor(Math.random() * 10) - 5;
    baseCount = Math.max(180, Math.min(600, baseCount + change));
    playerCountEl.textContent = baseCount.toLocaleString();
}

setInterval(updatePlayerCount, 3000);

// ===== Bean Eyes Follow Mouse =====
const eyes = document.querySelectorAll('.eye');

document.addEventListener('mousemove', (e) => {
    eyes.forEach(eye => {
        const rect = eye.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        const distance = 3;
        
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        eye.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ===== Leaderboard Hover Effect =====
const lbEntries = document.querySelectorAll('.lb-entry');

lbEntries.forEach(entry => {
    entry.addEventListener('mouseenter', () => {
        entry.style.transform = 'translateX(8px)';
    });
    entry.addEventListener('mouseleave', () => {
        entry.style.transform = 'translateX(0)';
    });
});

// ===== Key Press Animation =====
const keys = document.querySelectorAll('.key');

document.addEventListener('keydown', (e) => {
    keys.forEach(key => {
        if (key.textContent.toLowerCase() === e.key.toLowerCase() ||
            (e.code === 'Space' && key.textContent === 'SPACE') ||
            (e.shiftKey && key.textContent === 'SHIFT')) {
            key.style.transform = 'translateY(4px)';
            key.style.borderBottomWidth = '2px';
            key.style.background = 'linear-gradient(180deg, #4ade80 0%, #22c55e 100%)';
        }
    });
});

document.addEventListener('keyup', (e) => {
    keys.forEach(key => {
        if (key.textContent.toLowerCase() === e.key.toLowerCase() ||
            (e.code === 'Space' && key.textContent === 'SPACE') ||
            (!e.shiftKey && key.textContent === 'SHIFT')) {
            key.style.transform = '';
            key.style.borderBottomWidth = '';
            key.style.background = '';
        }
    });
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate feature cards
document.querySelectorAll('.feature-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.5s ease ${i * 0.1}s`;
    observer.observe(card);
});

// Animate leaderboard entries
document.querySelectorAll('.lb-entry').forEach((entry, i) => {
    entry.style.opacity = '0';
    entry.style.transform = 'translateX(-30px)';
    entry.style.transition = `all 0.4s ease ${i * 0.1}s`;
    observer.observe(entry);
});

// ===== Easter Egg: Konami Code =====
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            // Easter egg activated!
            document.body.style.animation = 'rainbow 2s linear infinite';
            const style = document.createElement('style');
            style.textContent = `
                @keyframes rainbow {
                    0% { filter: hue-rotate(0deg); }
                    100% { filter: hue-rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
            
            setTimeout(() => {
                document.body.style.animation = '';
                style.remove();
            }, 5000);
            
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// ===== Console Easter Egg =====
console.log(`
%c🫘 MEMEBEANS.io %c

%cWant to hack the leaderboard? Nice try! 😏
Join our Discord to learn more about the game.
`,
    'font-size: 24px; font-weight: bold;',
    '',
    'font-size: 12px; color: #94a3b8;'
);
