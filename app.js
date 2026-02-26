// DOM Elements
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const greetingMessage = document.getElementById('greetingMessage');
const canvas = document.getElementById('animationCanvas');
const ctx = canvas.getContext('2d');

// Animation state
let animationId = null;
let isAnimating = false;
let particles = [];

// Canvas setup
function setupCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

setupCanvas();
window.addEventListener('resize', setupCanvas);

// Clear any running animation
function clearAnimation() {
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
    isAnimating = false;
    particles = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Animation 1: Confetti
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8', '#a29bfe'];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 4 - 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5,
            shape: Math.random() > 0.5 ? 'rect' : 'circle'
        });
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = 0;
    
    particles.forEach((p, index) => {
        if (p.y < canvas.height + 50) {
            activeParticles++;
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            
            if (p.shape === 'rect') {
                ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }
            
            ctx.restore();
            
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;
            p.speedY += 0.05;
        }
    });
    
    if (activeParticles > 0) {
        animationId = requestAnimationFrame(animateConfetti);
    } else {
        clearAnimation();
    }
}

// Animation 2: Party Popper Effect
function createPartyPopper() {
    const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    const popperCount = 100;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    for (let i = 0; i < popperCount; i++) {
        const angle = (Math.PI * 2 * i) / popperCount + Math.random() * 0.5;
        const speed = Math.random() * 15 + 8;
        
        particles.push({
            x: centerX,
            y: centerY,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedX: Math.cos(angle) * speed,
            speedY: Math.sin(angle) * speed,
            life: 1,
            decay: Math.random() * 0.015 + 0.005,
            trail: []
        });
    }
}

function animatePartyPopper() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = 0;
    
    particles.forEach((p) => {
        if (p.life > 0) {
            activeParticles++;
            
            // Draw trail
            p.trail.push({ x: p.x, y: p.y, life: p.life });
            if (p.trail.length > 10) p.trail.shift();
            
            p.trail.forEach((t, i) => {
                ctx.beginPath();
                ctx.arc(t.x, t.y, p.size * (i / p.trail.length) * t.life, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = (i / p.trail.length) * t.life * 0.5;
                ctx.fill();
            });
            
            // Draw particle
            ctx.globalAlpha = p.life;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
            
            ctx.globalAlpha = 1;
            
            // Update position
            p.x += p.speedX;
            p.y += p.speedY;
            p.speedY += 0.3; // Gravity
            p.speedX *= 0.99; // Air resistance
            p.life -= p.decay;
        }
    });
    
    if (activeParticles > 0) {
        animationId = requestAnimationFrame(animatePartyPopper);
    } else {
        clearAnimation();
    }
}

// Animation 3: Glowing Burst
function createGlowingBurst() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    const burstCount = 60;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Create expanding rings
    for (let ring = 0; ring < 3; ring++) {
        particles.push({
            type: 'ring',
            x: centerX,
            y: centerY,
            radius: 10,
            maxRadius: 400 + ring * 100,
            color: colors[ring % colors.length],
            lineWidth: 8 - ring * 2,
            speed: 8 + ring * 2,
            life: 1,
            decay: 0.008
        });
    }
    
    // Create glowing particles
    for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount;
        const speed = Math.random() * 6 + 4;
        
        particles.push({
            type: 'glow',
            x: centerX,
            y: centerY,
            size: Math.random() * 20 + 10,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedX: Math.cos(angle) * speed,
            speedY: Math.sin(angle) * speed,
            life: 1,
            decay: Math.random() * 0.01 + 0.008,
            pulse: Math.random() * Math.PI * 2
        });
    }
}

function animateGlowingBurst() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = 0;
    
    particles.forEach((p) => {
        if (p.life > 0) {
            activeParticles++;
            
            if (p.type === 'ring') {
                // Draw expanding ring
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.strokeStyle = p.color;
                ctx.lineWidth = p.lineWidth * p.life;
                ctx.globalAlpha = p.life * 0.8;
                ctx.stroke();
                
                // Add glow effect
                ctx.shadowBlur = 30;
                ctx.shadowColor = p.color;
                ctx.stroke();
                ctx.shadowBlur = 0;
                
                p.radius += p.speed;
                if (p.radius >= p.maxRadius) {
                    p.life -= p.decay * 3;
                } else {
                    p.life -= p.decay;
                }
            } else if (p.type === 'glow') {
                // Draw glowing particle
                const pulseSize = p.size * (1 + Math.sin(p.pulse) * 0.3);
                
                // Outer glow
                const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, pulseSize);
                gradient.addColorStop(0, p.color);
                gradient.addColorStop(0.5, p.color + '80');
                gradient.addColorStop(1, p.color + '00');
                
                ctx.globalAlpha = p.life * 0.8;
                ctx.beginPath();
                ctx.arc(p.x, p.y, pulseSize, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
                
                // Inner bright core
                ctx.beginPath();
                ctx.arc(p.x, p.y, pulseSize * 0.3, 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff';
                ctx.globalAlpha = p.life;
                ctx.fill();
                
                p.x += p.speedX;
                p.y += p.speedY;
                p.speedX *= 0.98;
                p.speedY *= 0.98;
                p.pulse += 0.2;
                p.life -= p.decay;
            }
            
            ctx.globalAlpha = 1;
        }
    });
    
    if (activeParticles > 0) {
        animationId = requestAnimationFrame(animateGlowingBurst);
    } else {
        clearAnimation();
    }
}

// Animation selector
const animations = [
    { name: 'confetti', create: createConfetti, animate: animateConfetti },
    { name: 'partyPopper', create: createPartyPopper, animate: animatePartyPopper },
    { name: 'glowingBurst', create: createGlowingBurst, animate: animateGlowingBurst }
];

function triggerRandomAnimation() {
    // Clear any existing animation first
    clearAnimation();
    
    // Small delay to ensure previous animation is fully cleared
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * animations.length);
        const selectedAnimation = animations[randomIndex];
        
        isAnimating = true;
        selectedAnimation.create();
        selectedAnimation.animate();
        
        console.log(`Animation triggered: ${selectedAnimation.name}`);
    }, 50);
}

// Greeting functionality
function showGreeting() {
    const name = nameInput.value.trim();
    
    if (name) {
        greetingMessage.innerHTML = `Hello <span class="name">${escapeHtml(name)}</span>!`;
        greetingMessage.classList.add('visible');
        triggerRandomAnimation();
    } else {
        greetingMessage.innerHTML = 'Please enter your name!';
        greetingMessage.classList.add('visible');
        greetingMessage.style.color = '#e74c3c';
        setTimeout(() => {
            greetingMessage.style.color = '#333';
        }, 2000);
    }
}

// Utility function to escape HTML and prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event listeners
greetBtn.addEventListener('click', showGreeting);

nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        showGreeting();
    }
});

// Focus input on page load
nameInput.focus();

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showGreeting,
        triggerRandomAnimation,
        clearAnimation,
        animations,
        escapeHtml
    };
}
