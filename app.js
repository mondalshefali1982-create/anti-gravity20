// Google I/O Premium Website - Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader Handler
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        if (preloader) {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        }
    });

    // Fallback if load event takes too long
    setTimeout(() => {
        if (preloader && !preloader.classList.contains('fade-out')) {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        }
    }, 3000);

    // 2. Canvas Background Stars / Particle Field
    initParticles();

    // 3. Scroll Reveal Animations (Intersection Observer)
    initScrollReveal();

    // 4. Glowing Card Mouse Tracker
    initGlowCards();

    // 5. Mock Gemini Spark Assistant Chatbot
    initGeminiChat();
});

/* Particle Canvas Implementation */
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.2 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * -0.4 - 0.1; // Float upwards
            this.color = getRandomColor();
            this.alpha = Math.random() * 0.5 + 0.3;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Recenter if particle goes off screen
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
            if (this.x < 0 || this.x > canvas.width) {
                this.x = Math.random() * canvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = this.size * 4;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.restore();
        }
    }

    function getRandomColor() {
        const colors = [
            '#4285F4', // Google Blue
            '#9B51E0', // Gemini Purple
            '#F06292', // Gemini Pink
            '#34A853', // Google Green
            '#FBBC05'  // Google Yellow
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    function init() {
        const count = Math.min(Math.floor(window.innerWidth / 15), 100);
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }
    init();

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        animationFrameId = requestAnimationFrame(animate);
    }
    animate();
}

/* Scroll Reveal using IntersectionObserver */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: Stop observing after it reveals once
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/* Glowing Border Effect for Cards */
function initGlowCards() {
    const cards = document.querySelectorAll('.glow-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

/* Interactive Mock Gemini Chat */
function initGeminiChat() {
    const chatContainer = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send-btn');
    const suggestPills = document.querySelectorAll('.suggest-pill');

    if (!chatContainer || !chatInput || !sendBtn) return;

    const responses = {
        theme: "The overarching theme of **Google I/O 2026** is the **Agentic Era**. AI is transitioning from an assistant that simply answers queries to autonomous agents (**like Gemini Spark**) that can plan, execute, and monitor complex tasks on your behalf 24/7.",
        spark: "**Gemini Spark** was the star of I/O 2026. It is a 24/7 personal cloud AI agent. Unlike standard chatbots, Spark runs persistently in the background. You can assign it jobs—like 'monitor flight prices and book if under $400' or 'aggregate research papers on XR'—and it operates even when your phone is locked.",
        flash: "**Gemini 3.5 Flash** is Google's new speed demon model. It features a massive latency reduction (4x faster than previous versions), making it the perfect engine for real-time agentic loops, fast code generation, and complex multimodal reasoning.",
        omni: "**Gemini Omni** is Google's cutting-edge 'world model'. It handles input in one modality and outputs in completely different configurations, showing off stunning real-time video-to-video editing, realistic physics simulation, and conversational script building.",
        android: "At I/O 2026, **Android XR** was showcased, demonstrating an operating system built from scratch for next-generation spatial computing. Consumer products in partnership with hardware manufacturers are scheduled for Fall 2026.",
        io2025: "**Google I/O 2025** was marked by the massive rollout of Gemini 1.5 Ultra with a 2-million context window, system-wide Android 16 AI integrations, and real-time vision upgrades via Project Astra.",
        io2024: "**Google I/O 2024** kicked off the Gemini era with the release of Gemini 1.5 Pro (1-million context window), AI Overviews in search, and the initial debut of Project Astra's conversational capabilities."
    };

    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.innerHTML = sender === 'gemini' ? '✦' : 'U';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        // Parse markdown bold **text** to HTML bold
        let htmlText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/`(.*?)`/g, '<code>$1</code>');
            
        contentDiv.innerHTML = htmlText;
        
        msgDiv.appendChild(avatar);
        msgDiv.appendChild(contentDiv);
        chatContainer.appendChild(msgDiv);
        
        // Smooth scroll to bottom
        chatContainer.scrollTop = chatContainer.scrollHeight;
        return msgDiv;
    }

    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message gemini-message typing-indicator';
        typingDiv.id = 'typing-indicator';
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.innerHTML = '✦';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        
        typingDiv.appendChild(avatar);
        typingDiv.appendChild(contentDiv);
        chatContainer.appendChild(typingDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    function handleUserInput(text) {
        if (!text.trim()) return;

        // User message
        appendMessage(text, 'user');
        chatInput.value = '';

        // Gemini typing simulation
        showTypingIndicator();

        setTimeout(() => {
            removeTypingIndicator();
            
            // Search matching keywords
            const query = text.toLowerCase();
            let reply = "I'm your Google I/O assistant. Ask me about the **Agentic Era**, **Gemini Spark**, **Gemini 3.5 Flash**, **Gemini Omni**, **Android XR**, or highlights from **I/O 2025** and **I/O 2024**!";
            
            if (query.includes('spark') || query.includes('personal agent')) {
                reply = responses.spark;
            } else if (query.includes('flash') || query.includes('3.5 flash')) {
                reply = responses.flash;
            } else if (query.includes('omni') || query.includes('world model')) {
                reply = responses.omni;
            } else if (query.includes('theme') || query.includes('2026') || query.includes('agentic')) {
                reply = responses.theme;
            } else if (query.includes('android') || query.includes('xr') || query.includes('glasses')) {
                reply = responses.android;
            } else if (query.includes('2025')) {
                reply = responses.io2025;
            } else if (query.includes('2024')) {
                reply = responses.io2024;
            }
            
            appendMessage(reply, 'gemini');
        }, 1200);
    }

    // Event listeners
    sendBtn.addEventListener('click', () => {
        handleUserInput(chatInput.value);
    });

    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleUserInput(chatInput.value);
        }
    });

    suggestPills.forEach(pill => {
        pill.addEventListener('click', () => {
            handleUserInput(pill.textContent);
        });
    });
}
