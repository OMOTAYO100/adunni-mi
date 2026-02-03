function createHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['❤️', '💖', '💗', '💓', '💕'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart text-2xl';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 300);
}

const noBtn = document.getElementById('noBtn');

function showStrongEmoji(e) {
    const rect = noBtn.getBoundingClientRect();
    const x = e.clientX || (rect.left + rect.width / 2);
    const y = e.clientY || (rect.top);

    const emoji = document.createElement('div');
    emoji.className = 'fixed text-4xl pointer-events-none z-50 animate-float-up';
    emoji.style.left = `${x}px`;
    emoji.style.top = `${y}px`;
    emoji.innerText = '😤';
    
    document.body.appendChild(emoji);

    setTimeout(() => emoji.remove(), 1000);
}

noBtn.addEventListener('mouseover', (e) => showStrongEmoji(e));
noBtn.addEventListener('mousedown', (e) => showStrongEmoji(e));
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    showStrongEmoji(e.touches[0]);
});

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showStrongEmoji(e);
});

function handleYesClick() {
    const proposalSection = document.getElementById('proposal-section');
    const successSection = document.getElementById('success-section');
    
    proposalSection.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    proposalSection.style.opacity = '0';
    proposalSection.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        proposalSection.classList.add('hidden');
        
        successSection.classList.remove('hidden');
        successSection.classList.add('flex', 'flex-col', 'items-center');
        
        const children = successSection.querySelectorAll('.animate-pop');
        children.forEach((child, index) => {
            child.style.animationDelay = `${index * 0.2}s`;
        });

        document.body.style.overflow = 'auto';
        
        burstHearts();
    }, 500);
}

function burstHearts() {
    for(let i = 0; i < 50; i++) {
        setTimeout(() => {
            const burstHeart = document.createElement('div');
            burstHeart.className = 'heart text-3xl fixed pointer-events-none z-50';
            burstHeart.style.left = '50vw';
            burstHeart.style.top = '50vh';
            burstHeart.style.transition = 'all 1s ease-out';
            burstHeart.innerText = '💖';
            document.body.appendChild(burstHeart);
            
            const destX = (Math.random() - 0.5) * 200;
            const destY = (Math.random() - 0.5) * 200;
            
            requestAnimationFrame(() => {
                burstHeart.style.transform = `translate(${destX}vw, ${destY}vh) scale(2) rotate(${Math.random() * 360}deg)`;
                burstHeart.style.opacity = '0';
            });
            
            setTimeout(() => burstHeart.remove(), 1000);
        }, i * 20);
    }
}

window.onload = createHearts;
