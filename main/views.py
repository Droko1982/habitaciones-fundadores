"""
Vistas para la aplicación main
Siguiendo principios SOLID: Single Responsibility Principle
ACTUALIZADO: Con soporte completo para imágenes de habitaciones
"""
from django.views.generic import TemplateView
from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
import os
from django.conf import settings


def check_room_images(room_id):
    """
    Función auxiliar para verificar si existen imágenes de una habitación
    """
    images = []
    image_extensions = ['.jpg', '.jpeg', '.png', '.webp']

    # Patrones de nombres de archivos para cada habitación
    # ACTUALIZADO: _2 primero como imagen principal por solicitud del cliente
    patterns = [
        f'habitacion{room_id}_2',     # Imagen principal (antes adicional 2)
        f'habitacion{room_id}_main',  # Imagen adicional 1 (antes principal)
        f'habitacion{room_id}_1',     # Imagen adicional 2
        f'habitacion{room_id}_3',     # Imagen adicional 3
    ]

    for pattern in patterns:
        for ext in image_extensions:
            # Verificar si el archivo existe
            if settings.DEBUG:
                # En desarrollo, verificar en la carpeta static
                dev_path = os.path.join(settings.BASE_DIR, 'static', 'images', 'rooms', f'{pattern}{ext}')
                if os.path.exists(dev_path):
                    images.append({
                        'url': f'images/rooms/{pattern}{ext}',
                        'alt': f'Habitación {room_id} - Imagen {len(images) + 1}',
                        'is_main': len(images) == 0,  # Primera imagen es la principal
                        'order': len(images)
                    })
                    break
            else:
                # En producción, verificar en STATIC_ROOT
                if settings.STATIC_ROOT:
                    file_path = os.path.join(settings.STATIC_ROOT, 'images', 'rooms', f'{pattern}{ext}')
                    if os.path.exists(file_path):
                        images.append({
                            'url': f'images/rooms/{pattern}{ext}',
                            'alt': f'Habitación {room_id} - Imagen {len(images) + 1}',
                            'is_main': len(images) == 0,
                            'order': len(images)
                        })
                        break

    return images


class BaseView(TemplateView):
    """
    Vista base que proporciona contexto común para todas las páginas
    """
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.update({
            'site_name': 'Habitaciones Fundadores',
            'contact_info': {
                # ACTUALIZADO: Múltiples números de WhatsApp
                'whatsapp': '+57 311 311 1669',  # Número principal (mantener para compatibilidad)
                'whatsapp_numbers': [  # NUEVO: Lista de números
                    {
                        'number': '+57 311 311 1669',
                        'display': '+57 311 311 1669',
                        'clean': '573113111669',
                        'is_primary': True,
                        'label': 'WhatsApp Principal'
                    },
                    {
                        'number': '+57 321 942 7466',
                        'display': '+57 321 942 7466',
                        'clean': '573219427466',
                        'is_primary': False,
                        'label': 'WhatsApp Secundario'
                    }
                ],
                'email': 'morisee@hotmail.com',
                'facebook': 'https://www.facebook.com/conversational.english.1?locale=es_LA',
                'instagram': 'https://www.instagram.com/habitaciones_fundadores/',

                # NUEVA INFORMACIÓN DE UBICACIÓN DETALLADA
                'location': {
                    'address': 'Calle 15 Numero 2 Norte 15, Fundadores',
                    'city': 'Armenia, Quindío',
                    'country': 'Colombia',
                    'postal_code': '630001',
                    'neighborhood': 'Fundadores',
                    'coordinates': {
                        'latitude': 4.546490380615081,
                        'longitude': -75.66270212864315,
                        'coords_string': '4.546490380615081,-75.66270212864315',
                        'google_place_id': 'ChIJj4uI7Au8O44R8XQVpK9Y8sU'  # Placeholder
                    },
                    'maps': {
                        'google_maps': 'https://www.google.com/maps?q=4.546490380615081,-75.66270212864315',
                        'google_directions': 'https://www.google.com/maps/dir//4.546490380615081,-75.66270212864315',
                        'google_place': 'https://www.google.com/maps/place/4°32\'47.4"N+75°39\'45.7"W/@4.546490380615081,-75.66270212864315,17z',
                        'waze': 'https://waze.com/ul?q=4.546490380615081,-75.66270212864315',
                        'apple_maps': 'https://maps.apple.com/?q=4.546490380615081,-75.66270212864315',
                        'share_whatsapp': 'https://api.whatsapp.com/send?text=🏨%20Habitaciones%20Fundadores%20-%20Ubicación:%20https://www.google.com/maps?q=4.546490380615081,-75.66270212864315',
                        'google_embed': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.789!2d-75.66270212864315!3d4.546490380615081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e38f4f4b9b4b4b5%3A0x1f4b8b9b4b4b4b4b!2sArmenia%2C%20Quindío!5e0!3m2!1ses!2sco!4v1692000000000!5m2!1ses!2sco'
                    },
                    'nearby_places': [
                        {
                            'name': 'Aeropuerto El Edén',
                            'distance': '20 min',
                            'distance_km': '15 km',
                            'type': 'airport',
                            'icon': 'fas fa-plane',
                            'description': 'Aeropuerto Internacional El Edén'
                        },
                        {
                            'name': 'Portal del Quindío',
                            'distance': '5 min',
                            'distance_km': '2 km',
                            'type': 'shopping',
                            'icon': 'fas fa-shopping-cart',
                            'description': 'Centro comercial principal'
                        },
                        {
                            'name': 'Catedral de Armenia',
                            'distance': '8 min',
                            'distance_km': '2.5 km',
                            'type': 'landmark',
                            'icon': 'fas fa-church',
                            'description': 'Catedral principal de la ciudad'
                        },
                        {
                            'name': 'Parque de la Vida',
                            'distance': '15 min',
                            'distance_km': '4 km',
                            'type': 'park',
                            'icon': 'fas fa-tree',
                            'description': 'Principal parque recreativo'
                        },
                        {
                            'name': 'Universidad del Quindío',
                            'distance': '12 min',
                            'distance_km': '3.5 km',
                            'type': 'education',
                            'icon': 'fas fa-graduation-cap',
                            'description': 'Universidad pública regional'
                        },
                        {
                            'name': 'Terminal de Transporte',
                            'distance': '15 min',
                            'distance_km': '4.5 km',
                            'type': 'transport',
                            'icon': 'fas fa-bus',
                            'description': 'Terminal de buses intermunicipal'
                        },
                        {
                            'name': 'Parque del Café',
                            'distance': '30 min',
                            'distance_km': '25 km',
                            'type': 'attraction',
                            'icon': 'fas fa-coffee',
                            'description': 'Parque temático del café'
                        },
                        {
                            'name': 'Valle del Cocora',
                            'distance': '45 min',
                            'distance_km': '35 km',
                            'type': 'nature',
                            'icon': 'fas fa-mountain',
                            'description': 'Valle de las palmas de cera'
                        },
                        {
                            'name': 'Centro Histórico',
                            'distance': '10 min',
                            'distance_km': '3 km',
                            'type': 'cultural',
                            'icon': 'fas fa-landmark',
                            'description': 'Centro histórico de Armenia'
                        }
                    ],
                    'transportation': {
                        'taxi': 'Disponible 24/7',
                        'uber': 'Servicio disponible',
                        'bus': 'Transporte público cercano',
                        'parking': 'Parqueadero privado gratuito'
                    }
                }
            }
        })
        return context


class HomeView(BaseView):
    """
    Vista principal - Página de inicio
    """
    template_name = 'main/home.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.update({
            'page_title': 'Inicio',
            'hero_title': 'Bienvenido a Habitaciones Fundadores',
            'hero_subtitle': 'Tu hogar temporal en el corazón de la ciudad',
        })
        return context


class RoomsView(BaseView):
    """
    Vista de habitaciones disponibles - ACTUALIZADA CON SOPORTE PARA IMÁGENES Y JSON_SCRIPT
    """
    template_name = 'main/rooms.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)

        # Datos base de las habitaciones - PRECIOS ACTUALIZADOS 2025
        # Amenidades comunes a todas: TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis
        rooms_data = [
            {
                'id': 1,
                'name': 'Habitación 1',
                'description': 'Habitación cómoda y acogedora para tu estadía',
                'price': 95000,  # $95.000
                'features': ['Baño Privado Externo', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño privado fuera de la habitación, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
            },
            {
                'id': 2,
                'name': 'Habitación 2',
                'description': 'Excelente opción con todas las comodidades básicas',
                'price': 85000,  # $85.000
                'features': ['Baño Compartido', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño compartido, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
            },
            {
                'id': 3,
                'name': 'Habitación 3',
                'description': 'Opción cómoda para tu estadía en Armenia',
                'price': 80000,  # $80.000
                'features': ['Baño Compartido', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño compartido, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
            },
            {
                'id': 4,
                'name': 'Habitación 4',
                'description': 'Habitación premium con baño privado y hermoso balcón',
                'price': 120000,  # $120.000
                'features': ['Baño Privado', 'Balcón', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño privado, Balcón, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
            },
            {
                'id': 5,
                'name': 'Habitación 5',
                'description': 'Habitación superior con baño privado para mayor privacidad',
                'price': 105000,  # $105.000
                'features': ['Baño Privado', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño privado, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
            }
        ]

        # Agregar imágenes a cada habitación
        for room in rooms_data:
            room['images'] = check_room_images(room['id'])
            room['has_images'] = len(room['images']) > 0
            room['main_image'] = room['images'][0] if room['has_images'] else None

        # PREPARAR DATOS PARA JAVASCRIPT (json_script)
        rooms_js_data = {}
        for room in rooms_data:
            rooms_js_data[room['id']] = {
                'name': room['name'],
                'has_images': room['has_images'],
                'images': room['images']  # Ya incluye url, alt, is_main, order
            }

        context.update({
            'page_title': 'Habitaciones',
            'rooms': rooms_data,
            'rooms_data': rooms_js_data,  # NUEVO: Datos para JavaScript
        })
        return context


class InfoView(BaseView):
    """
    Vista de información sobre el establecimiento
    """
    template_name = 'main/info.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.update({
            'page_title': 'Información',
            'location': {
                'address': 'Calle 15 Numero 2 Norte 15, Fundadores',
                'city': 'Armenia, Quindío',
                'description': 'Ubicado en el corazón de Armenia, cerca de los principales sitios de interés.'
            },
            'policies': {
                'allowed': [
                    'Mascotas pequeñas (previa consulta)',
                    'Fumadores en zonas designadas',
                    'Huéspedes adicionales',
                    'Cocinar en habitaciones con cocina'
                ],
                'not_allowed': [
                    'Fiestas o eventos ruidosos',
                    'Fumar en habitaciones',
                    'Mascotas grandes sin autorización',
                    'Actividades ilegales'
                ]
            },
            'check_times': {
                'check_in': '3:00 PM',
                'check_out': '12:00 PM',
                'reception': '24 horas'
            },
            'payment_methods': [
                'Efectivo',
                'Transferencia bancaria',
                'Tarjeta de crédito/débito',
                'PSE',
                'Nequi',
                'Daviplata'
            ],
            'languages': [
                'Español (nativo)',
                'Inglés (básico)',
                'Personal multilingüe disponible'
            ]
        })
        return context


class ContactView(BaseView):
    """
    Vista de contacto y formulario MEJORADA - HABITACIONES ESPECÍFICAS (SIMPLIFICADAS)
    """
    template_name = 'main/contact.html'

    def get_available_rooms(self):
        """
        Devuelve las 5 habitaciones específicas disponibles (SIMPLIFICADAS)
        En una implementación real, esto vendría de la base de datos
        """
        # Amenidades comunes: TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis
        rooms = [
            # HABITACIÓN 1 - PRECIOS ACTUALIZADOS 2025
            {
                'id': 'H001',
                'number': 'Habitación 1',
                'name': 'Habitación 1',
                'type': 'Estándar',
                'price': 95000,  # $95.000
                'features': ['Baño Privado Externo', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño privado fuera de la habitación, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
                'available': True,
                'floor': 1,
                'capacity': 2,
                'size_m2': 20,
                'bed_type': 'Cama doble',
                'bathroom': 'Privado fuera de la habitación'
            },

            # HABITACIÓN 2
            {
                'id': 'H002',
                'number': 'Habitación 2',
                'name': 'Habitación 2',
                'type': 'Estándar',
                'price': 85000,  # $85.000
                'features': ['Baño Compartido', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño compartido, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
                'available': True,
                'floor': 1,
                'capacity': 2,
                'size_m2': 18,
                'bed_type': 'Cama doble',
                'bathroom': 'Compartido'
            },

            # HABITACIÓN 3
            {
                'id': 'H003',
                'number': 'Habitación 3',
                'name': 'Habitación 3',
                'type': 'Económica',
                'price': 80000,  # $80.000
                'features': ['Baño Compartido', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño compartido, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
                'available': True,
                'floor': 1,
                'capacity': 2,
                'size_m2': 16,
                'bed_type': 'Cama doble',
                'bathroom': 'Compartido'
            },

            # HABITACIÓN 4
            {
                'id': 'H004',
                'number': 'Habitación 4',
                'name': 'Habitación 4',
                'type': 'Premium',
                'price': 120000,  # $120.000
                'features': ['Baño Privado', 'Balcón', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño privado, Balcón, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
                'available': True,
                'floor': 2,
                'capacity': 2,
                'size_m2': 25,
                'bed_type': 'Cama Queen',
                'bathroom': 'Privado con balcón'
            },

            # HABITACIÓN 5
            {
                'id': 'H005',
                'number': 'Habitación 5',
                'name': 'Habitación 5',
                'type': 'Superior',
                'price': 105000,  # $105.000
                'features': ['Baño Privado', 'TV', 'Escritorio', 'Silla', 'Closet', 'Mesa de Noche', 'WiFi Gratis'],
                'features_text': 'Baño privado, TV, Escritorio, Silla, Closet, Mesa de Noche, WiFi Gratis',
                'available': True,
                'floor': 2,
                'capacity': 2,
                'size_m2': 22,
                'bed_type': 'Cama Queen',
                'bathroom': 'Privado'
            }
        ]

        # Agregar imágenes a cada habitación para el formulario
        for room in rooms:
            room_id = int(room['id'][-1])  # Extraer número del ID (H001 -> 1)
            room['images'] = check_room_images(room_id)
            room['has_images'] = len(room['images']) > 0

        return rooms

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.update({
            'page_title': 'Contacto',
            'available_rooms': self.get_available_rooms(),
        })
        return context

    @method_decorator(csrf_exempt)
    def post(self, request, *args, **kwargs):
        """
        Maneja el envío del formulario de contacto MEJORADO
        """
        # Obtener datos del formulario
        form_data = {
            'nombre': request.POST.get('nombre'),
            'cedula': request.POST.get('cedula'),
            'email': request.POST.get('email'),
            'telefono': request.POST.get('telefono'),
            'fecha_llegada': request.POST.get('fecha_llegada'),
            'fecha_salida': request.POST.get('fecha_salida'),
            'habitacion': request.POST.get('habitacion'),
            'huespedes': request.POST.get('huespedes'),
            'mensaje': request.POST.get('mensaje'),
        }

        # Validación básica
        required_fields = ['nombre', 'cedula', 'email', 'habitacion']
        missing_fields = [field for field in required_fields if not form_data.get(field)]

        if missing_fields:
            return JsonResponse({
                'status': 'error',
                'message': f'Campos requeridos faltantes: {", ".join(missing_fields)}'
            }, status=400)

        # Obtener información de la habitación seleccionada
        selected_room = None
        for room in self.get_available_rooms():
            if room['id'] == form_data['habitacion']:
                selected_room = room
                break

        # En una implementación real, aquí guardarías en la base de datos
        # y/o enviarías un email de confirmación

        # Simular procesamiento exitoso
        return JsonResponse({
            'status': 'success',
            'message': f'Solicitud de reserva recibida para {selected_room["name"] if selected_room else "habitación"}. Te contactaremos pronto.',
            'reservation_data': {
                'guest_name': form_data['nombre'],
                'guest_id': form_data['cedula'],
                'guest_email': form_data['email'],
                'guest_phone': form_data['telefono'],
                'room': selected_room if selected_room else None,
                'dates': {
                    'checkin': form_data['fecha_llegada'],
                    'checkout': form_data['fecha_salida']
                },
                'guests': form_data['huespedes'],
                'message': form_data['mensaje'],
                'submitted_at': str(__import__('datetime').datetime.now())
            }
        })


# Función auxiliar para obtener habitaciones (para usar en otras vistas si es necesario)
def get_room_by_id(room_id):
    """
    Obtiene una habitación específica por su ID
    """
    rooms = ContactView().get_available_rooms()
    for room in rooms:
        if room['id'] == room_id:
            return room
    return None


def get_rooms_by_type(room_type):
    """
    Obtiene habitaciones por tipo
    """
    rooms = ContactView().get_available_rooms()
    return [room for room in rooms if room['type'].lower() == room_type.lower()]


def get_available_rooms_summary():
    """
    Obtiene un resumen de habitaciones disponibles
    """
    rooms = ContactView().get_available_rooms()
    summary = {}

    for room in rooms:
        room_type = room['type']
        if room_type not in summary:
            summary[room_type] = {
                'count': 0,
                'min_price': float('inf'),
                'max_price': 0,
                'rooms': []
            }

        summary[room_type]['count'] += 1
        summary[room_type]['min_price'] = min(summary[room_type]['min_price'], room['price'])
        summary[room_type]['max_price'] = max(summary[room_type]['max_price'], room['price'])
        summary[room_type]['rooms'].append(room)

    return summary


# Funciones auxiliares para manejo de imágenes (NUEVAS)
def get_room_gallery_data(room_id):
    """
    Obtiene datos completos de la galería de una habitación
    """
    images = check_room_images(room_id)

    gallery_data = {
        'room_id': room_id,
        'total_images': len(images),
        'has_images': len(images) > 0,
        'images': images,
        'main_image': images[0] if images else None,
        'additional_images': images[1:] if len(images) > 1 else []
    }

    return gallery_data


def preload_room_images():
    """
    Función para precargar todas las imágenes disponibles (útil para caché)
    """
    all_images = {}
    for room_id in range(1, 6):  # Habitaciones 1-5
        all_images[f'habitacion_{room_id}'] = check_room_images(room_id)

    return all_images


# FUNCIONES ÚTILES PARA MAPS (OPCIONALES)
def get_location_info():
    """
    Devuelve información completa de ubicación
    """
    base_view = BaseView()
    context = base_view.get_context_data()
    return context['contact_info']['location']


def get_maps_urls():
    """
    Devuelve todas las URLs de mapas disponibles
    """
    location_info = get_location_info()
    return location_info['maps']


def get_nearby_places():
    """
    Devuelve lugares cercanos ordenados por distancia
    """
    location_info = get_location_info()
    places = location_info['nearby_places']

    # Ordenar por distancia (convertir minutos a número)
    def extract_minutes(distance_str):
        try:
            return int(distance_str.split(' ')[0])
        except:
            return 999

    return sorted(places, key=lambda x: extract_minutes(x['distance']))


def generate_directions_message(destination='Habitaciones Fundadores'):
    """
    Genera mensaje de direcciones para WhatsApp
    """
    location_info = get_location_info()
    coords = location_info['coordinates']['coords_string']
    address = location_info['address']

    message = f"🏨 *{destination}*\n\n"
    message += f"📍 {address}\n"
    message += f"📍 {location_info['city']}, {location_info['country']}\n\n"
    message += f"🗺️ Google Maps: {location_info['maps']['google_maps']}\n"
    message += f"🚗 Waze: {location_info['maps']['waze']}\n"
    message += f"🍎 Apple Maps: {location_info['maps']['apple_maps']}\n\n"
    message += "¡Te esperamos! 🏨"

    return message


# Funciones de utilidad adicionales
def format_colombian_price(price):
    """
    Formatea precios en pesos colombianos
    """
    return f"${price:,.0f} COP".replace(',', '.')


def calculate_nights(checkin_date, checkout_date):
    """
    Calcula número de noches entre fechas
    """
    try:
        from datetime import datetime
        checkin = datetime.strptime(checkin_date, '%Y-%m-%d')
        checkout = datetime.strptime(checkout_date, '%Y-%m-%d')
        return (checkout - checkin).days
    except:
        return 0


def calculate_total_cost(room_id, checkin_date, checkout_date):
    """
    Calcula costo total de estadía
    """
    room = get_room_by_id(room_id)
    if not room:
        return 0

    nights = calculate_nights(checkin_date, checkout_date)
    return room['price'] * nights if nights > 0 else 0