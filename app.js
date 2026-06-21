document.addEventListener('DOMContentLoaded', () => {
    const questionCard = document.getElementById('question-card');
    const noCard = document.getElementById('no-card');
    const yesCard = document.getElementById('yes-card');
    
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const btnRetry = document.getElementById('btn-retry');

    // Make the NO button a bit elusive just for fun (optional, but requested simple sticker fall)
    // Actually the prompt says "si le da en la opcion que no", so they need to be able to click it.
    // I will just make it clickable normally.

    function hideAllCards() {
        questionCard.classList.add('hidden');
        noCard.classList.add('hidden');
        yesCard.classList.add('hidden');
        
        // Reset animations
        const sticker = noCard.querySelector('.sticker');
        if (sticker) {
            sticker.style.animation = 'none';
            sticker.offsetHeight; /* trigger reflow */
            sticker.style.animation = null; 
        }
    }

    btnNo.addEventListener('click', () => {
        hideAllCards();
        noCard.classList.remove('hidden');
    });

    btnRetry.addEventListener('click', () => {
        hideAllCards();
        questionCard.classList.remove('hidden');
    });

    btnYes.addEventListener('click', () => {
        hideAllCards();
        yesCard.classList.remove('hidden');
        createConfetti();
    });

    // Simple Confetti
    function createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9f43', '#ff9ff3'];
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            document.body.appendChild(confetti);

            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 2;
            
            confetti.animate([
                { transform: `translate3d(0,0,0) rotate(0deg)`, opacity: 1 },
                { transform: `translate3d(${Math.random()*200 - 100}px, 100vh, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                delay: delay * 1000,
                easing: 'cubic-bezier(.37,0,.63,1)',
                fill: 'forwards'
            });

            setTimeout(() => {
                confetti.remove();
            }, (duration + delay) * 1000);
        }
    }
});
