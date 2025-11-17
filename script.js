// Lista de palabras para el juego
const words = [
    'JAVASCRIPT', 'COMPUTADORA', 'PROGRAMACION', 'DESARROLLO',
    'AHORCADO', 'INTERFAZ', 'APLICACION', 'TECNOLOGIA',
    'CODIGO', 'FUNCION', 'VARIABLE', 'ALGORITMO',
    'HTML', 'CSS', 'GITHUB', 'REPOSITORIO'
];

let currentWord = '';
let guessedLetters = [];
let failedAttempts = 0;
const maxAttempts = 6;
let gameOver = false;

// Inicializar el juego
function initGame() {
    // Seleccionar palabra aleatoria
    currentWord = words[Math.floor(Math.random() * words.length)];
    guessedLetters = [];
    failedAttempts = 0;
    gameOver = false;
    
    // Actualizar UI
    updateWordDisplay();
    updateAttempts();
    createKeyboard();
    clearMessage();
    updateStatus();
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
    
    const key = document.querySelector(`.key:not(:disabled)`);
    if (!key) return;
    
    // Deshabilitar la tecla
    const keyElement = Array.from(document.querySelectorAll('.key'))
        .find(k => k.textContent === letter && !k.disabled);
    
    if (!keyElement || guessedLetters.includes(letter)) return;
    
    keyElement.disabled = true;
    guessedLetters.push(letter);
    
    if (currentWord.includes(letter)) {
        // Letra correcta
        keyElement.classList.add('correct');
        updateWordDisplay();
        checkWin();
    } else {
        // Letra incorrecta
        keyElement.classList.add('incorrect');
        failedAttempts++;
        updateAttempts();
        checkLose();
    }
    
    updateStatus();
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
        showMessage('¡Felicidades! ¡Ganaste! 🎉', 'win');
        disableAllKeys();
    }
}

// Verificar si perdió
function checkLose() {
    if (failedAttempts >= maxAttempts) {
        gameOver = true;
        showMessage(`¡Perdiste! La palabra era: ${currentWord}`, 'lose');
        disableAllKeys();
        revealWord();
    }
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

// Event listener para nuevo juego
document.getElementById('new-game-btn').addEventListener('click', initGame);

// Inicializar el juego al cargar la página
initGame();

