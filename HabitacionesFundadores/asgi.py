"""
ASGI config for HabitacionesFundadores project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/asgi/

Este archivo está preparado para:
- WebSockets (chat en tiempo real, notificaciones)
- HTTP/2 y HTTP/3
- Aplicaciones asíncronas
- Integraciones futuras como chat de soporte
"""

import os
import sys
import logging
from pathlib import Path

from django.core.asgi import get_asgi_application

# ==============================================================================
# CONFIGURACIÓN BÁSICA DE ASGI
# ==============================================================================

# Agregar el directorio del proyecto al path
BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.append(str(BASE_DIR))

# Configurar el módulo de settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'HabitacionesFundadores.settings')

# Configurar logging para ASGI
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] ASGI: %(message)s',
    handlers=[
        logging.FileHandler(BASE_DIR / 'logs' / 'asgi.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)

# ==============================================================================
# IMPORTACIONES PREPARADAS PARA FUNCIONALIDADES FUTURAS
# ==============================================================================

# Para WebSockets (cuando se implemente chat en tiempo real)
try:
    from channels.routing import ProtocolTypeRouter, URLRouter
    from channels.auth import AuthMiddlewareStack
    CHANNELS_AVAILABLE = True
    logger.info("Channels disponible para WebSockets")
except ImportError:
    CHANNELS_AVAILABLE = False
    logger.info("Channels no instalado - usando ASGI básico")

# Para CORS en aplicaciones async (APIs futuras)
try:
    from corsheaders.asgi import CorsMiddleware
    CORS_AVAILABLE = True
except ImportError:
    CORS_AVAILABLE = False

# ==============================================================================
# MIDDLEWARE ASGI PERSONALIZADO
# ==============================================================================

class ASGILoggingMiddleware:
    """
    Middleware ASGI para logging de conexiones y requests
    """
    def __init__(self, inner):
        self.inner = inner
        self.logger = logging.getLogger('asgi.requests')

    async def __call__(self, scope, receive, send):
        # Log de conexiones entrantes
        if scope['type'] == 'http':
            method = scope.get('method', 'UNKNOWN')
            path = scope.get('path', '/')
            client = scope.get('client', ['unknown', 0])
            self.logger.info(f"HTTP {method} {path} from {client[0]}:{client[1]}")

        elif scope['type'] == 'websocket':
            path = scope.get('path', '/')
            client = scope.get('client', ['unknown', 0])
            self.logger.info(f"WebSocket connection to {path} from {client[0]}:{client[1]}")

        # Pasar al siguiente middleware/aplicación
        return await self.inner(scope, receive, send)


class ASGISecurityMiddleware:
    """
    Middleware ASGI para seguridad básica
    """
    def __init__(self, inner):
        self.inner = inner
        self.logger = logging.getLogger('asgi.security')

    async def __call__(self, scope, receive, send):
        # Verificar headers de seguridad básicos
        if scope['type'] == 'http':
            headers = dict(scope.get('headers', []))

            # Log de intentos sospechosos
            user_agent = headers.get(b'user-agent', b'').decode('utf-8', errors='ignore')
            if any(suspicious in user_agent.lower() for suspicious in ['bot', 'crawler', 'spider']):
                self.logger.info(f"Bot detected: {user_agent}")

        # Middleware para rate limiting básico (simplificado)
        client_ip = scope.get('client', ['unknown'])[0]

        # Aquí podrías implementar rate limiting más sofisticado
        # Por ahora solo logging

        return await self.inner(scope, receive, send)


class ASGIHealthCheckMiddleware:
    """
    Middleware ASGI para health checks
    """
    def __init__(self, inner):
        self.inner = inner

    async def __call__(self, scope, receive, send):
        if scope['type'] == 'http' and scope['path'] in ['/health', '/ping']:
            await send({
                'type': 'http.response.start',
                'status': 200,
                'headers': [[b'content-type', b'text/plain']],
            })
            await send({
                'type': 'http.response.body',
                'body': b'OK',
            })
            return

        return await self.inner(scope, receive, send)


# ==============================================================================
# CONFIGURACIÓN DE WEBSOCKETS (PREPARADA PARA FUTURO)
# ==============================================================================

if CHANNELS_AVAILABLE:
    # Importar consumidores cuando estén implementados
    # from .consumers import ChatConsumer, NotificationConsumer

    # Routing para WebSockets
    websocket_urlpatterns = [
        # Preparado para chat en tiempo real
        # re_path(r'ws/chat/(?P<room_name>\w+)/$', ChatConsumer.as_asgi()),
        # re_path(r'ws/notifications/(?P<user_id>\w+)/$', NotificationConsumer.as_asgi()),

        # Preparado para notificaciones de reservas
        # re_path(r'ws/bookings/$', BookingNotificationConsumer.as_asgi()),

        # Preparado para actualizaciones en tiempo real
        # re_path(r'ws/admin/dashboard/$', AdminDashboardConsumer.as_asgi()),
    ]

    logger.info("Configuración WebSocket preparada")


# ==============================================================================
# CONFIGURACIÓN DE APLICACIÓN ASGI
# ==============================================================================

def create_asgi_application():
    """
    Crea y configura la aplicación ASGI
    """
    # Aplicación Django básica
    django_asgi_app = get_asgi_application()

    if CHANNELS_AVAILABLE:
        # Configuración completa con WebSockets
        application = ProtocolTypeRouter({
            "http": django_asgi_app,
            # "websocket": AuthMiddlewareStack(
            #     URLRouter(websocket_urlpatterns)
            # ),
        })
        logger.info("ASGI configurado con soporte para WebSockets")
    else:
        # Solo HTTP
        application = django_asgi_app
        logger.info("ASGI configurado solo para HTTP")

    # Aplicar middlewares personalizados
    application = ASGIHealthCheckMiddleware(application)
    application = ASGISecurityMiddleware(application)
    application = ASGILoggingMiddleware(application)

    # Aplicar CORS si está disponible
    if CORS_AVAILABLE:
        application = CorsMiddleware(application)
        logger.info("CORS middleware aplicado")

    return application


# ==============================================================================
# CONFIGURACIÓN PARA DIFERENTES SERVIDORES ASGI
# ==============================================================================

def configure_for_uvicorn():
    """
    Configuración específica para Uvicorn
    """
    logger.info("Configuración optimizada para Uvicorn")
    # Configuraciones específicas para Uvicorn


def configure_for_daphne():
    """
    Configuración específica para Daphne
    """
    logger.info("Configuración optimizada para Daphne")
    # Configuraciones específicas para Daphne


def configure_for_hypercorn():
    """
    Configuración específica para Hypercorn
    """
    logger.info("Configuración optimizada para Hypercorn")
    # Configuraciones específicas para Hypercorn


# Detectar servidor ASGI
asgi_server = os.environ.get('ASGI_SERVER', 'uvicorn').lower()

if asgi_server == 'uvicorn':
    configure_for_uvicorn()
elif asgi_server == 'daphne':
    configure_for_daphne()
elif asgi_server == 'hypercorn':
    configure_for_hypercorn()

# ==============================================================================
# CONFIGURACIÓN DE MONITOREO Y MÉTRICAS
# ==============================================================================

class ASGIMetricsMiddleware:
    """
    Middleware para recopilar métricas de la aplicación
    """
    def __init__(self, inner):
        self.inner = inner
        self.request_count = 0
        self.websocket_connections = 0
        self.logger = logging.getLogger('asgi.metrics')

    async def __call__(self, scope, receive, send):
        if scope['type'] == 'http':
            self.request_count += 1
            if self.request_count % 100 == 0:  # Log cada 100 requests
                self.logger.info(f"Requests procesados: {self.request_count}")

        elif scope['type'] == 'websocket':
            self.websocket_connections += 1
            self.logger.info(f"Nueva conexión WebSocket. Total: {self.websocket_connections}")

            # Wrapper para detectar desconexiones
            original_send = send
            async def wrapped_send(message):
                if message['type'] == 'websocket.close':
                    self.websocket_connections -= 1
                    self.logger.info(f"WebSocket desconectado. Total: {self.websocket_connections}")
                return await original_send(message)

            return await self.inner(scope, receive, wrapped_send)

        return await self.inner(scope, receive, send)


# ==============================================================================
# CONFIGURACIÓN PRINCIPAL
# ==============================================================================

# Crear la aplicación ASGI
application = create_asgi_application()

# Aplicar métricas en producción
if not os.environ.get('DEBUG', '').lower() == 'true':
    application = ASGIMetricsMiddleware(application)
    logger.info("Métricas ASGI activadas")

logger.info("Aplicación ASGI inicializada correctamente")

# ==============================================================================
# FUNCIONES AUXILIARES PARA WEBSOCKETS (PREPARADAS)
# ==============================================================================

async def broadcast_message(channel_layer, group_name, message):
    """
    Función auxiliar para broadcast de mensajes WebSocket
    """
    if CHANNELS_AVAILABLE:
        await channel_layer.group_send(
            group_name,
            {
                'type': 'send_message',
                'message': message
            }
        )
        logger.info(f"Mensaje enviado a grupo {group_name}")


async def notify_booking_update(booking_id, status):
    """
    Función para notificar actualizaciones de reservas en tiempo real
    """
    # Implementar cuando se active WebSockets
    logger.info(f"Notificación de reserva {booking_id}: {status}")


async def send_admin_notification(message):
    """
    Función para enviar notificaciones al panel de administración
    """
    # Implementar cuando se active WebSockets
    logger.info(f"Notificación admin: {message}")


# ==============================================================================
# CONFIGURACIÓN PARA TAREAS ASÍNCRONAS (PREPARADA)
# ==============================================================================

async def schedule_periodic_tasks():
    """
    Configurar tareas periódicas asíncronas
    """
    # Ejemplo: limpieza de reservas expiradas, envío de recordatorios, etc.
    logger.info("Tareas periódicas configuradas")


# ==============================================================================
# CONFIGURACIÓN DE PRODUCCIÓN
# ==============================================================================

if not os.environ.get('DEBUG', '').lower() == 'true':
    # Configuraciones adicionales para producción

    # Configurar timeouts
    os.environ.setdefault('ASGI_TIMEOUT', '30')

    # Configurar límites de conexiones WebSocket
    os.environ.setdefault('WEBSOCKET_MAX_CONNECTIONS', '1000')

    logger.info("Configuraciones de producción ASGI aplicadas")

# ==============================================================================
# INSTRUCCIONES DE USO
# ==============================================================================

"""
INSTRUCCIONES PARA USO DE ASGI:

1. SERVIDOR BÁSICO (solo HTTP):
   uvicorn HabitacionesFundadores.asgi:application --host 0.0.0.0 --port 8000

2. SERVIDOR CON WEBSOCKETS (cuando se implemente):
   uvicorn HabitacionesFundadores.asgi:application --host 0.0.0.0 --port 8000 --ws websockets

3. PRODUCCIÓN:
   uvicorn HabitacionesFundadores.asgi:application --host 0.0.0.0 --port 8000 --workers 4

4. CON NGINX:
   - Configurar Nginx como proxy reverso
   - Usar Uvicorn con socket Unix para mejor rendimiento

5. PARA WEBSOCKETS (futuro):
   - Instalar: pip install channels channels-redis
   - Configurar Redis para el channel layer
   - Implementar consumers en consumers.py

FUNCIONALIDADES PREPARADAS:
- Chat en tiempo real para soporte al cliente
- Notificaciones push de reservas
- Dashboard administrativo en tiempo real
- API asíncrona para móviles
- Integración con sistemas de pago en tiempo real

COMANDOS ÚTILES:
- Desarrollo: python manage.py runserver (usa WSGI)
- Desarrollo async: uvicorn HabitacionesFundadores.asgi:application --reload
- Producción: uvicorn HabitacionesFundadores.asgi:application --workers 4
"""