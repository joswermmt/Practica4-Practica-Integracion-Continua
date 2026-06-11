document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('interactive-card');
    const changeLangBtn = document.getElementById('btn-change-lang');
    const toggleThemeBtn = document.getElementById('btn-toggle-theme');
    const greetingText = document.getElementById('greeting-text');
    const greetingDesc = document.getElementById('greeting-desc');

    // Listado de saludos en diferentes idiomas para la interactividad
    const greetings = [
        {
            title: "¡Hola Mundo!",
            desc: "Bienvenido a esta página web interactiva y moderna. Diseñada con una estética premium, efectos de desenfoque de fondo (glassmorphism) y animaciones fluidas.",
            badge: "Práctica 3: Automatización"
        },
        {
            title: "Hello World!",
            desc: "Welcome to this interactive and modern web page. Designed with a premium aesthetic, background blur effects (glassmorphism), and fluid animations.",
            badge: "Practice 3: Automation"
        },
        {
            title: "Bonjour le Monde!",
            desc: "Bienvenue sur cette page web interactive et moderne. Conçue avec une esthétique premium, des effets de flou d'arrière-plan (glassmorphism) et des animations fluides.",
            badge: "Pratique 3: Automatisation"
        },
        {
            title: "Hallo Welt!",
            desc: "Willkommen auf dieser interaktiven und modernen Webseite. Entworfen mit einer Premium-Ästhetik, Hintergrundunschärfe-Effekten (Glassmorphismus) und flüssigen Animationen.",
            badge: "Praxis 3: Automatisierung"
        },
        {
            title: "Ciao Mondo!",
            desc: "Benvenuto in questa pagina web interattiva e moderna. Progettata con un'estetica premium, effetti di sfocatura dello sfondo (glassmorphism) e animazioni fluide.",
            badge: "Pratica 3: Automazione"
        },
        {
            title: "こんにちは世界！",
            desc: "このインタラクティブでモダンなウェブページへようこそ。プレミアムな美学、背景のぼかし効果（グラスモーフィズム）、そして滑らかなアニメーションで設計されています。",
            badge: "実習 3: 自動化"
        }
    ];

    let currentLangIndex = 0;

    // Manejador del botón para cambiar idioma con animaciones fluidas
    changeLangBtn.addEventListener('click', (e) => {
        createRipple(e);
        
        // Agregar clases para desvanecimiento
        greetingText.classList.add('fade-out');
        greetingDesc.classList.add('fade-out');
        
        // Esperar que la animación termine, cambiar texto y reaparecer
        setTimeout(() => {
            currentLangIndex = (currentLangIndex + 1) % greetings.length;
            const currentGreeting = greetings[currentLangIndex];
            
            greetingText.innerText = currentGreeting.title;
            greetingDesc.innerText = currentGreeting.desc;
            
            // Actualizar la insignia (badge)
            const badge = card.querySelector('.badge');
            if (badge) badge.innerText = currentGreeting.badge;
            
            // Quitar desvanecimiento de salida y agregar desvanecimiento de entrada
            greetingText.classList.remove('fade-out');
            greetingDesc.classList.remove('fade-out');
            greetingText.classList.add('fade-in');
            greetingDesc.classList.add('fade-in');
            
            // Limpiar clases temporales
            setTimeout(() => {
                greetingText.classList.remove('fade-in');
                greetingDesc.classList.remove('fade-in');
            }, 500);
        }, 300);
    });

    // Cambiar tema de colores (Efecto Especial)
    toggleThemeBtn.addEventListener('click', (e) => {
        createRipple(e);
        
        const html = document.documentElement;
        if (html.getAttribute('data-theme') === 'warm') {
            html.removeAttribute('data-theme');
        } else {
            html.setAttribute('data-theme', 'warm');
        }
        
        // Pequeño efecto 3D al activar
        card.style.transform = 'scale(1.03) rotateY(10deg)';
        setTimeout(() => {
            card.style.transform = '';
        }, 400);
    });

    // Seguimiento del mouse para el brillo de la tarjeta e inclinación 3D
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        
        // Efecto de inclinación interactivo de la tarjeta
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = -(y - centerY) / 20;
        const rotateY = (x - centerX) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    // Restaurar posición original al salir el cursor
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.removeProperty('--mouse-x');
        card.style.removeProperty('--mouse-y');
    });

    // Función auxiliar para crear efecto de onda en botones
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
        
        const rect = button.getBoundingClientRect();
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add('ripple');
        
        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }
        
        button.appendChild(circle);
    }
});
