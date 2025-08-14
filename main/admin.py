"""
Configuración del panel de administración para Habitaciones Fundadores

IMPORTANTE: Las configuraciones están preparadas para cuando se activen los modelos.
Por ahora, muchas están comentadas porque los modelos están desactivados.

Para activar:
1. Descomenta los modelos en models.py
2. Descomenta las configuraciones correspondientes aquí
3. Ejecuta makemigrations y migrate
"""

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.models import User
from django.utils.html import format_html
from django.urls import reverse
from django.utils.safestring import mark_safe
from django.db.models import Count, Sum
from django.utils import timezone
from datetime import datetime, timedelta

# Importar modelos (cuando estén activados)
# from .models import (
#     RoomType, Room, RoomAmenity, RoomAmenityAssignment, RoomImage,
#     Guest, Booking, ContactMessage, SiteSettings, TemporaryData
# )

from .models import TemporaryData  # Solo este está activado por ahora

# ==============================================================================
# CONFIGURACIÓN GLOBAL DEL ADMIN
# ==============================================================================

# Personalizar el header y título del admin
admin.site.site_header = 'Habitaciones Fundadores - Panel de Administración'
admin.site.site_title = 'Habitaciones Admin'
admin.site.index_title = 'Gestión del Hotel'

# Personalizar el admin de usuarios por defecto
admin.site.unregister(User)


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    """
    Personalización del admin de usuarios
    """
    list_display = ('username', 'email', 'first_name', 'last_name', 'is_staff', 'is_active', 'last_login')
    list_filter = ('is_staff', 'is_superuser', 'is_active', 'groups')
    search_fields = ('username', 'first_name', 'last_name', 'email')
    ordering = ('-date_joined',)

    # CORREGIDO: Eliminado fieldsets duplicados que causaban el error
    # Los campos 'last_login' y 'date_joined' ya están incluidos en UserAdmin por defecto

    # Si necesitas agregar campos personalizados en el futuro, usa esto:
    # fieldsets = UserAdmin.fieldsets + (
    #     ('Información del Hotel', {
    #         'fields': ('groups',),  # Solo campos únicos aquí
    #         'classes': ('collapse',)
    #     }),
    # )


# ==============================================================================
# CONFIGURACIONES ADMIN PARA MODELOS PRINCIPALES (COMENTADAS)
# ==============================================================================

# @admin.register(RoomType)
# class RoomTypeAdmin(admin.ModelAdmin):
#     """
#     Administración de tipos de habitación
#     """
#     list_display = ('name', 'max_occupancy', 'base_price', 'is_active', 'created_at')
#     list_filter = ('is_active', 'max_occupancy', 'created_at')
#     search_fields = ('name', 'description')
#     prepopulated_fields = {'slug': ('name',)}
#     readonly_fields = ('created_at', 'updated_at')
#     
#     fieldsets = (
#         ('Información Básica', {
#             'fields': ('name', 'slug', 'description')
#         }),
#         ('Configuración', {
#             'fields': ('max_occupancy', 'base_price', 'is_active')
#         }),
#         ('Metadatos', {
#             'fields': ('created_at', 'updated_at'),
#             'classes': ('collapse',)
#         }),
#     )


# class RoomImageInline(admin.TabularInline):
#     """
#     Inline para imágenes de habitaciones
#     """
#     model = RoomImage
#     extra = 0
#     fields = ('image', 'alt_text', 'is_main', 'order')
#     readonly_fields = ('image_preview',)
#     
#     def image_preview(self, obj):
#         if obj.image:
#             return format_html(
#                 '<img src="{}" style="width: 100px; height: 60px; object-fit: cover;" />',
#                 obj.image.url
#             )
#         return "Sin imagen"
#     image_preview.short_description = "Vista previa"


# class RoomAmenityAssignmentInline(admin.TabularInline):
#     """
#     Inline para amenidades de habitaciones
#     """
#     model = RoomAmenityAssignment
#     extra = 0


# @admin.register(Room)
# class RoomAdmin(admin.ModelAdmin):
#     """
#     Administración de habitaciones
#     """
#     list_display = (
#         'room_number', 'name', 'room_type', 'floor', 'price_per_night', 
#         'size_m2', 'is_active', 'availability_status'
#     )
#     list_filter = ('room_type', 'floor', 'is_active', 'has_balcony', 'has_city_view')
#     search_fields = ('room_number', 'name', 'room_type__name')
#     ordering = ('room_number',)
#     readonly_fields = ('created_at', 'updated_at', 'current_bookings')
#     
#     fieldsets = (
#         ('Información Básica', {
#             'fields': ('room_number', 'name', 'room_type')
#         }),
#         ('Características', {
#             'fields': ('floor', 'size_m2', 'bed_type', 'price_per_night')
#         }),
#         ('Vistas y Extras', {
#             'fields': ('has_balcony', 'has_city_view', 'has_garden_view')
#         }),
#         ('Estado', {
#             'fields': ('is_active',)
#         }),
#         ('Información del Sistema', {
#             'fields': ('created_at', 'updated_at', 'current_bookings'),
#             'classes': ('collapse',)
#         }),
#     )
#     
#     inlines = [RoomImageInline, RoomAmenityAssignmentInline]
#     
#     def availability_status(self, obj):
#         if obj.is_available_today:
#             return format_html(
#                 '<span style="color: green; font-weight: bold;">✓ Disponible</span>'
#             )
#         else:
#             return format_html(
#                 '<span style="color: red; font-weight: bold;">✗ Ocupada</span>'
#             )
#     availability_status.short_description = 'Estado Hoy'
#     
#     def current_bookings(self, obj):
#         today = timezone.now().date()
#         current = obj.bookings.filter(
#             check_in_date__lte=today,
#             check_out_date__gt=today,
#             status='confirmed'
#         ).first()
#         
#         if current:
#             return format_html(
#                 '<a href="{}">{} hasta {}</a>',
#                 reverse('admin:main_booking_change', args=[current.pk]),
#                 current.guest.full_name,
#                 current.check_out_date.strftime('%d/%m/%Y')
#             )
#         return "Sin reservas activas"
#     current_bookings.short_description = 'Reserva Actual'


# @admin.register(RoomAmenity)
# class RoomAmenityAdmin(admin.ModelAdmin):
#     """
#     Administración de amenidades
#     """
#     list_display = ('name', 'icon', 'is_premium', 'room_count')
#     list_filter = ('is_premium',)
#     search_fields = ('name',)
#     
#     def room_count(self, obj):
#         return obj.roomamenityassignment_set.count()
#     room_count.short_description = 'Habitaciones'


# @admin.register(Guest)
# class GuestAdmin(admin.ModelAdmin):
#     """
#     Administración de huéspedes
#     """
#     list_display = (
#         'full_name', 'document_type', 'document_number', 
#         'email', 'phone', 'total_bookings', 'last_stay'
#     )
#     list_filter = ('document_type', 'nationality', 'created_at')
#     search_fields = ('first_name', 'last_name', 'document_number', 'email', 'phone')
#     readonly_fields = ('created_at', 'updated_at', 'booking_history')
#     
#     fieldsets = (
#         ('Información Personal', {
#             'fields': ('first_name', 'last_name', 'birth_date', 'nationality')
#         }),
#         ('Documentación', {
#             'fields': ('document_type', 'document_number')
#         }),
#         ('Contacto', {
#             'fields': ('email', 'phone')
#         }),
#         ('Información del Sistema', {
#             'fields': ('created_at', 'updated_at', 'booking_history'),
#             'classes': ('collapse',)
#         }),
#     )
#     
#     def total_bookings(self, obj):
#         return obj.bookings.count()
#     total_bookings.short_description = 'Total Reservas'
#     
#     def last_stay(self, obj):
#         last_booking = obj.bookings.order_by('-check_out_date').first()
#         if last_booking:
#             return last_booking.check_out_date
#         return "Nunca"
#     last_stay.short_description = 'Última Estadía'
#     
#     def booking_history(self, obj):
#         bookings = obj.bookings.all()[:5]
#         html = "<ul>"
#         for booking in bookings:
#             html += format_html(
#                 '<li><a href="{}">{} - {} a {}</a></li>',
#                 reverse('admin:main_booking_change', args=[booking.pk]),
#                 booking.room.room_number,
#                 booking.check_in_date.strftime('%d/%m/%Y'),
#                 booking.check_out_date.strftime('%d/%m/%Y')
#             )
#         html += "</ul>"
#         return mark_safe(html)
#     booking_history.short_description = 'Historial de Reservas'


# @admin.register(Booking)
# class BookingAdmin(admin.ModelAdmin):
#     """
#     Administración de reservas
#     """
#     list_display = (
#         'booking_id_short', 'room', 'guest', 'check_in_date', 
#         'check_out_date', 'nights', 'status', 'total_amount', 'created_at'
#     )
#     list_filter = (
#         'status', 'payment_status', 'check_in_date', 'created_at',
#         'room__room_type', 'room__floor'
#     )
#     search_fields = (
#         'booking_id', 'guest__first_name', 'guest__last_name',
#         'guest__document_number', 'room__room_number'
#     )
#     date_hierarchy = 'check_in_date'
#     ordering = ('-created_at',)
#     readonly_fields = ('booking_id', 'nights', 'created_at', 'updated_at')
#     
#     fieldsets = (
#         ('Información de Reserva', {
#             'fields': ('booking_id', 'room', 'guest', 'status')
#         }),
#         ('Fechas y Estancia', {
#             'fields': ('check_in_date', 'check_out_date', 'nights', 'number_of_guests')
#         }),
#         ('Información Financiera', {
#             'fields': ('total_amount', 'payment_status')
#         }),
#         ('Check-in/Check-out', {
#             'fields': ('check_in_time', 'check_out_time'),
#             'classes': ('collapse',)
#         }),
#         ('Solicitudes Especiales', {
#             'fields': ('special_requests',),
#             'classes': ('collapse',)
#         }),
#         ('Metadatos', {
#             'fields': ('created_at', 'updated_at'),
#             'classes': ('collapse',)
#         }),
#     )
#     
#     actions = ['mark_as_confirmed', 'mark_as_checked_in', 'mark_as_checked_out', 'cancel_booking']
#     
#     def booking_id_short(self, obj):
#         return str(obj.booking_id)[:8] + "..."
#     booking_id_short.short_description = 'ID Reserva'
#     
#     def mark_as_confirmed(self, request, queryset):
#         queryset.update(status='confirmed')
#         self.message_user(request, f'{queryset.count()} reservas confirmadas.')
#     mark_as_confirmed.short_description = 'Marcar como confirmadas'
#     
#     def mark_as_checked_in(self, request, queryset):
#         queryset.update(status='checked_in', check_in_time=timezone.now())
#         self.message_user(request, f'{queryset.count()} check-ins realizados.')
#     mark_as_checked_in.short_description = 'Realizar check-in'
#     
#     def mark_as_checked_out(self, request, queryset):
#         queryset.update(status='checked_out', check_out_time=timezone.now())
#         self.message_user(request, f'{queryset.count()} check-outs realizados.')
#     mark_as_checked_out.short_description = 'Realizar check-out'
#     
#     def cancel_booking(self, request, queryset):
#         queryset.update(status='cancelled')
#         self.message_user(request, f'{queryset.count()} reservas canceladas.')
#     cancel_booking.short_description = 'Cancelar reservas'


# @admin.register(ContactMessage)
# class ContactMessageAdmin(admin.ModelAdmin):
#     """
#     Administración de mensajes de contacto
#     """
#     list_display = ('name', 'subject', 'email', 'status', 'created_at', 'assigned_to')
#     list_filter = ('status', 'created_at', 'assigned_to')
#     search_fields = ('name', 'email', 'subject', 'message')
#     date_hierarchy = 'created_at'
#     readonly_fields = ('created_at', 'updated_at')
#     
#     fieldsets = (
#         ('Información del Contacto', {
#             'fields': ('name', 'email', 'phone', 'subject')
#         }),
#         ('Mensaje', {
#             'fields': ('message',)
#         }),
#         ('Gestión', {
#             'fields': ('status', 'assigned_to', 'response')
#         }),
#         ('Metadatos', {
#             'fields': ('created_at', 'updated_at'),
#             'classes': ('collapse',)
#         }),
#     )
#     
#     actions = ['mark_as_resolved', 'assign_to_me']
#     
#     def mark_as_resolved(self, request, queryset):
#         queryset.update(status='resolved')
#         self.message_user(request, f'{queryset.count()} mensajes marcados como resueltos.')
#     mark_as_resolved.short_description = 'Marcar como resueltos'
#     
#     def assign_to_me(self, request, queryset):
#         queryset.update(assigned_to=request.user)
#         self.message_user(request, f'{queryset.count()} mensajes asignados a ti.')
#     assign_to_me.short_description = 'Asignar a mí'


# @admin.register(SiteSettings)
# class SiteSettingsAdmin(admin.ModelAdmin):
#     """
#     Administración de configuraciones del sitio
#     """
#     def has_add_permission(self, request):
#         # Solo permitir una instancia de configuración
#         return not SiteSettings.objects.exists()
#     
#     def has_delete_permission(self, request, obj=None):
#         # No permitir eliminar la configuración
#         return False
#     
#     fieldsets = (
#         ('Información General', {
#             'fields': ('site_name', 'site_description')
#         }),
#         ('Contacto', {
#             'fields': ('contact_email', 'contact_phone', 'whatsapp_number', 'address')
#         }),
#         ('Redes Sociales', {
#             'fields': ('facebook_url', 'instagram_url')
#         }),
#         ('Configuración del Hotel', {
#             'fields': ('check_in_time', 'check_out_time', 'google_maps_embed_url')
#         }),
#         ('Políticas', {
#             'fields': ('cancellation_policy',)
#         }),
#     )


# ==============================================================================
# MODELO TEMPORAL ACTIVADO
# ==============================================================================

@admin.register(TemporaryData)
class TemporaryDataAdmin(admin.ModelAdmin):
    """
    Administración de datos temporales
    """
    list_display = ('key', 'created_at')
    search_fields = ('key',)
    readonly_fields = ('created_at',)


# ==============================================================================
# DASHBOARD PERSONALIZADO Y WIDGETS
# ==============================================================================

class AdminDashboard:
    """
    Clase para personalizar el dashboard del admin
    """

    @staticmethod
    def get_hotel_stats():
        """
        Obtiene estadísticas básicas del hotel
        """
        # stats = {
        #     'total_rooms': Room.objects.filter(is_active=True).count(),
        #     'available_today': Room.objects.filter(is_active=True).count(),  # Simplificado
        #     'total_bookings': Booking.objects.count(),
        #     'pending_messages': ContactMessage.objects.filter(status='new').count(),
        # }
        # return stats
        return {
            'total_rooms': 13,  # Hardcoded por ahora
            'available_today': 10,
            'total_bookings': 0,
            'pending_messages': 0,
        }


# ==============================================================================
# ACCIONES PERSONALIZADAS Y UTILIDADES
# ==============================================================================

def export_bookings_csv(modeladmin, request, queryset):
    """
    Acción para exportar reservas a CSV
    """
    import csv
    from django.http import HttpResponse

    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="reservas.csv"'

    writer = csv.writer(response)
    writer.writerow([
        'ID Reserva', 'Habitación', 'Huésped', 'Entrada', 'Salida',
        'Noches', 'Estado', 'Monto Total'
    ])

    for booking in queryset:
        writer.writerow([
            str(booking.booking_id),
            booking.room.room_number,
            booking.guest.full_name,
            booking.check_in_date.strftime('%d/%m/%Y'),
            booking.check_out_date.strftime('%d/%m/%Y'),
            booking.nights,
            booking.get_status_display(),
            f'${booking.total_amount:,.0f}'
        ])

    return response


export_bookings_csv.short_description = 'Exportar reservas seleccionadas a CSV'


# ==============================================================================
# FILTROS PERSONALIZADOS
# ==============================================================================

# class DateRangeFilter(admin.SimpleListFilter):
#     """
#     Filtro personalizado para rangos de fechas
#     """
#     title = 'rango de fechas'
#     parameter_name = 'date_range'
#     
#     def lookups(self, request, model_admin):
#         return (
#             ('today', 'Hoy'),
#             ('week', 'Esta semana'),
#             ('month', 'Este mes'),
#             ('year', 'Este año'),
#         )
#     
#     def queryset(self, request, queryset):
#         today = timezone.now().date()
#         
#         if self.value() == 'today':
#             return queryset.filter(check_in_date=today)
#         elif self.value() == 'week':
#             start_week = today - timedelta(days=today.weekday())
#             end_week = start_week + timedelta(days=6)
#             return queryset.filter(check_in_date__range=[start_week, end_week])
#         elif self.value() == 'month':
#             return queryset.filter(
#                 check_in_date__year=today.year,
#                 check_in_date__month=today.month
#             )
#         elif self.value() == 'year':
#             return queryset.filter(check_in_date__year=today.year)


# ==============================================================================
# CONFIGURACIÓN DE PERMISOS PERSONALIZADOS
# ==============================================================================

class HotelPermissionMixin:
    """
    Mixin para permisos personalizados del hotel
    """

    def has_module_permission(self, request):
        """
        Verificar si el usuario tiene permisos para ver el módulo
        """
        return request.user.is_staff

    def has_view_permission(self, request, obj=None):
        """
        Permisos para ver objetos
        """
        return request.user.is_staff

    def has_change_permission(self, request, obj=None):
        """
        Permisos para modificar objetos
        """
        return request.user.is_staff

    def has_delete_permission(self, request, obj=None):
        """
        Permisos para eliminar objetos
        """
        return request.user.is_superuser


# ==============================================================================
# INSTRUCCIONES PARA ACTIVAR
# ==============================================================================

"""
PARA ACTIVAR LAS CONFIGURACIONES DEL ADMIN:

1. Descomenta los modelos en models.py
2. Ejecuta: python manage.py makemigrations
3. Ejecuta: python manage.py migrate
4. Descomenta las configuraciones admin correspondientes aquí
5. Crea un superusuario: python manage.py createsuperuser
6. Accede a /admin/ y gestiona el contenido

FUNCIONALIDADES INCLUIDAS:
- Dashboard personalizado con estadísticas
- Filtros avanzados por fechas, estado, etc.
- Acciones en lote (confirmar reservas, check-in/out, etc.)
- Exportar datos a CSV
- Gestión de imágenes con vista previa
- Validaciones personalizadas
- Permisos granulares por rol

URLS DEL ADMIN:
- Panel principal: /admin/
- Habitaciones: /admin/main/room/
- Reservas: /admin/main/booking/
- Huéspedes: /admin/main/guest/
- Mensajes: /admin/main/contactmessage/
"""