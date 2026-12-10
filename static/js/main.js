// JavaScript principal para Habitaciones Fundadores
// Siguiendo principios de código limpio y funcionalidad simple

/**
 * Ruta de un archivo estático. Lee <meta name="static-url"> para que funcione
 * igual con Django (/static/) y con el sitio exportado en un subdirectorio.
 */
function staticUrl(path) {
    const meta = document.querySelector('meta[name="static-url"]');
    const base = meta ? meta.content : '/static/';
    return base + path;
}

/* =========================================
   DARK MODE THEME SYSTEM
   ========================================= */
const ThemeManager = {
    STORAGE_KEY: 'habitaciones-theme',
    DARK_THEME: 'dark',
    LIGHT_THEME: 'light',

    /**
     * Initialize theme system
     */
    init() {
        this.applyInitialTheme();
        this.setupToggleButtons();
        this.watchSystemPreference();
    },

    /**
     * Apply initial theme from localStorage or system preference
     */
    applyInitialTheme() {
        const savedTheme = localStorage.getItem(this.STORAGE_KEY);

        if (savedTheme) {
            this.setTheme(savedTheme, false);
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.setTheme(prefersDark ? this.DARK_THEME : this.LIGHT_THEME, false);
        }
    },

    /**
     * Set theme and optionally save to localStorage
     */
    setTheme(theme, save = true) {
        document.documentElement.setAttribute('data-theme', theme);

        if (save) {
            localStorage.setItem(this.STORAGE_KEY, theme);
        }

        this.updateMetaThemeColor(theme);
        this.updateToggleLabels(theme);
    },

    /**
     * Toggle between dark and light themes
     */
    toggle() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || this.LIGHT_THEME;
        const newTheme = currentTheme === this.DARK_THEME ? this.LIGHT_THEME : this.DARK_THEME;
        this.setTheme(newTheme);
    },

    /**
     * Get current theme
     */
    getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') || this.LIGHT_THEME;
    },

    /**
     * Setup toggle button event listeners
     */
    setupToggleButtons() {
        const toggleButtons = document.querySelectorAll('.theme-toggle');

        toggleButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggle();
            });
        });
    },

    /**
     * Update toggle labels for accessibility
     */
    updateToggleLabels(theme) {
        const toggleButtons = document.querySelectorAll('.theme-toggle');
        const label = theme === this.DARK_THEME ? 'Switch to light mode' : 'Switch to dark mode';

        toggleButtons.forEach(button => {
            button.setAttribute('aria-label', label);
            button.setAttribute('title', label);
        });
    },

    /**
     * Update meta theme-color for mobile browsers
     */
    updateMetaThemeColor(theme) {
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.content = theme === this.DARK_THEME ? '#0f0f0f' : '#A0956B';
        }
    },

    /**
     * Watch for system preference changes
     */
    watchSystemPreference() {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem(this.STORAGE_KEY)) {
                this.setTheme(e.matches ? this.DARK_THEME : this.LIGHT_THEME, false);
            }
        });
    }
};

/* =========================================
   LANGUAGE SELECTOR SYSTEM
   ========================================= */
const LanguageManager = {
    COOKIE_NAME: 'django_language',

    /**
     * Initialize language selector
     */
    init() {
        this.setupDropdowns();
        this.setupLanguageButtons();
        this.highlightCurrentLanguage();
    },

    /**
     * Setup dropdown toggle functionality
     */
    setupDropdowns() {
        const selectors = document.querySelectorAll('.language-selector');

        selectors.forEach(selector => {
            const toggle = selector.querySelector('.language-toggle');

            if (toggle) {
                toggle.addEventListener('click', (e) => {
                    e.stopPropagation();
                    // Close other dropdowns
                    document.querySelectorAll('.language-selector.open').forEach(s => {
                        if (s !== selector) s.classList.remove('open');
                    });
                    selector.classList.toggle('open');
                });
            }
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', () => {
            document.querySelectorAll('.language-selector.open')
                .forEach(s => s.classList.remove('open'));
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.language-selector.open')
                    .forEach(s => s.classList.remove('open'));
            }
        });
    },

    /**
     * Setup language button click handlers
     */
    setupLanguageButtons() {
        document.querySelectorAll('.language-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                const langCode = option.getAttribute('data-lang');
                if (langCode) {
                    this.setLanguage(langCode);
                }
            });
        });
    },

    /**
     * Highlight current language in selectors
     */
    highlightCurrentLanguage() {
        const currentLang = this.getCurrentLanguage();

        document.querySelectorAll('.language-option').forEach(option => {
            const optionLang = option.getAttribute('data-lang');
            option.classList.toggle('active', optionLang === currentLang);
        });

        // Update current language display
        document.querySelectorAll('.current-lang').forEach(el => {
            el.textContent = currentLang.toUpperCase();
        });
    },

    /**
     * Get current language from cookie, html lang, or default
     */
    getCurrentLanguage() {
        // Sitio estático: el idioma lo da la página (/ = es, /en/ = en)
        if (document.documentElement.dataset.staticBase !== undefined) {
            return (document.documentElement.lang || 'es').split('-')[0];
        }
        // Try cookie first
        const cookies = document.cookie.split(';');
        for (const cookie of cookies) {
            const [name, value] = cookie.trim().split('=');
            if (name === this.COOKIE_NAME) {
                return value;
            }
        }
        // Fall back to HTML lang attribute
        const htmlLang = document.documentElement.lang;
        if (htmlLang) {
            return htmlLang.split('-')[0]; // 'es-CO' -> 'es'
        }
        return 'es';
    },

    /**
     * Set language via Django's set_language view
     */
    setLanguage(langCode) {
        // Sitio estático (GitHub Pages): español en la raíz, inglés en /en/
        const staticBase = document.documentElement.dataset.staticBase;
        if (staticBase !== undefined) {
            let rest = window.location.pathname;
            if (staticBase && rest.startsWith(staticBase)) {
                rest = rest.slice(staticBase.length);
            }
            rest = rest.replace(/^\/en(\/|$)/, '/');
            if (!rest.startsWith('/')) rest = '/' + rest;
            const target = staticBase + (langCode === 'en' ? '/en' + rest : rest);
            window.location.href = target + window.location.hash;
            return;
        }

        const form = document.createElement('form');
        form.method = 'POST';
        form.action = '/i18n/setlang/';

        // Get CSRF token
        const csrfToken = this.getCSRFToken();

        const csrfInput = document.createElement('input');
        csrfInput.type = 'hidden';
        csrfInput.name = 'csrfmiddlewaretoken';
        csrfInput.value = csrfToken;
        form.appendChild(csrfInput);

        const langInput = document.createElement('input');
        langInput.type = 'hidden';
        langInput.name = 'language';
        langInput.value = langCode;
        form.appendChild(langInput);

        const nextInput = document.createElement('input');
        nextInput.type = 'hidden';
        nextInput.name = 'next';
        nextInput.value = window.location.pathname;
        form.appendChild(nextInput);

        document.body.appendChild(form);
        form.submit();
    },

    /**
     * Get CSRF token from cookie or meta tag
     */
    getCSRFToken() {
        // Try meta tag first
        const metaToken = document.querySelector('meta[name="csrf-token"]');
        if (metaToken) {
            return metaToken.content;
        }

        // Try hidden input
        const inputToken = document.querySelector('[name=csrfmiddlewaretoken]');
        if (inputToken) {
            return inputToken.value;
        }

        // Try cookie
        const cookies = document.cookie.split(';');
        for (const cookie of cookies) {
            const [name, value] = cookie.trim().split('=');
            if (name === 'csrftoken') {
                return value;
            }
        }
        return '';
    }
};

/**
 * Scroll Reveal Animations
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.room-card, .section-title, .form-section, .info-card, .why-card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    entry.target.classList.add('reveal-on-scroll');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => {
            el.classList.add('reveal-on-scroll');
            observer.observe(el);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('revealed'));
    }
}

// Make managers globally accessible
window.ThemeManager = ThemeManager;
window.LanguageManager = LanguageManager;

/**
 * Inicializa el menú móvil
 */
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');

            // Cambiar icono del botón
            const icon = this.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

/**
 * Inicializa el desplazamiento suave
 */
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Inicializa las animaciones de entrada
 */
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos con animación
    const animatedElements = document.querySelectorAll('.room-card, .section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

/**
 * Inicializa la validación de formularios
 */
function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                showNotification('Por favor, completa todos los campos requeridos.', 'error');
            }
        });

        // Validación en tiempo real
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    });
}

/**
 * Valida un formulario completo
 */
function validateForm(form) {
    const requiredFields = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

/**
 * Valida un campo individual
 */
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;

    // Remover estilos de error previos
    field.classList.remove('error');

    // Validar campo requerido
    if (field.hasAttribute('required') && !value) {
        isValid = false;
    }

    // Validar email
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
        }
    }

    // Validar teléfono
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
        }
    }

    // Aplicar estilos de error
    if (!isValid) {
        field.classList.add('error');
    }

    return isValid;
}

/**
 * Muestra notificaciones al usuario
 */
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;

    // Estilos en línea para la notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'error' ? '#e74c3c' : '#3498db',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '10px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
        zIndex: '9999',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        maxWidth: '400px',
        animation: 'slideIn 0.3s ease'
    });

    // Agregar al DOM
    document.body.appendChild(notification);

    // Remover automáticamente después de 5 segundos
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

/**
 * Utilidades para fechas
 */
function formatDate(date) {
    return new Date(date).toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Utilidades para precios
 */
function formatPrice(price) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(price);
}

/**
 * Configurar enlaces de WhatsApp
 */
function setupWhatsAppLinks() {
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');

    whatsappLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Agregar mensaje predeterminado si no existe
            const url = new URL(this.href);
            if (!url.searchParams.has('text')) {
                url.searchParams.set('text', 'Hola! Me interesa información sobre ShortStay Fundadores.');
                this.href = url.toString();
            }
        });
    });
}

/* =========================================
   FUNCIONES PARA MANEJO DEL LOGO - ACTUALIZADAS PARA JPG
   ========================================= */

/**
 * Inicializa el manejo avanzado del logo
 */
function initLogoHandling() {
    // Manejar carga del logo del header
    const headerLogo = document.querySelector('.logo-image');
    const headerFallback = document.querySelector('.logo-fallback');

    if (headerLogo && headerFallback) {
        handleLogoLoad(headerLogo, headerFallback);
    }

    // Manejar carga del logo del footer
    const footerLogo = document.querySelector('.footer-logo-image');
    const footerFallback = document.querySelector('.footer-logo-fallback');

    if (footerLogo && footerFallback) {
        handleLogoLoad(footerLogo, footerFallback);
    }
}

/**
 * Maneja la carga del logo con fallback elegante - ACTUALIZADO PARA JPG
 */
function handleLogoLoad(logoImg, fallbackIcon) {
    logoImg.addEventListener('load', function() {
        // Logo cargó exitosamente
        this.style.display = 'block';
        fallbackIcon.style.display = 'none';
        console.log('Logo JPG cargado exitosamente');
    });

    logoImg.addEventListener('error', function() {
        // Error al cargar logo, mostrar fallback
        this.style.display = 'none';
        fallbackIcon.style.display = 'inline-block';
        console.warn('Error al cargar logo JPG, usando fallback');

        // Intentar cargar versión PNG como backup
        if (this.src.includes('.jpg')) {
            const pngSrc = this.src.replace('logo-header.jpg', 'logo-header.png');
            // Verificar si existe la versión PNG
            const testImg = new Image();
            testImg.onload = () => {
                this.src = pngSrc;
                this.style.display = 'block';
                fallbackIcon.style.display = 'none';
                console.log('Logo PNG cargado como fallback');
            };
            testImg.onerror = () => {
                console.warn('Logo PNG tampoco disponible, usando icono fallback');
                // Intentar cargar versión SVG como último recurso
                const svgSrc = this.src.replace('logo-header.png', 'logo-header.svg');
                const testSvg = new Image();
                testSvg.onload = () => {
                    this.src = svgSrc;
                    this.style.display = 'block';
                    fallbackIcon.style.display = 'none';
                    console.log('Logo SVG cargado como último recurso');
                };
                testSvg.onerror = () => {
                    console.warn('Ninguna versión del logo disponible, manteniendo icono fallback');
                };
                testSvg.src = svgSrc;
            };
            testImg.src = pngSrc;
        }
    });
}

/**
 * Detectar tema del sistema y ajustar logo
 */
function adaptLogoToTheme() {
    // Solo si planeas implementar tema claro/oscuro
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const logos = document.querySelectorAll('.logo-image, .footer-logo-image');

    logos.forEach(logo => {
        if (prefersDark) {
            logo.classList.remove('no-filter');
        } else {
            // Opcional: cambiar a versión oscura del logo
            if (logo.src.includes('logo-header')) {
                logo.src = logo.src.replace('logo-header', 'logo-dark');
                logo.classList.add('no-filter');
            }
        }
    });
}

/**
 * Precargar logos para mejor rendimiento - ACTUALIZADO PARA JPG
 */
function preloadLogos() {
    const logosToPreload = [
        staticUrl('images/logo-header.jpg')
    ];

    logosToPreload.forEach(logoUrl => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = logoUrl;
        link.as = 'image';
        document.head.appendChild(link);
    });

    console.log('Logos JPG precargados');
}

/**
 * Lazy loading inteligente para logo del footer
 */
function setupFooterLogoLazyLoad() {
    const footerLogo = document.querySelector('.footer-logo-image');

    if (footerLogo && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        }, { threshold: 0.1 });

        // Solo observar si tiene data-src (lazy loading activado)
        if (footerLogo.dataset.src) {
            observer.observe(footerLogo);
        }
    }
}

/* =========================================
   SISTEMA DE MAPS INTELIGENTE - NUEVO
   ========================================= */

// Configuración de ubicación del hotel
const HOTEL_LOCATION = {
    lat: 4.546490380615081,
    lng: -75.66270212864315,
    name: "Habitaciones Fundadores",
    address: "Calle 15 Numero 2 Norte 15, Fundadores, Armenia, Quindío",
    coords: "4.546490380615081,-75.66270212864315"
};

/**
 * Detecta el mejor app de mapas para el dispositivo del usuario
 */
function openBestMapsApp() {
    const coords = HOTEL_LOCATION.coords;
    const name = HOTEL_LOCATION.name;

    // Detectar plataforma
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isAndroid = /Android/.test(navigator.userAgent);
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);

    if (isIOS) {
        // iOS - Intentar Apple Maps primero
        window.open(`https://maps.apple.com/?q=${coords}&t=m&z=16`);
        showMapNotification('Abriendo Apple Maps...', 'info');
    } else if (isAndroid) {
        // Android - Google Maps app
        window.open(`https://www.google.com/maps?q=${coords}`);
        showMapNotification('Abriendo Google Maps...', 'info');
    } else {
        // Desktop - Google Maps web
        window.open(`https://www.google.com/maps/place/${coords}/@${coords},17z`);
        showMapNotification('Abriendo Google Maps en nueva ventana...', 'info');
    }
}

/**
 * Obtiene direcciones desde la ubicación actual del usuario
 */
function getDirectionsFromCurrentLocation() {
    const destination = HOTEL_LOCATION.coords;

    if (navigator.geolocation) {
        // Mostrar loading
        showMapNotification('Obteniendo tu ubicación...', 'info');

        navigator.geolocation.getCurrentPosition(
            function(position) {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;

                // Abrir direcciones desde ubicación actual
                const directionsUrl = `https://www.google.com/maps/dir/${userLat},${userLng}/${destination}`;
                window.open(directionsUrl, '_blank');

                showMapNotification('¡Direcciones abiertas!', 'success');
            },
            function(error) {
                // Error obteniendo ubicación
                console.log('Error geolocation:', error);
                showMapNotification('No se pudo obtener tu ubicación. Abriendo mapa normal.', 'warning');
                openBestMapsApp();
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000 // 5 minutos
            }
        );
    } else {
        showMapNotification('Tu navegador no soporta geolocalización', 'warning');
        openBestMapsApp();
    }
}

/**
 * Comparte la ubicación del hotel por WhatsApp
 */
function shareLocationWhatsApp() {
    const message = `🏨 *${HOTEL_LOCATION.name}*\n\n` +
                   `📍 ${HOTEL_LOCATION.address}\n\n` +
                   `🗺️ Ver ubicación: https://www.google.com/maps?q=${HOTEL_LOCATION.coords}\n\n` +
                   `🚗 Navegación: https://waze.com/ul?q=${HOTEL_LOCATION.coords}`;

    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    showMapNotification('Abriendo WhatsApp para compartir ubicación...', 'info');
}

/**
 * Descarga las coordenadas en formato compatible con GPS
 */
function downloadGPSCoordinates() {
    const gpsData = `Nombre: ${HOTEL_LOCATION.name}\n` +
                   `Dirección: ${HOTEL_LOCATION.address}\n` +
                   `Latitud: ${HOTEL_LOCATION.lat}\n` +
                   `Longitud: ${HOTEL_LOCATION.lng}\n` +
                   `Coordenadas: ${HOTEL_LOCATION.coords}\n\n` +
                   `Google Maps: https://www.google.com/maps?q=${HOTEL_LOCATION.coords}\n` +
                   `Waze: https://waze.com/ul?q=${HOTEL_LOCATION.coords}\n` +
                   `Apple Maps: https://maps.apple.com/?q=${HOTEL_LOCATION.coords}`;

    const blob = new Blob([gpsData], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ShortStay_Fundadores_Ubicacion.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    showMapNotification('Coordenadas descargadas', 'success');
}

/**
 * Muestra notificaciones para acciones de mapas
 */
function showMapNotification(message, type = 'info') {
    // Usar la función existente de notificaciones
    showNotification(message, type);
}

/**
 * Inicializa mejoras de mapas cuando el DOM esté listo
 */
function initMapsEnhancements() {
    // Agregar botones inteligentes a enlaces existentes
    const mapLinks = document.querySelectorAll('a[href*="maps.google.com"]');

    mapLinks.forEach(link => {
        // Mejorar enlaces existentes
        if (link.href === 'https://maps.google.com' || link.href === 'https://maps.google.com/') {
            link.href = `https://www.google.com/maps?q=${HOTEL_LOCATION.coords}`;
            console.log('Enlace de mapa actualizado automáticamente');
        }

        // Agregar clase para identificación
        link.classList.add('enhanced-map-link');

        // Agregar analytics tracking (opcional)
        link.addEventListener('click', function() {
            console.log('Enlace de mapa clickeado:', this.href);
        });
    });

    // Mejorar enlaces de Waze
    const wazeLinks = document.querySelectorAll('a[href*="waze.com"]');
    wazeLinks.forEach(link => {
        link.addEventListener('click', function() {
            showMapNotification('Abriendo Waze...', 'info');
        });
    });

    // Mejorar enlaces de Apple Maps
    const appleMapsLinks = document.querySelectorAll('a[href*="maps.apple.com"]');
    appleMapsLinks.forEach(link => {
        link.addEventListener('click', function() {
            showMapNotification('Abriendo Apple Maps...', 'info');
        });
    });

    console.log('Sistema de Maps Inteligente inicializado correctamente');
}

/**
 * Monitorear cambios de tema del sistema
 */
function setupThemeListener() {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function() {
        adaptLogoToTheme();
    });
}

/**
 * Función para cambiar logo dinámicamente (útil para administración) - ACTUALIZADA
 */
function changeLogo(newLogoUrl, isWhite = true) {
    const logos = document.querySelectorAll('.logo-image, .footer-logo-image');

    logos.forEach(logo => {
        logo.src = newLogoUrl;
        if (isWhite) {
            logo.classList.remove('no-filter');
        } else {
            logo.classList.add('no-filter');
        }
    });

    console.log(`Logo cambiado a: ${newLogoUrl}`);
}

/**
 * Función para resetear logo al por defecto - ACTUALIZADA PARA JPG
 */
function resetLogo() {
    const logos = document.querySelectorAll('.logo-image, .footer-logo-image');

    logos.forEach(logo => {
        logo.src = staticUrl('images/logo-header.jpg');
        logo.classList.remove('no-filter');
    });

    console.log('Logo reseteado a JPG por defecto');
}

// Funciones globales para usar en botones HTML
window.openBestMapsApp = openBestMapsApp;
window.getDirectionsFromCurrentLocation = getDirectionsFromCurrentLocation;
window.shareLocationWhatsApp = shareLocationWhatsApp;
window.downloadGPSCoordinates = downloadGPSCoordinates;

// Configurar listener de tema (opcional)
// setupThemeListener();

// Agregar estilos CSS dinámicos para notificaciones si no existen
if (!document.querySelector('#dynamic-styles')) {
    const style = document.createElement('style');
    style.id = 'dynamic-styles';
    style.textContent = `
        .notification-close {
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            padding: 0;
            margin-left: 1rem;
        }
        
        .error {
            border-color: #e74c3c !important;
            box-shadow: 0 0 10px rgba(231, 76, 60, 0.3) !important;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @media (max-width: 768px) {
            .notification {
                right: 10px !important;
                left: 10px !important;
                max-width: none !important;
            }
        }
    `;
    document.head.appendChild(style);
}

/* =========================================
   INITIALIZATION - DOM CONTENT LOADED
   ========================================= */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme first to prevent flash
    ThemeManager.init();
    LanguageManager.init();

    initMobileMenu();
    initSmoothScrolling();
    initAnimations();
    initFormValidation();
    initLogoHandling();
    preloadLogos();
    setupFooterLogoLazyLoad();
    setupWhatsAppLinks();
    initMapsEnhancements();
    initScrollReveal();
});