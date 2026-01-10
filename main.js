document.addEventListener('DOMContentLoaded', () => {
    const numberContainer = document.getElementById('lotto-numbers');
    const generateBtn = document.getElementById('generate-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    function generateLottoNumbers() {
        numberContainer.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            const numbers = new Set();
            while (numbers.size < 6) {
                numbers.add(Math.floor(Math.random() * 45) + 1);
            }
            const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
            const lottoSetDiv = document.createElement('div');
            lottoSetDiv.className = 'lotto-set';
            sortedNumbers.forEach(number => {
                const numberBall = document.createElement('div');
                numberBall.className = 'number-ball';
                numberBall.textContent = number;
                numberBall.dataset.color = getColorForNumber(number);
                lottoSetDiv.appendChild(numberBall);
            });
            numberContainer.appendChild(lottoSetDiv);
        }
    }

    function getColorForNumber(number) {
        if (number <= 10) return 'yellow';
        if (number <= 20) return 'blue';
        if (number <= 30) return 'red';
        if (number <= 40) return 'gray';
        return 'green';
    }

    function setTheme(isDarkMode) {
        body.classList.toggle('dark-mode', isDarkMode);
        themeToggle.checked = isDarkMode;
    }

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme === 'dark');
    } else {
        // Check for system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark);
    }

    themeToggle.addEventListener('change', () => {
        const isDarkMode = themeToggle.checked;
        setTheme(isDarkMode);
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    });

    generateBtn.addEventListener('click', generateLottoNumbers);
    generateLottoNumbers();
});
