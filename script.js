// Apology messages based on your story
const messages = {
    page1: "Baby Girl, I'm so sorry for what happened in class. When mam called everyone to go to Karatha class, I went but didn't ask you because you were fasting in Ramzan. I didn't want to disturb you. But others told you and it hurt you deeply when they said I'm going so you should too. 💔",
    page2: "You felt left out and changed your place, it broke my heart seeing you hurt. I should have told you directly or checked with you first. Please forgive me, my Baby Girl. You're my best friend and I love you so much. 😢🙏",
    page3: "Thank you for forgiving me! You're the best Baby Girl ever! Let's be happy together forever! Our friendship is stronger now. I promise to always think of you first. ❤️🎊🥰"
};

// Apology state
let apologyPercent = 0;
let currentPage = 1;

// Typing effect function
function typeWriter(elementId, text, speed = 50) {
    const element = document.getElementById(elementId);
    element.innerHTML = '';
    let i = 0;
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            element.innerHTML += '<span class="cursor">_</span>';
        }
    }
    type();
}

// Page navigation
function nextPage() {
    document.getElementById('page' + currentPage).classList.remove('active');
    currentPage++;
    document.getElementById('page' + currentPage).classList.add('active');
    if (currentPage === 2) {
        typeWriter('typing2', messages.page2);
        updateApologyBar();
    }
}

function prevPage() {
    document.getElementById('page' + currentPage).classList.remove('active');
    currentPage--;
    document.getElementById('page' + currentPage).classList.add('active');
}

// Update apology percentage (interactive)
function updateApology(increase) {
    if (increase) {
        apologyPercent = Math.min(100, apologyPercent + 30); // Forgive button increases
    } else {
        apologyPercent = Math.max(0, apologyPercent - 10); // Hurt button decreases slightly
    }
    updateApologyBar();
    
    if (apologyPercent >= 100) {
        setTimeout(() => {
            nextPage();
            typeWriter('typing3', messages.page3);
            startEmojiRain();
        }, 500);
    }
}

function updateApologyBar() {
    const level = document.getElementById('apologyLevel');
    const percent = document.getElementById('percent');
    
    level.style.width = apologyPercent + '%';
    percent.textContent = apologyPercent + '%';
    
    // Color change based on percentage
    if (apologyPercent > 70) {
        level.style.background = 'linear-gradient(90deg, #00ff88, #00ff00)';
        percent.style.color = '#00ff88';
    } else if (apologyPercent > 40) {
        level.style.background = 'linear-gradient(90deg, #ffd700, #ffed4e)';
        percent.style.color = '#ffd700';
    } else {
        level.style.background = 'linear-gradient(90deg, #ff4757, #ff3838)';
        percent.style.color = '#ff4757';
    }
    
    // Emotional feedback
    let feedback = document.querySelector('.typing-text');
    if (apologyPercent < 30) {
        feedback.innerHTML += '<br><em>She looks sad... Try forgiving! 😢</em>';
    } else if (apologyPercent > 70) {
        feedback.innerHTML += '<br><em>She\'s smiling now! ❤️</em>';
    }
}

// Emoji rain for happy final page
function startEmojiRain() {
    const rain = document.querySelector('.emoji-rain');
    const emojis = ['❤️', '🥰', '😍', '🎉', '✨', '🌟', '💕', '😘'];
    
    function createEmoji() {
        const emoji = document.createElement('div');
        emoji.className = 'emoji';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDuration = (Math.random() * 3 + 2) + 's';
        emoji.style.animationDelay = Math.random() * 2 + 's';
        rain.appendChild(emoji);
        
        setTimeout(() => {
            emoji.remove();
        }, 5000);
    }
    
    setInterval(createEmoji, 300);
}

// Initialize on page load
window.onload = function() {
    typeWriter('typing1', messages.page1);
};