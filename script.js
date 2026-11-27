/* ═══════════════════════════════════════════════════════════════
   SORPRESA ROMÁNTICA — LÓGICA INTERACTIVA
   Autor: Tu proyecto especial ❤️
   Descripción: Controla las 4 pantallas, animaciones y transiciones
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   CONFIGURACIÓN GLOBAL
───────────────────────────────────────────────────────────── */
const CONFIG = {
    PASSWORD: '1207',           // ← Contraseña correcta
    CRYING_DURATION: 4000,      // ms en pantalla de llanto antes de regresar
    TYPEWRITER_SPEED: 45,       // ms entre cada carácter escrito (más lento para texto largo)
    HEARTS_COUNT: 18,           // Cantidad de corazones flotantes de fondo
    STARS_COUNT: 25,            // Cantidad de estrellas en pantalla final
    TEARS_COUNT: 6,             // Cantidad de lágrimas animadas
};

/* ─────────────────────────────────────────────────────────────
   REFERENCIAS A ELEMENTOS DEL DOM
───────────────────────────────────────────────────────────── */
const screens = {
    password:   document.getElementById('screen-password'),
    question:   document.getElementById('screen-question'),
    crying:     document.getElementById('screen-crying'),
    loveLetter: document.getElementById('screen-love-letter'),
};

const elements = {
    // Pantalla 1
    passwordForm:  document.getElementById('password-form'),
    passwordInput: document.getElementById('password-input'),
    errorMessage:  document.getElementById('error-message'),

    // Pantalla 2
    btnYes: document.getElementById('btn-yes'),
    btnNo:  document.getElementById('btn-no'),

    // Pantalla 3
    tearsContainer: document.getElementById('tears-container'),
    progressFill:   document.getElementById('progress-fill'),

    // Pantalla 4
    envelope:      document.getElementById('envelope'),
    letterPaper:   document.getElementById('letter-paper'),
    typewriter:    document.getElementById('typewriter-text'),
    finalMessage:  document.getElementById('final-message'),
    starsContainer: document.getElementById('stars-container'),

    // Fondo global
    heartsContainer: document.getElementById('hearts-container'),
};

/* ═══════════════════════════════════════════════════════════════
   MENSAJE DE LA CARTA DE AMOR
   Poema romántico completo
   ═══════════════════════════════════════════════════════════════ */
const LOVE_MESSAGE = `A veces me detengo a pensar
en todas las casualidades que tuvieron que ocurrir
para que nuestros caminos se encontraran,
en todas las vueltas que dio la vida
para ponerme frente a ti.

Y entonces comprendo
que hay suertes que no se ganan,
simplemente se tienen,
y la mía ha sido encontrarte.

Qué afortunado soy de tenerte,
de coincidir contigo en este mundo tan grande,
de conocer esa sonrisa que ilumina mis días
y esa manera tuya de hacer especial
hasta el momento más sencillo.

No sé si la vida me debía algo bonito,
si el destino decidió regalarme una alegría
o si simplemente tuve la fortuna
de estar en el lugar indicado,
pero entre tantas personas,
me tocó conocerte a ti.

Y créeme, no lo doy por sentado.
Sé que no todos tienen la suerte
de encontrar a alguien que les haga sentir
que la vida es un poquito más hermosa,
que los días pesan menos
y que el futuro merece ser esperado.

Por eso, si alguna vez me preguntan
qué es lo mejor que me ha pasado,
no necesitaré pensarlo demasiado.
Diré tu nombre,
porque hay personas que llegan a nuestra vida
y nos hacen comprender
que la felicidad también puede tener rostro,
voz y una forma particular de abrazar.

Y si pudiera pedirle algo al tiempo,
no sería que me diera más de lo que tengo,
sino que me permitiera seguir coincidiendo contigo,
seguir descubriéndote,
seguir queriéndote
y seguir sintiéndome, cada día,
el hombre más afortunado
por tenerte en su vida. 💘`;

/* ─────────────────────────────────────────────────────────────
   SISTEMA DE NAVEGACIÓN ENTRE PANTALLAS
───────────────────────────────────────────────────────────── */

/**
 * Muestra una pantalla con transición suave.
 * @param {string} screenName - Nombre de la pantalla a mostrar.
 */
function showScreen(screenName) {
    // Ocultar todas las pantallas con animación de salida
    Object.values(screens).forEach(screen => {
        if (screen.classList.contains('active')) {
            screen.classList.add('exiting');
            setTimeout(() => {
                screen.classList.remove('active', 'exiting');
            }, 600);
        }
    });

    // Mostrar la pantalla solicitada después de la transición
    setTimeout(() => {
        screens[screenName].classList.add('active');
    }, 350);
}

/* ─────────────────────────────────────────────────────────────
   PANTALLA 1: LÓGICA DE CONTRASEÑA
───────────────────────────────────────────────────────────── */

/**
 * Maneja el envío del formulario de contraseña.
 */
function handlePasswordSubmit(event) {
    event.preventDefault();

    const enteredPassword = elements.passwordInput.value.trim();

    if (enteredPassword === CONFIG.PASSWORD) {
        // Contraseña correcta → ir a la pregunta
        elements.errorMessage.classList.remove('show');
        elements.passwordInput.value = '';
        showScreen('question');
    } else {
        // Contraseña incorrecta → mostrar mensaje bonito
        elements.errorMessage.classList.add('show');
        elements.passwordInput.value = '';
        elements.passwordInput.focus();

        // Ocultar el mensaje después de 4 segundos
        setTimeout(() => {
            elements.errorMessage.classList.remove('show');
        }, 4000);
    }
}

/* ─────────────────────────────────────────────────────────────
   PANTALLA 2: LÓGICA DE LA PREGUNTA
───────────────────────────────────────────────────────────── */

/**
 * El botón NO se "huye" del cursor antes de poder hacer clic.
 * Efecto divertido: el botón se desplaza a posiciones aleatorias.
 */
function makeNoButtonRunAway() {
    const btn = elements.btnNo;
    const card = btn.closest('.card');

    btn.addEventListener('mouseenter', () => {
        const cardRect = card.getBoundingClientRect();
        const btnRect  = btn.getBoundingClientRect();

        // Calcular límites dentro de la tarjeta
        const maxX = cardRect.width  - btnRect.width  - 20;
        const maxY = cardRect.height - btnRect.height - 20;

        // Posición aleatoria dentro de la tarjeta
        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;

        btn.style.position = 'absolute';
        btn.style.left = newX + 'px';
        btn.style.top  = newY + 'px';
    });

    // En dispositivos táctiles (sin hover), el botón simplemente funciona
    btn.addEventListener('touchstart', () => {
        btn.style.position = '';
        btn.style.left = '';
        btn.style.top  = '';
    }, { passive: true });
}

/**
 * Maneja el clic en el botón SÍ.
 */
function handleYesClick() {
    showScreen('loveLetter');

    // Iniciar la animación de la carta después de la transición
    setTimeout(() => {
        startLoveLetterAnimation();
    }, 900);
}

/**
 * Maneja el clic en el botón NO.
 */
function handleNoClick() {
    showScreen('crying');
    startCryingAnimation();
}

/* ─────────────────────────────────────────────────────────────
   PANTALLA 3: ANIMACIÓN DE LLANTO Y REGRESO
───────────────────────────────────────────────────────────── */

let cryingTimer = null;   // Intervalo del progreso
let cryingTimeout = null; // Timeout del regreso

/**
 * Inicia la animación de llanto con lágrimas y barra de progreso.
 */
function startCryingAnimation() {
    // Generar lágrimas animadas
    generateTears();

    // Animar barra de progreso
    const duration = CONFIG.CRYING_DURATION;
    const interval = 50; // Actualizar cada 50ms
    let elapsed = 0;

    cryingTimer = setInterval(() => {
        elapsed += interval;
        const percentage = Math.min((elapsed / duration) * 100, 100);
        elements.progressFill.style.width = percentage + '%';
    }, interval);

    // Regresar a la pregunta después del tiempo configurado
    cryingTimeout = setTimeout(() => {
        clearInterval(cryingTimer);
        elements.progressFill.style.width = '0%';
        showScreen('question');
    }, duration);
}

/**
 * Genera las lágrimas animadas alrededor de la cara.
 */
function generateTears() {
    elements.tearsContainer.innerHTML = '';

    const tearsEmojis = ['💧', '💦', '😢'];

    for (let i = 0; i < CONFIG.TEARS_COUNT; i++) {
        const tear = document.createElement('span');
        tear.className = 'tear';
        tear.textContent = tearsEmojis[Math.floor(Math.random() * tearsEmojis.length)];

        // Posición aleatoria alrededor de la cara
        const angle = (i / CONFIG.TEARS_COUNT) * 2 * Math.PI;
        const radius = 70 + Math.random() * 20;
        const x = 50 + Math.cos(angle) * radius;
        const y = 50 + Math.sin(angle) * radius;

        tear.style.left = x + '%';
        tear.style.top  = y + '%';
        tear.style.animationDelay = (Math.random() * 0.8) + 's';

        elements.tearsContainer.appendChild(tear);
    }
}

/* ─────────────────────────────────────────────────────────────
   PANTALLA 4: CARTA DE AMOR ANIMADA
───────────────────────────────────────────────────────────── */

let typewriterInterval = null;

/**
 * Inicia toda la secuencia de la carta de amor:
 * 1. Generar estrellas
 * 2. Abrir el sobre
 * 3. Escribir el mensaje
 * 4. Mostrar mensaje final
 */
function startLoveLetterAnimation() {
    // Generar estrellas de fondo
    generateStars();

    // Abrir el sobre después de un momento
    setTimeout(() => {
        elements.envelope.classList.add('open');
    }, 600);

    // Iniciar el efecto de escritura después de que la carta sale
    setTimeout(() => {
        startTypewriter(LOVE_MESSAGE);
    }, 2200);

    // Calcular tiempo total: escritura + margen final
    const totalTime = 2200 + (LOVE_MESSAGE.length * CONFIG.TYPEWRITER_SPEED) + 2000;
    setTimeout(() => {
        showFinalMessage();
    }, totalTime);
}

/**
 * Efecto de máquina de escribir: muestra el texto carácter por carácter.
 * @param {string} text - El texto a escribir.
 */
function startTypewriter(text) {
    elements.typewriter.textContent = '';
    elements.typewriter.classList.remove('done');
    let index = 0;

    typewriterInterval = setInterval(() => {
        if (index < text.length) {
            elements.typewriter.textContent += text[index];
            index++;
        } else {
            clearInterval(typewriterInterval);
            elements.typewriter.classList.add('done');
            // Revelar la firma
            elements.letterPaper.classList.add('reveal-signature');
        }
    }, CONFIG.TYPEWRITER_SPEED);
}

/**
 * Muestra el mensaje final con corazones animados.
 */
function showFinalMessage() {
    elements.finalMessage.classList.remove('hidden');
    // Forzar reflow para que la transición funcione
    void elements.finalMessage.offsetWidth;
    elements.finalMessage.classList.add('show');
}

/**
 * Genera las estrellas titilantes de fondo.
 */
function generateStars() {
    elements.starsContainer.innerHTML = '';

    const starEmojis = ['✦', '✧', '⭐', '✨', '💫'];

    for (let i = 0; i < CONFIG.STARS_COUNT; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];

        star.style.left = Math.random() * 100 + '%';
        star.style.top  = Math.random() * 100 + '%';
        star.style.animationDuration = (2 + Math.random() * 3) + 's';
        star.style.animationDelay = (Math.random() * 4) + 's';
        star.style.fontSize = (0.6 + Math.random() * 0.8) + 'rem';

        elements.starsContainer.appendChild(star);
    }
}

/* ─────────────────────────────────────────────────────────────
   CORAZONES FLOTANTES DE FONDO (GLOBAL) — TODOS 💘
───────────────────────────────────────────────────────────── */

/**
 * Genera corazones flotantes que suben por toda la pantalla.
 * Se ejecuta al cargar la página y persiste entre pantallas.
 */
function generateFloatingHearts() {
    // Todos los corazones son 💘 como solicitaste
    const heartEmojis = ['💘'];

    for (let i = 0; i < CONFIG.HEARTS_COUNT; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[0]; // 💘

        // Posición horizontal aleatoria
        heart.style.left = Math.random() * 100 + '%';

        // Duración y retraso aleatorios para variedad
        const duration = 8 + Math.random() * 10;
        const delay = Math.random() * 10;
        heart.style.animationDuration = duration + 's';
        heart.style.animationDelay = delay + 's';

        // Tamaño aleatorio
        heart.style.fontSize = (0.8 + Math.random() * 1) + 'rem';

        elements.heartsContainer.appendChild(heart);
    }
}

/* ─────────────────────────────────────────────────────────────
   INICIALIZACIÓN
───────────────────────────────────────────────────────────── */

/**
 * Inicializa todos los event listeners y elementos de la página.
 */
function init() {
    // Generar corazones flotantes de fondo
    generateFloatingHearts();

    // Pantalla 1: Formulario de contraseña
    elements.passwordForm.addEventListener('submit', handlePasswordSubmit);

    // Pantalla 2: Botones SÍ y NO
    elements.btnYes.addEventListener('click', handleYesClick);
    elements.btnNo.addEventListener('click', handleNoClick);

    // Efecto del botón NO que se escapa
    makeNoButtonRunAway();

    // Focus automático en el campo de contraseña al cargar
    elements.passwordInput.focus();
}

// Ejecutar cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', init);