const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionScreen = document.getElementById('question-screen');
const successScreen = document.getElementById('success-screen');

// Function to move the NO button
function moveNo() {
    // Calculate random positions
    // Subtracting button size to keep it within the visible window
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

// Event Listeners
noBtn.addEventListener('mouseover', moveNo);
noBtn.addEventListener('touchstart', moveNo); // For mobile users

yesBtn.addEventListener('click', () => {
    questionScreen.style.display = 'none';
    successScreen.style.display = 'block';
    
    // Trigger Confetti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff85a2', '#ffdee9', '#ffffff']
    });
});