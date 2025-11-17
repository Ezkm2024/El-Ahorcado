// Categorías de palabras para Analista de Sistemas con pistas
const wordCategories = {
    'bases-datos': {
        name: 'Bases de Datos',
        words: [
            {word: 'ORACLE', hint: 'Sistema de gestión de bases de datos relacionales muy popular en empresas'},
            {word: 'MYSQL', hint: 'Base de datos open source ampliamente usada en aplicaciones web'},
            {word: 'POSTGRESQL', hint: 'Base de datos relacional de código abierto muy robusta'},
            {word: 'MONGODB', hint: 'Base de datos NoSQL orientada a documentos'},
            {word: 'SQLSERVER', hint: 'Sistema de gestión de bases de datos de Microsoft'},
            {word: 'REDIS', hint: 'Base de datos en memoria usada como caché'},
            {word: 'CASSANDRA', hint: 'Base de datos NoSQL distribuida de Apache'},
            {word: 'ELASTICSEARCH', hint: 'Motor de búsqueda y análisis distribuido'},
            {word: 'NORMALIZACION', hint: 'Proceso de organizar datos para reducir redundancia'},
            {word: 'INDICE', hint: 'Estructura que mejora la velocidad de búsqueda en tablas'},
            {word: 'TRANSACCION', hint: 'Operación atómica que se ejecuta completamente o no se ejecuta'},
            {word: 'BACKUP', hint: 'Copia de seguridad de los datos'},
            {word: 'QUERY', hint: 'Consulta para obtener datos de una base de datos'},
            {word: 'SCHEMA', hint: 'Estructura lógica que define la organización de los datos'},
            {word: 'TRIGGER', hint: 'Procedimiento que se ejecuta automáticamente ante un evento'},
            {word: 'STOREDPROCEDURE', hint: 'Conjunto de instrucciones SQL almacenadas en la base de datos'},
            {word: 'VIEW', hint: 'Vista virtual basada en el resultado de una consulta'},
            {word: 'FOREIGNKEY', hint: 'Clave foránea que establece relación entre tablas'},
            {word: 'PRIMARYKEY', hint: 'Clave primaria que identifica únicamente cada registro'},
            {word: 'JOIN', hint: 'Operación que combina filas de dos o más tablas'}
        ]
    },
    'redes': {
        name: 'Redes',
        words: [
            {word: 'TCPIP', hint: 'Protocolo de comunicación estándar de Internet'},
            {word: 'ROUTER', hint: 'Dispositivo que enruta paquetes entre redes'},
            {word: 'SWITCH', hint: 'Dispositivo que conecta dispositivos en una red local'},
            {word: 'FIREWALL', hint: 'Sistema de seguridad que controla el tráfico de red'},
            {word: 'DNS', hint: 'Sistema que traduce nombres de dominio a direcciones IP'},
            {word: 'DHCP', hint: 'Protocolo que asigna direcciones IP automáticamente'},
            {word: 'VPN', hint: 'Red privada virtual para conexiones seguras'},
            {word: 'LAN', hint: 'Red de área local que conecta dispositivos cercanos'},
            {word: 'WAN', hint: 'Red de área amplia que conecta múltiples ubicaciones'},
            {word: 'PROTOCOLO', hint: 'Conjunto de reglas para comunicación en red'},
            {word: 'SUBNET', hint: 'División lógica de una red IP'},
            {word: 'GATEWAY', hint: 'Punto de entrada que conecta diferentes redes'},
            {word: 'ETHERNET', hint: 'Tecnología estándar para redes cableadas'},
            {word: 'WIFI', hint: 'Tecnología inalámbrica para conexión a Internet'},
            {word: 'BLUETOOTH', hint: 'Tecnología inalámbrica de corto alcance'},
            {word: 'NAT', hint: 'Traducción de direcciones de red'},
            {word: 'OSPF', hint: 'Protocolo de enrutamiento de estado de enlace'},
            {word: 'BGP', hint: 'Protocolo de enrutamiento entre sistemas autónomos'},
            {word: 'STP', hint: 'Protocolo que previene bucles en redes conmutadas'},
            {word: 'VLAN', hint: 'Red local virtual que segmenta una red física'}
        ]
    },
    'seguridad': {
        name: 'Seguridad',
        words: [
            {word: 'AUTENTICACION', hint: 'Proceso de verificar la identidad de un usuario'},
            {word: 'AUTORIZACION', hint: 'Proceso de determinar qué recursos puede acceder un usuario'},
            {word: 'ENCRIPTACION', hint: 'Proceso de convertir información en código secreto'},
            {word: 'HASH', hint: 'Función que convierte datos en una cadena de longitud fija'},
            {word: 'SSL', hint: 'Protocolo de seguridad para conexiones encriptadas'},
            {word: 'TLS', hint: 'Protocolo de seguridad sucesor de SSL'},
            {word: 'PKI', hint: 'Infraestructura de clave pública para gestión de certificados'},
            {word: 'IDS', hint: 'Sistema de detección de intrusiones'},
            {word: 'IPS', hint: 'Sistema de prevención de intrusiones'},
            {word: 'PENETRATION', hint: 'Prueba de seguridad que simula ataques'},
            {word: 'VULNERABILIDAD', hint: 'Debilidad en un sistema que puede ser explotada'},
            {word: 'PATCH', hint: 'Actualización de software para corregir problemas'},
            {word: 'MALWARE', hint: 'Software malicioso diseñado para dañar sistemas'},
            {word: 'PHISHING', hint: 'Ataque que intenta obtener información confidencial'},
            {word: 'RANSOMWARE', hint: 'Malware que encripta archivos y exige rescate'},
            {word: 'FIREWALL', hint: 'Sistema que bloquea o permite tráfico de red'},
            {word: 'ANTIVIRUS', hint: 'Software que detecta y elimina malware'},
            {word: 'ENCRYPTION', hint: 'Proceso de codificar información para protegerla'},
            {word: 'DECRYPTION', hint: 'Proceso de decodificar información encriptada'},
            {word: 'TOKEN', hint: 'Credencial de seguridad temporal para autenticación'}
        ]
    },
    'desarrollo': {
        name: 'Desarrollo',
        words: [
            {word: 'JAVASCRIPT', hint: 'Lenguaje de programación para desarrollo web'},
            {word: 'PYTHON', hint: 'Lenguaje de programación versátil y fácil de aprender'},
            {word: 'JAVA', hint: 'Lenguaje de programación orientado a objetos multiplataforma'},
            {word: 'API', hint: 'Interfaz que permite comunicación entre aplicaciones'},
            {word: 'REST', hint: 'Estilo arquitectónico para servicios web'},
            {word: 'SOAP', hint: 'Protocolo para intercambio de mensajes estructurados'},
            {word: 'MICROSERVICIOS', hint: 'Arquitectura que divide aplicaciones en servicios pequeños'},
            {word: 'DEVOPS', hint: 'Cultura que combina desarrollo y operaciones'},
            {word: 'CI', hint: 'Integración continua para automatizar pruebas'},
            {word: 'CD', hint: 'Despliegue continuo para automatizar releases'},
            {word: 'GIT', hint: 'Sistema de control de versiones distribuido'},
            {word: 'DOCKER', hint: 'Plataforma para contenedores de aplicaciones'},
            {word: 'KUBERNETES', hint: 'Orquestador de contenedores de código abierto'},
            {word: 'JENKINS', hint: 'Herramienta de automatización de CI/CD'},
            {word: 'REACT', hint: 'Biblioteca de JavaScript para interfaces de usuario'},
            {word: 'NODEJS', hint: 'Entorno de ejecución de JavaScript en el servidor'},
            {word: 'ANGULAR', hint: 'Framework de JavaScript para aplicaciones web'},
            {word: 'VUE', hint: 'Framework progresivo de JavaScript'},
            {word: 'TYPESCRIPT', hint: 'Superset de JavaScript con tipado estático'},
            {word: 'JSON', hint: 'Formato de intercambio de datos ligero'}
        ]
    },
    'infraestructura': {
        name: 'Infraestructura',
        words: [
            {word: 'SERVIDOR', hint: 'Computadora que proporciona servicios a otros dispositivos'},
            {word: 'CLOUD', hint: 'Computación en la nube para recursos bajo demanda'},
            {word: 'AWS', hint: 'Plataforma de servicios en la nube de Amazon'},
            {word: 'AZURE', hint: 'Plataforma de servicios en la nube de Microsoft'},
            {word: 'VIRTUALIZACION', hint: 'Tecnología que crea versiones virtuales de recursos'},
            {word: 'CONTAINER', hint: 'Entorno aislado para ejecutar aplicaciones'},
            {word: 'KUBERNETES', hint: 'Sistema de orquestación de contenedores'},
            {word: 'LOADBALANCER', hint: 'Dispositivo que distribuye carga entre servidores'},
            {word: 'MONITOREO', hint: 'Proceso de supervisar el rendimiento de sistemas'},
            {word: 'LOGS', hint: 'Registros de eventos y actividades del sistema'},
            {word: 'BACKUP', hint: 'Copia de seguridad de datos y sistemas'},
            {word: 'DISASTER', hint: 'Plan de recuperación ante desastres'},
            {word: 'VMWARE', hint: 'Plataforma de virtualización empresarial'},
            {word: 'HYPERV', hint: 'Hipervisor de Microsoft para virtualización'},
            {word: 'STORAGE', hint: 'Almacenamiento de datos en sistemas'},
            {word: 'NETWORK', hint: 'Red de comunicación entre dispositivos'},
            {word: 'DATACENTER', hint: 'Instalación que alberga sistemas informáticos'},
            {word: 'HOSTING', hint: 'Servicio de alojamiento de sitios web'},
            {word: 'DOMAIN', hint: 'Nombre único que identifica un sitio web'},
            {word: 'CDN', hint: 'Red de distribución de contenido para mejorar velocidad'}
        ]
    },
    'metodologias': {
        name: 'Metodologías',
        words: [
            {word: 'AGILE', hint: 'Metodología de desarrollo iterativo y ágil'},
            {word: 'SCRUM', hint: 'Framework ágil para gestión de proyectos'},
            {word: 'KANBAN', hint: 'Método visual para gestión de trabajo'},
            {word: 'WATERFALL', hint: 'Metodología de desarrollo secuencial tradicional'},
            {word: 'DEVOPS', hint: 'Cultura que integra desarrollo y operaciones'},
            {word: 'ITIL', hint: 'Framework de mejores prácticas para gestión de TI'},
            {word: 'COBIT', hint: 'Framework para gobernanza y gestión de TI'},
            {word: 'PMI', hint: 'Instituto de gestión de proyectos'},
            {word: 'REQUERIMIENTOS', hint: 'Necesidades y expectativas de un proyecto'},
            {word: 'CASOSUSO', hint: 'Descripción de interacciones entre usuario y sistema'},
            {word: 'DIAGRAMA', hint: 'Representación visual de procesos o sistemas'},
            {word: 'UML', hint: 'Lenguaje de modelado unificado para diseño'},
            {word: 'SPRINT', hint: 'Iteración de tiempo fijo en metodologías ágiles'},
            {word: 'BACKLOG', hint: 'Lista priorizada de trabajo pendiente'},
            {word: 'STORY', hint: 'Descripción de funcionalidad desde perspectiva del usuario'},
            {word: 'EPIC', hint: 'Historia de usuario grande que se divide en historias'},
            {word: 'TASK', hint: 'Tarea específica dentro de un proyecto'},
            {word: 'BUG', hint: 'Error o defecto en el software'},
            {word: 'TESTING', hint: 'Proceso de verificar que el software funciona correctamente'},
            {word: 'DEPLOYMENT', hint: 'Proceso de poner software en producción'}
        ]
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
let currentWordData = null;
let currentHint = '';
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
    availableWords = availableWords.filter(wordData => 
        wordData.word.length >= config.minLength && wordData.word.length <= config.maxLength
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
    
    // Seleccionar palabra aleatoria
    currentWordData = availableWords[Math.floor(Math.random() * availableWords.length)];
    currentWord = currentWordData.word;
    currentHint = currentWordData.hint;
    
    // Si no se seleccionó categoría específica, detectarla
    if (selectedCategory === 'all') {
        for (const [key, cat] of Object.entries(wordCategories)) {
            if (cat.words.some(w => w.word === currentWord)) {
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
    
    // Ocultar pista
    const hintDisplay = document.getElementById('hint-display');
    hintDisplay.style.display = 'none';
    hintDisplay.style.animation = '';
    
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
    
    roundPoints = Math.max(0, roundPoints - 10);
    hintUsed = true;
    updateRoundPoints();
    updateHintButton();
    
    // Mostrar la pista
    const hintDisplay = document.getElementById('hint-display');
    const hintText = document.getElementById('hint-text');
    hintText.textContent = currentHint;
    hintDisplay.style.display = 'block';
    hintDisplay.style.animation = 'fadeIn 0.5s ease-in';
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
