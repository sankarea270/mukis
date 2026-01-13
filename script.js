document.addEventListener('DOMContentLoaded', () => {
    // --- MANEJO DEL MENÚ HAMBURGUESA ---
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Cambiar ícono de hamburguesa a 'X' y viceversa
            const icon = hamburger.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // --- MANEJO DEL DROPDOWN EN MÓVIL ---
        const dropdownToggle = document.querySelector('.dropdown-toggle');
        const dropdownMenu = document.querySelector('.dropdown-menu');

        if(dropdownToggle && dropdownMenu) {
            dropdownToggle.addEventListener('click', (e) => {
                // Prevenir navegación solo si estamos en vista móvil
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdownMenu.classList.toggle('active');
                }
            });
        }
    }

    // --- DATOS DE LOS TOURS PARA EL CARRUSEL ---
    const tours = [
        { name: "Cordillera de Colores Palcoyo", img: "https://source.unsplash.com/400x300/?palcoyo", page: "tours/palcoyo.html" },
        { name: "Laguna Humantay", img: "assets/laguna.jpeg", page: "tours/humantay.html" },
        { name: "7 Lagunas Ausangate", img: "https://source.unsplash.com/400x300/?ausangate", page: "tours/7lagunas.html" },
        { name: "Puente Inca Q’eswachaka", img: "assets/puente.jpeg", page: "tours/qeswachaka.html" },
        { name: "Waqrapukara", img: "https://source.unsplash.com/400x300/?waqrapukara", page: "tours/waqrapukara.html" },
        { name: "Montaña de Colores", img: "https://source.unsplash.com/400x300/?rainbow-mountain", page: "tours/montanacolores.html" },
        { name: "Montaña de Colores + Cuatrimotos", img: "https://source.unsplash.com/400x300/?atv-peru", page: "tours/montanacolores-cuatrimotos.html" },
        { name: "Glaciar Quelccaya", img: "https://source.unsplash.com/400x300/?quelccaya-glacier", page: "tours/quelccaya.html" },
        { name: "Valle Sagrado", img: "https://source.unsplash.com/400x300/?sacred-valley", page: "tours/vallesagrado.html" }
    ];

    // --- LÓGICA DEL CARRUSEL DE TOURS ---
    const carouselSlide = document.querySelector('.carousel-slide');
    if (carouselSlide) {
        // Cargar tours en el carrusel
        tours.forEach(tour => {
            const tourCard = document.createElement('div');
            tourCard.classList.add('tour-card');
            tourCard.innerHTML = `
                <a href="${tour.page}">
                    <img src="${tour.img}" alt="Imagen de ${tour.name}">
                    <h3>${tour.name}</h3>
                </a>
                <a href="${tour.page}" class="btn">Ver Detalles</a>
            `;
            carouselSlide.appendChild(tourCard);
        });

        const prevButton = document.querySelector('.carousel-button.prev');
        const nextButton = document.querySelector('.carousel-button.next');
        const carouselContainer = document.querySelector('.carousel-container');
        let currentIndex = 0;
        let autoplayInterval;

        function getVisibleCards() {
            const cardWidth = carouselSlide.querySelector('.tour-card')?.offsetWidth;
            if (!cardWidth) return 1;
            return Math.floor(carouselSlide.parentElement.offsetWidth / cardWidth);
        }

        function updateCarousel(isResize = false) {
            const cardWidth = carouselSlide.querySelector('.tour-card')?.offsetWidth;
            if (!cardWidth) return;

            const visibleCards = getVisibleCards();
            let maxIndex = tours.length - visibleCards;
            if (maxIndex < 0) maxIndex = 0;

            if (isResize) { // Si es un redimensionamiento, ajustar el índice para que no quede espacio vacío
                 if (currentIndex > maxIndex) {
                    currentIndex = maxIndex;
                }
            } else { // Si es navegación normal (next/prev/autoplay)
                if (currentIndex > maxIndex) {
                    currentIndex = 0; // Vuelve al inicio si se pasa del final
                }
                if (currentIndex < 0) {
                    currentIndex = maxIndex; // Va al final si se pasa del inicio
                }
            }
            
            const offset = -currentIndex * cardWidth;
            carouselSlide.style.transform = `translateX(${offset}px)`;
        }
        
        function startAutoplay() {
            stopAutoplay(); // Asegurarse de que no haya múltiples intervalos corriendo
            autoplayInterval = setInterval(() => {
                currentIndex++;
                updateCarousel();
            }, 5000); // 5 segundos
        }

        function stopAutoplay() {
            clearInterval(autoplayInterval);
        }

        function resetAutoplay() {
            stopAutoplay();
            startAutoplay();
        }

        if (prevButton && nextButton) {
            nextButton.addEventListener('click', () => {
                currentIndex++;
                updateCarousel();
                resetAutoplay();
            });

            prevButton.addEventListener('click', () => {
                currentIndex--;
                updateCarousel();
                resetAutoplay();
            });
        }

        // Pausar autoplay cuando el mouse está sobre el carrusel
        if(carouselContainer) {
            carouselContainer.addEventListener('mouseenter', stopAutoplay);
            carouselContainer.addEventListener('mouseleave', startAutoplay);
        }


        // Actualizar en cambio de tamaño de ventana
        window.addEventListener('resize', () => updateCarousel(true));
        
        // Llamada inicial y arranque del autoplay
        updateCarousel(true);
        startAutoplay();
    }


    // --- VALIDACIÓN DEL FORMULARIO DE CONTACTO ---
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevenir el envío real del formulario

            const name = contactForm.querySelector('#name').value.trim();
            const email = contactForm.querySelector('#email').value.trim();
            const message = contactForm.querySelector('#message').value.trim();
            let isValid = true;
            let errorMessage = '';

            if (name === '') {
                isValid = false;
                errorMessage += 'El nombre es obligatorio.\n';
            }

            if (email === '') {
                isValid = false;
                errorMessage += 'El correo electrónico es obligatorio.\n';
            } else if (!/^[^@S]+@[^S]+S[^S]+$/.test(email)) {
                isValid = false;
                errorMessage += 'Por favor, introduce un correo electrónico válido.\n';
            }

            if (message === '') {
                isValid = false;
                errorMessage += 'El mensaje no puede estar vacío.\n';
            }

            if (isValid) {
                alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
                contactForm.reset();
            } else {
                alert(errorMessage);
            }
        });
    }

    // --- LÓGICA PARA ANIMACIONES AL HACER SCROLL ---
    const animatedElements = document.querySelectorAll('section h2, .service-card');

    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Si el elemento está en la pantalla
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Dejar de observar el elemento para que la animación no se repita
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1 // La animación se dispara cuando al menos el 10% del elemento es visible
        });

        // Observar cada uno de los elementos
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }
});
