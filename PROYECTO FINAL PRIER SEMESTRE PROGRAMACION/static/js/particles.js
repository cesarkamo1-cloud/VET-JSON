/* 
   Este archivo controla todos los efectos visuales de la página:
   - Las huellitas del fondo.
   - La animación del título principal.
   - El logo que gira.
   - La barra de progreso y el botón de volver arriba.
*/

document.addEventListener('DOMContentLoaded', () => {
    // Iniciar animaciones de desplazamiento (AOS)
    if (typeof AOS !== 'undefined') {
        AOS.init();
    }

    // --- 1. SISTEMA DE HUELLAS (PARTÍCULAS) ---
    const container = document.getElementById('particles-container');
    if (container) {
        const particles = [];
        const particleCount = 80; // Cantidad de huellas
        const mouse = { x: null, y: null, radius: 250, isDown: false };

        // Detectar movimiento del mouse
        window.addEventListener('mousemove', (event) => {
            mouse.x = event.x;
            mouse.y = event.y;
        });
        window.addEventListener('mousedown', () => mouse.isDown = true);
        window.addEventListener('mouseup', () => mouse.isDown = false);

        class Particle {
            constructor() {
                this.x = Math.random() * window.innerWidth;
                this.y = Math.random() * window.innerHeight;
                this.size = Math.random() * 50 + 25; // Tamaño aleatorio
                this.baseSpeedX = (Math.random() - 0.5) * 0.5;
                this.baseSpeedY = (Math.random() - 0.5) * 0.5;
                this.vx = 0;
                this.vy = 0;
                this.angle = 0;
                this.rotationSpeed = (Math.random() - 0.5) * 0.02;
                this.opacity = Math.random() * 0.5 + 0.3;
                
                // Crear el elemento visual (la huella)
                this.element = document.createElement('span');
                this.element.className = 'particle';
                const icon = document.createElement('i');
                const icons = ['fas fa-paw', 'fas fa-bone', 'fas fa-cat', 'fas fa-dog'];
                this.originalColor = '#b7e4c7'; // Color base verde claro
                icon.className = icons[Math.floor(Math.random() * icons.length)];
                this.element.appendChild(icon);
                this.element.style.fontSize = `${this.size}px`;
                this.element.style.opacity = this.opacity;
                container.appendChild(this.element);
            }

            update() {
                // Calcular distancia al mouse
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                let isInteracting = false;
                if (distance < mouse.radius && mouse.x !== null) {
                    isInteracting = true;
                    const force = (mouse.radius - distance) / mouse.radius;
                    const angle = Math.atan2(dy, dx);

                    // Empujar la huella lejos del mouse
                    this.vx += Math.cos(angle) * force * 3;
                    this.vy += Math.sin(angle) * force * 3;
                }

                // Cambiar color a verde neón si el mouse está cerca
                this.element.style.color = isInteracting ? '#39ff14' : this.originalColor;

                // Frenar suavemente
                this.vx *= 0.95;
                this.vy *= 0.95;

                // Mover la huella
                this.x += this.baseSpeedX + this.vx;
                this.y += this.baseSpeedY + this.vy;
                this.angle += this.rotationSpeed;

                // Si sale de la pantalla, que vuelva a entrar por el otro lado
                if (this.x > window.innerWidth + this.size) this.x = -this.size;
                if (this.x < -this.size) this.x = window.innerWidth + this.size;
                if (this.y > window.innerHeight + this.size) this.y = -this.size;
                if (this.y < -this.size) this.y = window.innerHeight + this.size;
            }

            draw() {
                this.element.style.transform = `translate(${this.x}px, ${this.y}px) rotate(${this.angle}rad)`;
            }
        }

        // Crear las huellas
        for (let i = 0; i < particleCount; i++) particles.push(new Particle());

        // Bucle de animación
        function animate() {
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            requestAnimationFrame(animate);
        }
        animate();
    }

    // --- 2. ANIMACIÓN DEL TÍTULO ---
    const h1 = document.querySelector('h1');
    if (h1) {
        const text = h1.innerText;
        h1.innerHTML = text.split('').map(char => `<span>${char === ' ' ? '&nbsp;' : char}</span>`).join('');
    }

    // --- 3. LOGO INTERACTIVO ---
    const logo = document.querySelector('.logo-img');
    if (logo) {
        logo.addEventListener('click', () => {
            logo.classList.add('logo-active');
            setTimeout(() => {
                logo.classList.remove('logo-active');
            }, 800);
        });
    }

    // --- 4. BARRA DE PROGRESO Y BOTÓN VOLVER ---
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTopBtn = document.getElementById('back-to-top');
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Actualizar barra
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        if(progressBar) progressBar.style.width = scrolled + "%";

        // Mostrar botón volver
        if (backToTopBtn) {
            if (scrollTop > 300) backToTopBtn.classList.add('visible');
            else backToTopBtn.classList.remove('visible');
        }

        // Ocultar menú al bajar
        if (navbar) {
            if (scrollTop > lastScrollTop && scrollTop > 100) navbar.classList.add('navbar-hidden');
            else navbar.classList.remove('navbar-hidden');
        }
        lastScrollTop = scrollTop;
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
