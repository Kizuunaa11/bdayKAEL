document.addEventListener('DOMContentLoaded', () => {

    // ==== SETUP & SELECTORS ====
    const screens = {
        start: document.getElementById('start-screen'),
        loading: document.getElementById('loading-screen'),
        dashboard: document.getElementById('dashboard-screen'),
        story: document.getElementById('story-screen'),
        special: document.getElementById('special-screen')
    };

    const buttons = {
        start: document.getElementById('start-btn'),
        startStory: document.getElementById('start-story-btn'),
        next: document.getElementById('next-btn'),
        restart: document.getElementById('restart-btn')
    };

    const bgMusic = document.getElementById('bg-music');
    const clickSfx = document.getElementById('click-sfx');

    // Mute warning/Volume setup
    bgMusic.volume = 0.4;
    clickSfx.volume = 0.8;

    const playSound = () => {
        clickSfx.currentTime = 0;
        clickSfx.play().catch(e => console.log('Audio requires user interaction first.'));
    };

    // ==== PARTICLE GENERATOR ====
    function createParticles() {
        const container = document.getElementById('particles');
        const colors = ['#00e5ff', '#9d00ff', '#f9d71c'];
        const particleCount = window.innerWidth < 768 ? 20 : 40;

        for (let i = 0; i < particleCount; i++) {
            let p = document.createElement('div');
            p.classList.add('particle');
            
            let size = Math.random() * 4 + 2;
            let left = Math.random() * 100;
            let duration = Math.random() * 10 + 5;
            let delay = Math.random() * 5;
            let color = colors[Math.floor(Math.random() * colors.length)];

            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.left = `${left}vw`;
            p.style.background = color;
            p.style.boxShadow = `0 0 10px ${color}`;
            p.style.animationDuration = `${duration}s`;
            p.style.animationDelay = `${delay}s`;

            container.appendChild(p);
        }
    }
    createParticles();

    // ==== TRANSITION HANDLER ====
    function switchScreen(from, to, delay = 0) {
        from.classList.remove('active');
        setTimeout(() => {
            to.classList.add('active');
        }, delay);
    }

    // ==== 1. START TO DASHBOARD LOGIC ====
    buttons.start.addEventListener('click', () => {
        playSound();
        bgMusic.play().catch(e => console.log("Audio play prevented by browser policy"));
        
        switchScreen(screens.start, screens.loading);
        
        setTimeout(() => {
            switchScreen(screens.loading, screens.dashboard, 600);
            setTimeout(typeGreeting, 1200);
        }, 2000); // 2 seconds fake loading time
    });

    // Dashboard Typing Effect
    const greetingText = "Hai Ultha...";
    const greetingContainer = document.getElementById('greeting-text');
    let greetingIdx = 0;

    function typeGreeting() {
        if (greetingIdx < greetingText.length) {
            greetingContainer.innerHTML += greetingText.charAt(greetingIdx);
            greetingIdx++;
            setTimeout(typeGreeting, 100);
        }
    }

    // ==== 2. DASHBOARD TO STORY LOGIC ====
    buttons.startStory.addEventListener('click', () => {
        playSound();
        switchScreen(screens.dashboard, screens.story, 600);
        setTimeout(playNextDialogue, 1000);
    });

    // ==== 3. STORY VISUAL NOVEL LOGIC ====
    const storyLines = [
        "System Log initialized. Reading memory blocks...",
        "Throughout this journey, many bugs were fixed and features were built.",
        "But the greatest achievement wasn't the code we wrote.",
        "It was the moments we shared, the laughs we had, and the support given.",
        "Initiating final protocol..."
    ];
    let currentStoryIdx = 0;
    let isTyping = false;
    let typeInterval;
    const storyTextArea = document.getElementById('story-text');

    function playNextDialogue() {
        if (currentStoryIdx < storyLines.length) {
            isTyping = true;
            buttons.next.style.opacity = '0.5';
            storyTextArea.innerHTML = '';
            
            let text = storyLines[currentStoryIdx];
            let charIdx = 0;
            
            clearInterval(typeInterval);
            typeInterval = setInterval(() => {
                if (charIdx < text.length) {
                    storyTextArea.innerHTML += text.charAt(charIdx);
                    charIdx++;
                } else {
                    clearInterval(typeInterval);
                    isTyping = false;
                    buttons.next.style.opacity = '1';
                }
            }, 40); // typing speed
            
            currentStoryIdx++;
        } else {
            // End of story
            switchScreen(screens.story, screens.special, 800);
        }
    }

    buttons.next.addEventListener('click', () => {
        if (!isTyping) {
            playSound();
            playNextDialogue();
        } else {
            // Skip typing - show full text immediately
            clearInterval(typeInterval);
            storyTextArea.innerHTML = storyLines[currentStoryIdx - 1];
            isTyping = false;
            buttons.next.style.opacity = '1';
        }
    });

    // ==== 4. RESTART/RETURN LOGIC ====
    buttons.restart.addEventListener('click', () => {
        playSound();
        // Reset states
        currentStoryIdx = 0;
        greetingIdx = 0;
        greetingContainer.innerHTML = '';
        storyTextArea.innerHTML = '';
        
        switchScreen(screens.special, screens.start, 600);
    });
});
