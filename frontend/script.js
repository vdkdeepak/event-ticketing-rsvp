// Dark Mode Setup
const darkBtn = document.getElementById('darkBtn');
darkBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const icon = darkBtn.querySelector('i');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
});

// Countdown Timer logic
const startCountdown = () => {
    const timerElement = document.getElementById('timer');
    if (!timerElement) return;

    let targetTime = 345600; // placeholder remaining seconds
    setInterval(() => {
        if(targetTime <= 0) return;
        targetTime--;
        
        const days = Math.floor(targetTime / (3600 * 24));
        const hours = Math.floor((targetTime % (3600 * 24)) / 3600);
        const mins = Math.floor((targetTime % 3600) / 60);
        const secs = targetTime % 60;

        timerElement.innerText = `${days}d : ${hours}h : ${mins}m : ${secs}s`;
    }, 1000);
};
startCountdown();