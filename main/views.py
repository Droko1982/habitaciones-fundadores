"""
Vistas para la aplicación main
Siguiendo principios SOLID: Single Responsibility Principle
"""
from django.views.generic import TemplateView
from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator


class BaseView(TemplateView):
    """
    Vista base que proporciona contexto común para todas las páginas
    """
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.update({
            'site_name': 'Habitaciones Fundadores',
            'contact_info': {
                'whatsapp': '+57 300 123 4567',
                'email': 'info@Habitaciones-fundadores.com',
                'facebook': 'https://facebook.com/Habitaciones-fundadores',
                'instagram': 'https://instagram.com/Habitaciones_fundadores',

                # NUEVA INFORMACIÓN DE UBICACIÓN DETALLADA
                'location': {
                    'address': 'Calle Principal #123, Fundadores',
                    'city': 'Armenia, Quindío',
                    'country': 'Colombia',
                    'postal_code': '630001',
                    'neighborhood': 'Fundadores',
                    'coordinates': {
                        'latitude': 4.5339,
                        'longitude': -75.6811,
                        'coords_string': '4.5339,-75.6811',
                        'google_place_id': 'ChIJj4uI7Au8O44R8XQVpK9Y8sU'  # Placeholder
                    },
                    'maps': {
                        'google_maps': 'https://www.google.com/maps?q=4.5339,-75.6811',
                        'google_directions': 'https://www.google.com/maps/dir//4.5339,-75.6811',
                        'google_place': 'https://www.google.com/maps/place/4°32\'02.0"N+75°40\'52.0"W/@4.5339,-75.6811,17z',
                        'waze': 'https://waze.com/ul?q=4.5339,-75.6811',
                        'apple_maps': 'https://maps.apple.com/?q=4.5339,-75.6811',
                        'share_whatsapp': 'https://api.whatsapp.com/send?text=📍%20Habitaciones%20Fundadores%20-%20Ubicación:%20https://www.google.com/maps?q=4.5339,-75.6811',
                        'google_embed': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.8266967756855!2d-75.68609682525833!3d4.533933142950436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e38f4f4b9b4b4b5%3A0x1f4b8b9b4b4b4b4b!2sArmenia%2C%20Quind%C3%ADo!5e0!3m2!1ses!2sco!4v1692000000000!5m2!1ses!2sco'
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
                            'name': 'Estación del Cable',
                            'distance': '10 min',
                            'distance_km': '3 km',
                            'type': 'transport',
                            'icon': 'fas fa-mountain',
                            'description': 'Estación del teleférico'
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
    Vista de habitaciones disponibles - SIN IMÁGENES (listo para agregar después)
    """
    template_name = 'main/rooms.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.update({
            'page_title': 'Habitaciones',
            'rooms': [
                {
                    'id': 1,
                    'name': 'Habitación Individual',
                    'description': 'Cómoda habitación para una persona con todas las comodidades básicas',
                    'price': 80000,
                    'features': ['Wi-Fi gratuito', 'Aire acondicionado', 'TV por cable', 'Escritorio'],
                    # Preparado para imágenes futuras - por ahora comentado
                    # 'images': ['images/rooms/individual_1.jpg', 'images/rooms/individual_2.jpg'],
                    # 'main_image': 'images/rooms/individual_main.jpg'
                },
                {
                    'id': 2,
                    'name': 'Habitación Doble',
                    'description': 'Perfecta para parejas o dos personas con espacio adicional',
                    'price': 120000,
                    'features': ['Wi-Fi gratuito', 'Aire acondicionado', 'TV por cable', 'Minibar', 'Balcón privado'],
                    # 'images': ['images/rooms/doble_1.jpg', 'images/rooms/doble_2.jpg'],
                    # 'main_image': 'images/rooms/doble_main.jpg'
                },
                {
                    'id': 3,
                    'name': 'Suite Familiar',
                    'description': 'Amplio espacio para toda la familia con cocina equipada',
                    'price': 180000,
                    'features': ['Wi-Fi gratuito', 'Aire acondicionado', 'TV por cable', 'Minibar', 'Cocina completa', 'Sala de estar'],
                    # 'images': ['images/rooms/suite_1.jpg', 'images/rooms/suite_2.jpg'],
                    # 'main_image': 'images/rooms/suite_main.jpg'
                },
                {
                    'id': 4,
                    'name': 'Habitación Superior',
                    'description': 'Habitación premium con vistas panorámicas y amenidades exclusivas',
                    'price': 150000,
                    'features': ['Wi-Fi gratuito', 'Aire acondicionado', 'TV Smart', 'Minibar', 'Vista panorámica', 'Cafetera', 'Caja fuerte'],
                    # 'images': ['images/rooms/superior_1.jpg', 'images/rooms/superior_2.jpg'],
                    # 'main_image': 'images/rooms/superior_main.jpg'
                },
                {
                    'id': 5,
                    'name': 'Estudio Ejecutivo',
                    'description': 'Ideal para viajeros de negocios con área de trabajo dedicada',
                    'price': 140000,
                    'features': ['Wi-Fi de alta velocidad', 'Aire acondicionado', 'TV Smart', 'Escritorio ejecutivo', 'Impresora', 'Minibar', 'Zona de trabajo'],
                    # 'images': ['images/rooms/ejecutivo_1.jpg', 'images/rooms/ejecutivo_2.jpg'],
                    # 'main_image': 'images/rooms/ejecutivo_main.jpg'
                }
            ]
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
            'services': [
                'Recepción 24 horas',
                'Wi-Fi gratuito',
                'Servicio de limpieza',
                'Aire acondicionado',
                'Televisión por cable',
                'Parqueadero privado'
            ],
            'location': {
                'address': 'Calle Principal #123, Fundadores',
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
    Vista de contacto y formulario MEJORADA
    """
    template_name = 'main/contact.html'

    def get_available_rooms(self):
        """
        Devuelve las habitaciones específicas disponibles
        En una implementación real, esto vendría de la base de datos
        """
        return [
            # HABITACIONES INDIVIDUALES
            {
                'id': 'R101',
                'number': 'Habitación 101',
                'name': 'Individual Superior',
                'type': 'Individual',
                'price': 85000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV', 'Escritorio', 'Vista jardín'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV, Escritorio, Vista jardín',
                'available': True,
                'floor': 1,
                'capacity': 1,
                'size_m2': 20,
                'bed_type': 'Cama sencilla'
            },
            {
                'id': 'R102',
                'number': 'Habitación 102',
                'name': 'Individual Estándar',
                'type': 'Individual',
                'price': 75000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV',
                'available': True,
                'floor': 1,
                'capacity': 1,
                'size_m2': 18,
                'bed_type': 'Cama sencilla'
            },

            # HABITACIONES DOBLES
            {
                'id': 'R201',
                'number': 'Habitación 201',
                'name': 'Doble Deluxe',
                'type': 'Doble',
                'price': 130000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV', 'Minibar', 'Balcón'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV, Minibar, Balcón',
                'available': True,
                'floor': 2,
                'capacity': 2,
                'size_m2': 25,
                'bed_type': 'Cama doble'
            },
            {
                'id': 'R202',
                'number': 'Habitación 202',
                'name': 'Doble Estándar',
                'type': 'Doble',
                'price': 115000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV', 'Minibar'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV, Minibar',
                'available': True,
                'floor': 2,
                'capacity': 2,
                'size_m2': 22,
                'bed_type': 'Cama doble'
            },
            {
                'id': 'R203',
                'number': 'Habitación 203',
                'name': 'Doble Vista Jardín',
                'type': 'Doble',
                'price': 125000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV', 'Minibar', 'Vista jardín'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV, Minibar, Vista jardín',
                'available': True,
                'floor': 2,
                'capacity': 2,
                'size_m2': 24,
                'bed_type': 'Cama doble'
            },

            # HABITACIONES SUPERIORES
            {
                'id': 'R301',
                'number': 'Habitación 301',
                'name': 'Superior Premium',
                'type': 'Superior',
                'price': 160000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV Smart', 'Minibar', 'Vista panorámica', 'Cafetera', 'Caja fuerte'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV Smart, Minibar, Vista panorámica, Cafetera, Caja fuerte',
                'available': True,
                'floor': 3,
                'capacity': 2,
                'size_m2': 30,
                'bed_type': 'Cama Queen'
            },
            {
                'id': 'R302',
                'number': 'Habitación 302',
                'name': 'Superior Estándar',
                'type': 'Superior',
                'price': 145000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV Smart', 'Minibar', 'Vista ciudad'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV Smart, Minibar, Vista ciudad',
                'available': True,
                'floor': 3,
                'capacity': 2,
                'size_m2': 28,
                'bed_type': 'Cama Queen'
            },

            # ESTUDIOS EJECUTIVOS
            {
                'id': 'R401',
                'number': 'Habitación 401',
                'name': 'Estudio Ejecutivo Premium',
                'type': 'Ejecutivo',
                'price': 155000,
                'features': ['Wi-Fi alta velocidad', 'Aire acondicionado', 'TV Smart', 'Escritorio ejecutivo', 'Impresora', 'Minibar', 'Zona de trabajo', 'Vista panorámica'],
                'features_text': 'Wi-Fi alta velocidad, Aire acondicionado, TV Smart, Escritorio ejecutivo, Impresora, Minibar, Zona de trabajo, Vista panorámica',
                'available': True,
                'floor': 4,
                'capacity': 2,
                'size_m2': 32,
                'bed_type': 'Cama Queen'
            },
            {
                'id': 'R402',
                'number': 'Habitación 402',
                'name': 'Estudio Ejecutivo Estándar',
                'type': 'Ejecutivo',
                'price': 140000,
                'features': ['Wi-Fi alta velocidad', 'Aire acondicionado', 'TV Smart', 'Escritorio ejecutivo', 'Minibar', 'Zona de trabajo'],
                'features_text': 'Wi-Fi alta velocidad, Aire acondicionado, TV Smart, Escritorio ejecutivo, Minibar, Zona de trabajo',
                'available': True,
                'floor': 4,
                'capacity': 2,
                'size_m2': 30,
                'bed_type': 'Cama Queen'
            },

            # SUITES FAMILIARES
            {
                'id': 'R501',
                'number': 'Habitación 501',
                'name': 'Suite Familiar Premium',
                'type': 'Suite',
                'price': 200000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV Smart', 'Minibar', 'Cocina completa', 'Sala de estar', 'Balcón', 'Vista panorámica'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV Smart, Minibar, Cocina completa, Sala de estar, Balcón, Vista panorámica',
                'available': True,
                'floor': 5,
                'capacity': 4,
                'size_m2': 45,
                'bed_type': 'Cama King + Sofá cama'
            },
            {
                'id': 'R502',
                'number': 'Habitación 502',
                'name': 'Suite Familiar Estándar',
                'type': 'Suite',
                'price': 175000,
                'features': ['Wi-Fi', 'Aire acondicionado', 'TV Smart', 'Minibar', 'Cocina completa', 'Sala de estar'],
                'features_text': 'Wi-Fi, Aire acondicionado, TV Smart, Minibar, Cocina completa, Sala de estar',
                'available': True,
                'floor': 5,
                'capacity': 4,
                'size_m2': 40,
                'bed_type': 'Cama King + Sofá cama'
            },
            {
                'id': 'R503',
                'number': 'Habitación 503',
                'name': 'Suite Ejecutiva Familiar',
                'type': 'Suite',
                'price': 220000,
                'features': ['Wi-Fi alta velocidad', 'Aire acondicionado', 'TV Smart', 'Minibar', 'Cocina completa', 'Sala de estar', 'Escritorio', 'Vista ciudad', 'Balcón'],
                'features_text': 'Wi-Fi alta velocidad, Aire acondicionado, TV Smart, Minibar, Cocina completa, Sala de estar, Escritorio, Vista ciudad, Balcón',
                'available': True,
                'floor': 5,
                'capacity': 4,
                'size_m2': 50,
                'bed_type': 'Cama King + Sofá cama'
            }
        ]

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


# FUNCIÓN PARA AGREGAR IMÁGENES CUANDO ESTÉN DISPONIBLES
def add_room_images():
    """
    Función helper para agregar imágenes cuando estén disponibles.
    Simplemente descomenta las líneas de imágenes en get_context_data arriba
    y agrega los archivos a static/images/rooms/

    Estructura esperada:
    static/images/rooms/
    ├── individual_main.jpg
    ├── individual_1.jpg
    ├── individual_2.jpg
    ├── doble_main.jpg
    ├── doble_1.jpg
    ├── doble_2.jpg
    ├── suite_main.jpg
    ├── suite_1.jpg
    ├── suite_2.jpg
    ├── superior_main.jpg
    ├── superior_1.jpg
    ├── superior_2.jpg
    ├── ejecutivo_main.jpg
    ├── ejecutivo_1.jpg
    └── ejecutivo_2.jpg
    """
    pass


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

    message = f"📍 *{destination}*\n\n"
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