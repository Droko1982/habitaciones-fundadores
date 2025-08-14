"""
URLs para la aplicación main de Habitaciones Fundadores
"""
from django.urls import path, re_path
from django.views.generic import RedirectView
from django.shortcuts import redirect
from . import views

app_name = 'main'

# URLs principales de la aplicación
urlpatterns = [
    # Página principal
    path('', views.HomeView.as_view(), name='home'),

    # Páginas principales
    path('habitaciones/', views.RoomsView.as_view(), name='rooms'),
    path('informacion/', views.InfoView.as_view(), name='info'),
    path('contacto/', views.ContactView.as_view(), name='contact'),

    # URLs alternativas para SEO (redireccionan a las principales)
    path('rooms/', RedirectView.as_view(pattern_name='main:rooms', permanent=True)),
    path('information/', RedirectView.as_view(pattern_name='main:info', permanent=True)),
    path('info/', RedirectView.as_view(pattern_name='main:info', permanent=True)),
    path('contact/', RedirectView.as_view(pattern_name='main:contact', permanent=True)),
    path('contactus/', RedirectView.as_view(pattern_name='main:contact', permanent=True)),
    path('contact-us/', RedirectView.as_view(pattern_name='main:contact', permanent=True)),

    # URLs en inglés que redirigen a las páginas en español
    path('about/', RedirectView.as_view(pattern_name='main:info', permanent=True)),
    path('about-us/', RedirectView.as_view(pattern_name='main:info', permanent=True)),
    path('home/', RedirectView.as_view(pattern_name='main:home', permanent=True)),
    path('index/', RedirectView.as_view(pattern_name='main:home', permanent=True)),

    # URLs de reservas (preparación para funcionalidad futura)
    # path('reservar/', views.BookingView.as_view(), name='booking'),
    # path('reservar/<str:room_id>/', views.BookingDetailView.as_view(), name='booking_detail'),
    # path('confirmacion/', views.BookingConfirmationView.as_view(), name='booking_confirmation'),

    # APIs internas para AJAX (formularios, disponibilidad, etc.)
    # path('api/room-availability/', views.RoomAvailabilityView.as_view(), name='room_availability'),
    # path('api/contact-form/', views.ContactFormAPIView.as_view(), name='contact_form_api'),
    # path('api/room-details/<str:room_id>/', views.RoomDetailsAPIView.as_view(), name='room_details_api'),

    # URLs para contenido específico (preparación futura)
    # path('habitaciones/<slug:room_slug>/', views.RoomDetailView.as_view(), name='room_detail'),
    # path('ofertas/', views.OffersView.as_view(), name='offers'),
    # path('galeria/', views.GalleryView.as_view(), name='gallery'),
    # path('testimonios/', views.TestimonialsView.as_view(), name='testimonials'),

    # URLs para documentos legales (preparación futura)
    # path('terminos/', views.TermsView.as_view(), name='terms'),
    # path('privacidad/', views.PrivacyView.as_view(), name='privacy'),
    # path('cancelaciones/', views.CancellationPolicyView.as_view(), name='cancellation_policy'),
]

# URLs adicionales para mejorar SEO y usabilidad
seo_patterns = [
    # Variaciones comunes de búsqueda
    path('hotel-armenia/', RedirectView.as_view(pattern_name='main:home', permanent=True)),
    path('hospedaje-armenia/', RedirectView.as_view(pattern_name='main:home', permanent=True)),
    path('alojamiento-quindio/', RedirectView.as_view(pattern_name='main:home', permanent=True)),
    path('hotel-fundadores/', RedirectView.as_view(pattern_name='main:home', permanent=True)),
    path('estadias-cortas/', RedirectView.as_view(pattern_name='main:home', permanent=True)),

    # URLs de habitaciones específicas
    path('habitacion-individual/', RedirectView.as_view(pattern_name='main:rooms', permanent=True)),
    path('habitacion-doble/', RedirectView.as_view(pattern_name='main:rooms', permanent=True)),
    path('suite-familiar/', RedirectView.as_view(pattern_name='main:rooms', permanent=True)),
    path('habitacion-ejecutiva/', RedirectView.as_view(pattern_name='main:rooms', permanent=True)),

    # URLs de servicios
    path('servicios/', RedirectView.as_view(pattern_name='main:info', permanent=True)),
    path('amenidades/', RedirectView.as_view(pattern_name='main:info', permanent=True)),
    path('ubicacion/', RedirectView.as_view(pattern_name='main:info', permanent=True)),
    path('como-llegar/', RedirectView.as_view(pattern_name='main:info', permanent=True)),

    # URLs de contacto alternativas
    path('reservas/', RedirectView.as_view(pattern_name='main:contact', permanent=True)),
    path('telefono/', RedirectView.as_view(pattern_name='main:contact', permanent=True)),
    path('whatsapp/', RedirectView.as_view(pattern_name='main:contact', permanent=True)),
    path('email/', RedirectView.as_view(pattern_name='main:contact', permanent=True)),
]

# Agregar patrones SEO a las URLs principales
urlpatterns += seo_patterns

# URLs para desarrollo y testing (solo en DEBUG)
from django.conf import settings
if settings.DEBUG:
    debug_patterns = [
        # URLs de prueba para desarrollo
        path('test/home/', views.HomeView.as_view(), {'test_mode': True}, name='test_home'),
        path('test/rooms/', views.RoomsView.as_view(), {'test_mode': True}, name='test_rooms'),
        path('test/contact/', views.ContactView.as_view(), {'test_mode': True}, name='test_contact'),

        # URLs para probar componentes específicos
        # path('test/email/', views.TestEmailView.as_view(), name='test_email'),
        # path('test/sms/', views.TestSMSView.as_view(), name='test_sms'),
        # path('test/booking/', views.TestBookingView.as_view(), name='test_booking'),
    ]
    urlpatterns += debug_patterns

# URLs con expresiones regulares para casos especiales
regex_patterns = [
    # Manejar URLs con números de habitación
    re_path(r'^habitacion-(?P<room_number>\d+)/$',
            RedirectView.as_view(pattern_name='main:rooms', permanent=True),
            name='room_by_number'),

    # Manejar URLs con fechas (para reservas futuras)
    # re_path(r'^disponibilidad/(?P<year>\d{4})/(?P<month>\d{1,2})/(?P<day>\d{1,2})/$',
    #         views.AvailabilityView.as_view(), name='availability_by_date'),

    # URLs para diferentes idiomas (preparación futura)
    # re_path(r'^(?P<lang>en|es)/$', views.HomeView.as_view(), name='home_lang'),
    # re_path(r'^(?P<lang>en|es)/rooms/$', views.RoomsView.as_view(), name='rooms_lang'),
]

urlpatterns += regex_patterns

# Funciones auxiliares para redirecciones inteligentes
def smart_redirect_view(request, target_url='main:home'):
    """
    Redirección inteligente que preserva parámetros GET
    """
    from django.urls import reverse
    from django.http import HttpResponsePermanentRedirect

    url = reverse(target_url)
    if request.GET:
        url += '?' + request.GET.urlencode()
    return HttpResponsePermanentRedirect(url)

# URLs adicionales para marketing y campañas
campaign_patterns = [
    # URLs para campañas de marketing
    path('oferta-especial/', RedirectView.as_view(pattern_name='main:rooms', permanent=False)),
    path('promocion/', RedirectView.as_view(pattern_name='main:contact', permanent=False)),
    path('descuento/', RedirectView.as_view(pattern_name='main:contact', permanent=False)),

    # URLs para redes sociales
    path('facebook/', lambda request: redirect('https://facebook.com/Habitaciones-fundadores')),
    path('instagram/', lambda request: redirect('https://instagram.com/Habitaciones_fundadores')),
    path('maps/', lambda request: redirect('https://www.google.com/maps?q=4.5339,-75.6811')),

    # URL corta para WhatsApp
    path('wa/', lambda request: redirect(f'https://wa.me/573001234567')),
    path('wpp/', lambda request: redirect(f'https://wa.me/573001234567')),
]

urlpatterns += campaign_patterns

# URLs para herramientas de administración (opcional)
admin_patterns = [
    # path('admin-tools/clear-cache/', views.ClearCacheView.as_view(), name='clear_cache'),
    # path('admin-tools/backup-data/', views.BackupDataView.as_view(), name='backup_data'),
    # path('admin-tools/email-test/', views.EmailTestView.as_view(), name='email_test'),
]

# Solo agregar URLs de admin en desarrollo o si el usuario es superuser
if settings.DEBUG:
    urlpatterns += admin_patterns

# Manejador para URLs no encontradas específicas de la app
def custom_404_handler(request, exception=None):
    """
    Manejador personalizado para 404s específicos de la app main
    """
    from django.shortcuts import render

    context = {
        'site_name': 'Habitaciones Fundadores',
        'requested_url': request.path,
        'suggested_urls': [
            {'name': 'Inicio', 'url': '/'},
            {'name': 'Habitaciones', 'url': '/habitaciones/'},
            {'name': 'Contacto', 'url': '/contacto/'},
        ]
    }
    return render(request, '404.html', context, status=404)