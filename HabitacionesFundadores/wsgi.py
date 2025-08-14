"""
WSGI config for HabitacionesFundadores project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/wsgi/

Este archivo está optimizado para producción con:
- Manejo de errores mejorado
- Logging configurado
- Variables de entorno
- Configuración para diferentes servidores web
"""

import os
import sys
from pathlib import Path

from django.core.wsgi import get_wsgi_application

# ==============================================================================
# CONFIGURACIÓN DE RUTAS Y ENTORNO
# ==============================================================================

# Agregar el directorio del proyecto al path de Python
BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.append(str(BASE_DIR))

# Configurar el módulo de settings de Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'HabitacionesFundadores.settings')

# ==============================================================================
# CONFIGURACIÓN DE LOGGING PARA WSGI
# ==============================================================================

import logging

# Configurar logging básico para WSGI
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] %(name)s: %(message)s',
    handlers=[
        logging.FileHandler(BASE_DIR / 'logs' / 'wsgi.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)

# ==============================================================================
# FUNCIÓN PARA VERIFICAR CONFIGURACIÓN
# ==============================================================================

def verify_configuration():
    """
    Verifica que la configuración esté correcta antes de iniciar la aplicación
    """
    try:
        # Verificar que las variables de entorno críticas estén configuradas
        critical_env_vars = ['DJANGO_SETTINGS_MODULE']

        for var in critical_env_vars:
            if not os.environ.get(var):
                raise EnvironmentError(f'Variable de entorno {var} no configurada')

        # Verificar que Django pueda importarse correctamente
        import django
        django.setup()

        logger.info("Configuración WSGI verificada correctamente")

    except Exception as e:
        logger.error(f"Error en verificación de configuración WSGI: {e}")
        raise

# ==============================================================================
# MIDDLEWARE PERSONALIZADO PARA WSGI
# ==============================================================================

class WSGILoggingMiddleware:
    """
    Middleware WSGI para logging de requests
    """
    def __init__(self, application):
        self.application = application
        self.logger = logging.getLogger('wsgi.requests')

    def __call__(self, environ, start_response):
        start_time = __import__('time').time()

        # Log del request entrante
        method = environ.get('REQUEST_METHOD', '')
        path = environ.get('PATH_INFO', '')
        remote_addr = environ.get('REMOTE_ADDR', '')

        self.logger.info(f"Request: {method} {path} from {remote_addr}")

        def new_start_response(status, response_headers, exc_info=None):
            # Log del response
            duration = __import__('time').time() - start_time
            self.logger.info(f"Response: {status} in {duration:.3f}s")
            return start_response(status, response_headers, exc_info)

        return self.application(environ, new_start_response)


class WSGIErrorHandlingMiddleware:
    """
    Middleware WSGI para manejo de errores
    """
    def __init__(self, application):
        self.application = application
        self.logger = logging.getLogger('wsgi.errors')

    def __call__(self, environ, start_response):
        try:
            return self.application(environ, start_response)
        except Exception as e:
            self.logger.error(f"Error WSGI: {e}", exc_info=True)

            # Respuesta de error básica
            status = '500 Internal Server Error'
            headers = [('Content-Type', 'text/html; charset=utf-8')]
            start_response(status, headers)

            error_page = """
            <!DOCTYPE html>
            <html>
            <head>
                <title>Error - ShortStay Fundadores</title>
                <meta charset="utf-8">
                <style>
                    body { font-family: Arial, sans-serif; margin: 40px; }
                    .error-container { max-width: 600px; margin: 0 auto; text-align: center; }
                    .error-code { font-size: 72px; color: #A0956B; margin-bottom: 20px; }
                    .error-message { font-size: 24px; margin-bottom: 20px; }
                    .error-description { color: #666; margin-bottom: 30px; }
                    .back-link { color: #A0956B; text-decoration: none; }
                </style>
            </head>
            <body>
                <div class="error-container">
                    <div class="error-code">500</div>
                    <div class="error-message">Error Interno del Servidor</div>
                    <div class="error-description">
                        Ha ocurrido un error en nuestros servidores. 
                        Por favor, intenta nuevamente más tarde.
                    </div>
                    <a href="/" class="back-link">← Volver al inicio</a>
                </div>
            </body>
            </html>
            """.encode('utf-8')

            return [error_page]


# ==============================================================================
# CONFIGURACIÓN ESPECÍFICA POR SERVIDOR WEB
# ==============================================================================

def configure_for_apache():
    """
    Configuración específica para Apache con mod_wsgi
    """
    # Configurar encoding para Apache
    import locale
    try:
        locale.setlocale(locale.LC_ALL, 'es_CO.UTF-8')
    except locale.Error:
        try:
            locale.setlocale(locale.LC_ALL, 'en_US.UTF-8')
        except locale.Error:
            pass

    logger.info("Configuración Apache/mod_wsgi aplicada")


def configure_for_nginx_gunicorn():
    """
    Configuración específica para Nginx + Gunicorn
    """
    # Configuraciones específicas para Gunicorn
    os.environ.setdefault('FORWARDED_ALLOW_IPS', '*')
    logger.info("Configuración Nginx+Gunicorn aplicada")


def configure_for_docker():
    """
    Configuración específica para Docker
    """
    # Configuraciones para contenedores
    os.environ.setdefault('PYTHONUNBUFFERED', '1')
    logger.info("Configuración Docker aplicada")


# ==============================================================================
# DETECCIÓN AUTOMÁTICA DEL ENTORNO
# ==============================================================================

def detect_and_configure_environment():
    """
    Detecta automáticamente el entorno y aplica configuraciones específicas
    """
    # Detectar Apache
    if 'mod_wsgi' in os.environ.get('SERVER_SOFTWARE', ''):
        configure_for_apache()

    # Detectar Gunicorn
    elif 'gunicorn' in os.environ.get('SERVER_SOFTWARE', ''):
        configure_for_nginx_gunicorn()

    # Detectar Docker
    elif os.path.exists('/.dockerenv') or os.environ.get('DOCKER_CONTAINER'):
        configure_for_docker()

    else:
        logger.info("Entorno de desarrollo detectado")


# ==============================================================================
# CONFIGURACIÓN DE MONITOREO
# ==============================================================================

class WSGIHealthCheckMiddleware:
    """
    Middleware para health checks y monitoreo
    """
    def __init__(self, application):
        self.application = application

    def __call__(self, environ, start_response):
        path = environ.get('PATH_INFO', '')

        # Health check endpoint
        if path == '/health':
            status = '200 OK'
            headers = [('Content-Type', 'text/plain')]
            start_response(status, headers)
            return [b'OK']

        # Status endpoint con información básica
        elif path == '/status':
            import json
            from django.conf import settings

            status_info = {
                'status': 'running',
                'debug': getattr(settings, 'DEBUG', False),
                'version': '1.0.0',  # Versión de tu aplicación
                'timestamp': __import__('datetime').datetime.now().isoformat()
            }

            status = '200 OK'
            headers = [('Content-Type', 'application/json')]
            start_response(status, headers)
            return [json.dumps(status_info).encode('utf-8')]

        return self.application(environ, start_response)


# ==============================================================================
# CONFIGURACIÓN PRINCIPAL DE LA APLICACIÓN WSGI
# ==============================================================================

# Verificar configuración antes de crear la aplicación
verify_configuration()

# Detectar y configurar el entorno
detect_and_configure_environment()

# Crear la aplicación WSGI base
application = get_wsgi_application()

# Aplicar middlewares personalizados (solo en producción)
if not os.environ.get('DJANGO_DEBUG', '').lower() == 'true':
    application = WSGIHealthCheckMiddleware(application)
    application = WSGIErrorHandlingMiddleware(application)
    application = WSGILoggingMiddleware(application)

    logger.info("Middlewares WSGI de producción aplicados")
else:
    logger.info("Modo desarrollo - middlewares WSGI simplificados")

# ==============================================================================
# CONFIGURACIONES ADICIONALES PARA PRODUCCIÓN
# ==============================================================================

# Configurar límites de memoria (si es necesario)
try:
    import resource
    # Límite de memoria virtual: 512MB
    resource.setrlimit(resource.RLIMIT_AS, (512 * 1024 * 1024, 512 * 1024 * 1024))
    logger.info("Límites de memoria configurados")
except (ImportError, OSError):
    pass

# Configurar optimizaciones de Python
import gc
gc.set_threshold(700, 10, 10)  # Configurar garbage collector
logger.info("Optimizaciones de Python aplicadas")

# ==============================================================================
# CONFIGURACIÓN PARA DIFERENTES SERVICIOS DE HOSTING
# ==============================================================================

# Configuración para Heroku
if 'DYNO' in os.environ:
    logger.info("Entorno Heroku detectado")
    # Configuraciones específicas para Heroku

# Configuración para AWS Elastic Beanstalk
if 'AWS_REGION' in os.environ:
    logger.info("Entorno AWS detectado")
    # Configuraciones específicas para AWS

# Configuración para Google Cloud Platform
if 'GOOGLE_CLOUD_PROJECT' in os.environ:
    logger.info("Entorno Google Cloud detectado")
    # Configuraciones específicas para GCP

# Configuración para DigitalOcean App Platform
if 'DO_APP_NAME' in os.environ:
    logger.info("Entorno DigitalOcean detectado")
    # Configuraciones específicas para DigitalOcean

logger.info("Aplicación WSGI inicializada correctamente")

# ==============================================================================
# FUNCIÓN DE LIMPIEZA Y CIERRE
# ==============================================================================

def cleanup_wsgi():
    """
    Función de limpieza llamada al cerrar la aplicación
    """
    logger.info("Cerrando aplicación WSGI")
    # Aquí puedes agregar código de limpieza si es necesario

import atexit
atexit.register(cleanup_wsgi)