// Categorías de palabras para Analista de Sistemas
const wordCategories = {
    'bases-datos': {
        name: 'Bases de Datos',
        words: ['ORACLE', 'MYSQL', 'POSTGRESQL', 'MONGODB', 'SQLSERVER', 'REDIS', 'CASSANDRA', 'ELASTICSEARCH', 'NORMALIZACION', 'INDICE', 'TRANSACCION', 'BACKUP', 'QUERY', 'SCHEMA', 'TRIGGER', 'STOREDPROCEDURE', 'VIEW', 'FOREIGNKEY', 'PRIMARYKEY', 'JOIN']
    },
    'redes': {
        name: 'Redes',
        words: ['TCPIP', 'ROUTER', 'SWITCH', 'FIREWALL', 'DNS', 'DHCP', 'VPN', 'LAN', 'WAN', 'PROTOCOLO', 'SUBNET', 'GATEWAY', 'ETHERNET', 'WIFI', 'BLUETOOTH', 'NAT', 'OSPF', 'BGP', 'STP', 'VLAN']
    },
    'seguridad': {
        name: 'Seguridad',
        words: ['AUTENTICACION', 'AUTORIZACION', 'ENCRIPTACION', 'HASH', 'SSL', 'TLS', 'PKI', 'IDS', 'IPS', 'PENETRATION', 'VULNERABILIDAD', 'PATCH', 'MALWARE', 'PHISHING', 'RANSOMWARE', 'FIREWALL', 'ANTIVIRUS', 'ENCRYPTION', 'DECRYPTION', 'TOKEN']
    },
    'desarrollo': {
        name: 'Desarrollo',
        words: ['JAVASCRIPT', 'PYTHON', 'JAVA', 'API', 'REST', 'SOAP', 'MICROSERVICIOS', 'DEVOPS', 'CI', 'CD', 'GIT', 'DOCKER', 'KUBERNETES', 'JENKINS', 'REACT', 'NODEJS', 'ANGULAR', 'VUE', 'TYPESCRIPT', 'JSON']
    },
    'infraestructura': {
        name: 'Infraestructura',
        words: ['SERVIDOR', 'CLOUD', 'AWS', 'AZURE', 'VIRTUALIZACION', 'CONTAINER', 'KUBERNETES', 'LOADBALANCER', 'MONITOREO', 'LOGS', 'BACKUP', 'DISASTER', 'VMWARE', 'HYPERV', 'STORAGE', 'NETWORK', 'DATACENTER', 'HOSTING', 'DOMAIN', 'CDN']
    },
    'metodologias': {
        name: 'Metodologías',
        words: ['AGILE', 'SCRUM', 'KANBAN', 'WATERFALL', 'DEVOPS', 'ITIL', 'COBIT', 'PMI', 'REQUERIMIENTOS', 'CASOSUSO', 'DIAGRAMA', 'UML', 'SPRINT', 'BACKLOG', 'STORY', 'EPIC', 'TASK', 'BUG', 'TESTING', 'DEPLOYMENT']
    }
};

// Configuración de dificultad
const difficultyConfig = {
    easy: { maxAttempts: 8, pointsMultiplier: 1, minLength: 4, maxLength: 6 },
    medium: { maxAttempts: 6, pointsMultiplier: 1.5, minLength: 6, maxLength: 10 },
    hard: { maxAttempts: 4, pointsMultiplier: 2.5, minLength: 10, maxLength: 15 }
};

// Estado del juego
let currentWord = '';
let currentCategory = '';
let guessedLetters = [];
let failedAttempts = 0;
let maxAttempts = 6;
let gameOver = false;
let difficulty = 'medium';
let selectedCategory = 'all';
let totalPoints = 0;
let gamesWon = 0;
let currentStreak = 0;
let roundPoints = 0;
let hintUsed = false;

// Recompensas disponibles
const rewards = {
    perfect: { name: 'Perfecto', points: 50, description: 'Ganaste sin errores' },
    streak3: { name: 'Racha de 3', points: 30, description: '3 victorias consecutivas' },
    streak5: { name: 'Racha de 5', points: 75, description: '5 victorias consecutivas' },
    streak10: { name: 'Racha de 10', points: 200, description: '10 victorias consecutivas' },
    hardMode: { name: 'Modo Difícil', points: 100, description: 'Ganaste en modo difícil' },
    categoryMaster: { name: 'Maestro de Categoría', points: 60, description: '5 victorias en una categoría' }
};

// Inicializar el juego
function initGame() {
    // Obtener configuración
    difficulty = document.getElementById('difficulty-select').value;
    selectedCategory = document.getElementById('category-select').value;
    
    const config = difficultyConfig[difficulty];
    maxAttempts = config.maxAttempts;
    
    // Seleccionar palabra según categoría y dificultad
    let availableWords = [];
    
    if (selectedCategory === 'all') {
        // Mezclar todas las palabras de todas las categorías
        Object.values(wordCategories).forEach(cat => {
            availableWords = availableWords.concat(cat.words);
        });
    } else {
        availableWords = wordCategories[selectedCategory].words;
        currentCategory = wordCategories[selectedCategory].name;
    }
    
    // Filtrar por longitud según dificultad
    availableWords = availableWords.filter(word => 
        word.length >= config.minLength && word.length <= config.maxLength
    );
    
    if (availableWords.length === 0) {
        // Si no hay palabras que cumplan el filtro, usar todas
        if (selectedCategory === 'all') {
            Object.values(wordCategories).forEach(cat => {
                availableWords = availableWords.concat(cat.words);
            });
        } else {
            availableWords = wordCategories[selectedCategory].words;
        }
    }
    
    currentWord = availableWords[Math.floor(Math.random() * availableWords.length)];
    
    // Si no se seleccionó categoría específica, detectarla
    if (selectedCategory === 'all') {
        for (const [key, cat] of Object.entries(wordCategories)) {
            if (cat.words.includes(currentWord)) {
                currentCategory = cat.name;
                break;
            }
        }
    }
    
    // Resetear estado
    guessedLetters = [];
    failedAttempts = 0;
    gameOver = false;
    roundPoints = 0;
    hintUsed = false;
    
    // Actualizar UI
    updateWordDisplay();
    updateAttempts();
    createKeyboard();
    clearMessage();
    updateStatus();
    updateCategoryDisplay();
    updateRoundPoints();
    updateHintButton();
    clearRewards();
    resetHangman();
}

// Crear teclado
function createKeyboard() {
    const keyboard = document.getElementById('keyboard');
    keyboard.innerHTML = '';
    
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    
    letters.forEach(letter => {
        const key = document.createElement('button');
        key.className = 'key';
        key.textContent = letter;
        key.addEventListener('click', () => handleGuess(letter));
        keyboard.appendChild(key);
    });
}

// Manejar adivinanza de letra
function handleGuess(letter) {
    if (gameOver) return;
    
    if (guessedLetters.includes(letter)) return;
    
    const keyElement = Array.from(document.querySelectorAll('.key'))
        .find(k => k.textContent === letter && !k.disabled);
    
    if (!keyElement) return;
    
    keyElement.disabled = true;
    guessedLetters.push(letter);
    
    if (currentWord.includes(letter)) {
        keyElement.classList.add('correct');
        const letterCount = (currentWord.match(new RegExp(letter, 'g')) || []).length;
        roundPoints += 10 * letterCount * difficultyConfig[difficulty].pointsMultiplier;
        updateRoundPoints();
        updateWordDisplay();
        checkWin();
    } else {
        keyElement.classList.add('incorrect');
        failedAttempts++;
        updateAttempts();
        drawHangman();
        checkLose();
    }
    
    updateStatus();
}

// Mostrar pista
function useHint() {
    if (gameOver || hintUsed || roundPoints < 10) return;
    
    const unguessedLetters = currentWord
        .split('')
        .filter(letter => !guessedLetters.includes(letter));
    
    if (unguessedLetters.length === 0) return;
    
    const randomLetter = unguessedLetters[Math.floor(Math.random() * unguessedLetters.length)];
    roundPoints = Math.max(0, roundPoints - 10);
    hintUsed = true;
    updateRoundPoints();
    updateHintButton();
    handleGuess(randomLetter);
}

// Actualizar display de la palabra
function updateWordDisplay() {
    const wordDisplay = document.getElementById('word-display');
    const display = currentWord
        .split('')
        .map(letter => guessedLetters.includes(letter) ? letter : '_')
        .join(' ');
    
    wordDisplay.textContent = display;
}

// Actualizar contador de intentos
function updateAttempts() {
    document.getElementById('failed-attempts').textContent = failedAttempts;
    document.getElementById('max-attempts').textContent = maxAttempts;
}

// Actualizar categoría
function updateCategoryDisplay() {
    document.getElementById('current-category').textContent = currentCategory;
}

// Actualizar puntos de la ronda
function updateRoundPoints() {
    document.getElementById('round-points').textContent = Math.round(roundPoints);
    updateHintButton();
}

// Actualizar estado del botón de pista
function updateHintButton() {
    const hintBtn = document.getElementById('hint-btn');
    if (gameOver || hintUsed || roundPoints < 10) {
        hintBtn.disabled = true;
    } else {
        hintBtn.disabled = false;
    }
}

// Actualizar estado del juego
function updateStatus() {
    const status = document.getElementById('status');
    if (gameOver) {
        status.textContent = '';
    } else {
        const remaining = maxAttempts - failedAttempts;
        status.textContent = `Intentos restantes: ${remaining}`;
    }
}

// Verificar si ganó
function checkWin() {
    const wordComplete = currentWord
        .split('')
        .every(letter => guessedLetters.includes(letter));
    
    if (wordComplete) {
        gameOver = true;
        
        // Calcular puntos finales
        const basePoints = roundPoints;
        const timeBonus = Math.max(0, 100 - (failedAttempts * 10));
        const difficultyBonus = difficultyConfig[difficulty].pointsMultiplier * 50;
        const perfectBonus = failedAttempts === 0 ? 50 : 0;
        
        roundPoints = basePoints + timeBonus + difficultyBonus + perfectBonus;
        totalPoints += Math.round(roundPoints);
        gamesWon++;
        currentStreak++;
        
        // Verificar recompensas
        const earnedRewards = checkRewards(perfectBonus > 0);
        showRewards(earnedRewards);
        
        updateStats();
        showMessage(`¡Felicidades! ¡Ganaste! 🎉 +${Math.round(roundPoints)} puntos`, 'win');
        disableAllKeys();
        document.getElementById('hint-btn').disabled = true;
        celebrateWin();
    }
}

// Animación de celebración al ganar
function celebrateWin() {
    const wordDisplay = document.getElementById('word-display');
    wordDisplay.style.animation = 'celebrate 0.6s ease-in-out';
    
    setTimeout(() => {
        wordDisplay.style.animation = '';
    }, 600);
    
    // Confetti effect simple
    createConfetti();
}

// Efecto de confetti simple
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#27ae60', '#f39c12', '#e74c3c'];
    const container = document.querySelector('.container');
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `confettiFall ${1 + Math.random() * 2}s linear forwards`;
        
        container.style.position = 'relative';
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Verificar si perdió
function checkLose() {
    if (failedAttempts >= maxAttempts) {
        gameOver = true;
        currentStreak = 0;
        updateStats();
        showMessage(`¡Perdiste! La palabra era: ${currentWord}`, 'lose');
        disableAllKeys();
        revealWord();
        document.getElementById('hint-btn').disabled = true;
        showHangmanFace();
    }
}

// Dibujar el ahorcado progresivamente
function drawHangman() {
    // Orden de las partes del ahorcado
    const parts = ['base', 'post', 'beam', 'rope', 'head', 'body', 'left-arm', 'right-arm', 'left-leg', 'right-leg'];
    
    // Calcular cuántas partes mostrar según los intentos fallidos
    // Distribuir las 10 partes entre los maxAttempts
    const totalParts = parts.length;
    const partsPerAttempt = totalParts / maxAttempts;
    const partsToShow = Math.min(Math.ceil(failedAttempts * partsPerAttempt), totalParts);
    
    // Mostrar las partes correspondientes
    for (let i = 0; i < partsToShow && i < parts.length; i++) {
        const part = document.getElementById(parts[i]);
        if (part) {
            part.style.opacity = '1';
            part.style.transition = 'opacity 0.5s ease-in';
        }
    }
}

// Resetear el dibujo del ahorcado
function resetHangman() {
    const parts = ['base', 'post', 'beam', 'rope', 'head', 'body', 'left-arm', 'right-arm', 'left-leg', 'right-leg', 'face'];
    parts.forEach(partId => {
        const part = document.getElementById(partId);
        if (part) {
            part.style.opacity = '0';
        }
    });
}

// Mostrar cara triste cuando pierde
function showHangmanFace() {
    const face = document.getElementById('face');
    if (face) {
        face.style.opacity = '1';
        face.style.transition = 'opacity 0.5s ease-in';
    }
}

// Verificar recompensas
function checkRewards(isPerfect) {
    const earned = [];
    
    if (isPerfect) {
        totalPoints += rewards.perfect.points;
        earned.push(rewards.perfect);
    }
    
    if (currentStreak === 3) {
        totalPoints += rewards.streak3.points;
        earned.push(rewards.streak3);
    } else if (currentStreak === 5) {
        totalPoints += rewards.streak5.points;
        earned.push(rewards.streak5);
    } else if (currentStreak === 10) {
        totalPoints += rewards.streak10.points;
        earned.push(rewards.streak10);
    }
    
    if (difficulty === 'hard') {
        totalPoints += rewards.hardMode.points;
        earned.push(rewards.hardMode);
    }
    
    return earned;
}

// Mostrar recompensas
function showRewards(rewardsList) {
    if (rewardsList.length === 0) return;
    
    const rewardsPanel = document.getElementById('rewards-panel');
    rewardsPanel.innerHTML = '<div class="rewards-title">🏆 Recompensas Ganadas:</div>';
    
    rewardsList.forEach(reward => {
        const rewardDiv = document.createElement('div');
        rewardDiv.className = 'reward-item';
        rewardDiv.innerHTML = `
            <span class="reward-name">${reward.name}</span>
            <span class="reward-points">+${reward.points} pts</span>
            <div class="reward-desc">${reward.description}</div>
        `;
        rewardsPanel.appendChild(rewardDiv);
    });
    
    rewardsPanel.style.display = 'block';
    setTimeout(() => {
        rewardsPanel.style.opacity = '1';
    }, 100);
}

// Limpiar recompensas
function clearRewards() {
    const rewardsPanel = document.getElementById('rewards-panel');
    rewardsPanel.innerHTML = '';
    rewardsPanel.style.display = 'none';
    rewardsPanel.style.opacity = '0';
}

// Revelar la palabra completa
function revealWord() {
    const wordDisplay = document.getElementById('word-display');
    wordDisplay.textContent = currentWord.split('').join(' ');
}

// Deshabilitar todas las teclas
function disableAllKeys() {
    document.querySelectorAll('.key').forEach(key => {
        key.disabled = true;
    });
}

// Mostrar mensaje
function showMessage(text, type = '') {
    const message = document.getElementById('message');
    message.textContent = text;
    message.className = `message ${type}`;
}

// Limpiar mensaje
function clearMessage() {
    const message = document.getElementById('message');
    message.textContent = '';
    message.className = 'message';
}

// Actualizar estadísticas
function updateStats() {
    document.getElementById('total-points').textContent = totalPoints;
    document.getElementById('games-won').textContent = gamesWon;
    document.getElementById('streak').textContent = currentStreak;
    
    // Guardar en localStorage
    localStorage.setItem('hangmanStats', JSON.stringify({
        totalPoints,
        gamesWon,
        currentStreak
    }));
}

// Cargar estadísticas
function loadStats() {
    const saved = localStorage.getItem('hangmanStats');
    if (saved) {
        const stats = JSON.parse(saved);
        totalPoints = stats.totalPoints || 0;
        gamesWon = stats.gamesWon || 0;
        currentStreak = stats.currentStreak || 0;
        updateStats();
    }
}

// Toggle modo oscuro
function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');
    
    if (body.classList.contains('light-mode')) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        themeBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

// Cargar tema guardado
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        themeBtn.textContent = '☀️';
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeBtn.textContent = '🌙';
    }
}

// Resetear estadísticas
function resetStats() {
    if (confirm('¿Estás seguro de que quieres resetear todas las estadísticas?')) {
        totalPoints = 0;
        gamesWon = 0;
        currentStreak = 0;
        localStorage.removeItem('hangmanStats');
        updateStats();
        showMessage('Estadísticas reseteadas', 'win');
        setTimeout(() => clearMessage(), 2000);
    }
}

// Event listeners
document.getElementById('new-game-btn').addEventListener('click', initGame);
document.getElementById('hint-btn').addEventListener('click', useHint);
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
document.getElementById('reset-stats-btn').addEventListener('click', resetStats);

// Inicializar
loadStats();
loadTheme();
initGame();
