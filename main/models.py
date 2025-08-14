"""
Modelos para la aplicación main de Habitaciones Fundadores

IMPORTANTE: Estos modelos están preparados para implementación futura.
Por ahora, el sitio funciona sin base de datos usando datos hardcodeados.

Para activar los modelos:
1. Descomenta las clases que necesites
2. Ejecuta: python manage.py makemigrations
3. Ejecuta: python manage.py migrate
4. Actualiza views.py para usar los modelos en lugar de datos hardcodeados
"""

from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator, MaxValueValidator
from django.urls import reverse
from django.utils import timezone
from django.utils.text import slugify
import uuid


# ==============================================================================
# MODELOS BASE Y MIXINS
# ==============================================================================

class TimestampedModel(models.Model):
    """
    Modelo abstracto que añade campos de fecha de creación y modificación
    """
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Fecha de creación')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Fecha de modificación')

    class Meta:
        abstract = True


class ActiveModel(models.Model):
    """
    Modelo abstracto que añade campo de estado activo/inactivo
    """
    is_active = models.BooleanField(default=True, verbose_name='Activo')

    class Meta:
        abstract = True


# ==============================================================================
# MODELOS PRINCIPALES (COMENTADOS - PARA IMPLEMENTACIÓN FUTURA)
# ==============================================================================

# class RoomType(TimestampedModel, ActiveModel):
#     """
#     Tipos de habitación (Individual, Doble, Suite, etc.)
#     """
#     name = models.CharField(max_length=100, verbose_name='Nombre')
#     slug = models.SlugField(max_length=100, unique=True, verbose_name='Slug')
#     description = models.TextField(verbose_name='Descripción')
#     max_occupancy = models.PositiveIntegerField(verbose_name='Capacidad máxima')
#     base_price = models.DecimalField(max_digits=10, decimal_places=2, verbose_name='Precio base')
#     
#     class Meta:
#         verbose_name = 'Tipo de Habitación'
#         verbose_name_plural = 'Tipos de Habitación'
#         ordering = ['name']
#     
#     def __str__(self):
#         return self.name
#     
#     def save(self, *args, **kwargs):
#         if not self.slug:
#             self.slug = slugify(self.name)
#         super().save(*args, **kwargs)


# class Room(TimestampedModel, ActiveModel):
#     """
#     Habitaciones específicas del hotel
#     """
#     FLOOR_CHOICES = [
#         (1, 'Primer Piso'),
#         (2, 'Segundo Piso'),
#         (3, 'Tercer Piso'),
#         (4, 'Cuarto Piso'),
#         (5, 'Quinto Piso'),
#     ]
#     
#     room_number = models.CharField(max_length=10, unique=True, verbose_name='Número de habitación')
#     name = models.CharField(max_length=200, verbose_name='Nombre')
#     room_type = models.ForeignKey(RoomType, on_delete=models.CASCADE, verbose_name='Tipo de habitación')
#     floor = models.IntegerField(choices=FLOOR_CHOICES, verbose_name='Piso')
#     size_m2 = models.PositiveIntegerField(verbose_name='Tamaño (m²)')
#     price_per_night = models.DecimalField(max_digits=10, decimal_places=2, verbose_name='Precio por noche')
#     bed_type = models.CharField(max_length=100, verbose_name='Tipo de cama')
#     has_balcony = models.BooleanField(default=False, verbose_name='Tiene balcón')
#     has_city_view = models.BooleanField(default=False, verbose_name='Vista a la ciudad')
#     has_garden_view = models.BooleanField(default=False, verbose_name='Vista al jardín')
#     
#     class Meta:
#         verbose_name = 'Habitación'
#         verbose_name_plural = 'Habitaciones'
#         ordering = ['room_number']
#     
#     def __str__(self):
#         return f'{self.room_number} - {self.name}'
#     
#     def get_absolute_url(self):
#         return reverse('main:room_detail', kwargs={'room_id': self.pk})
#     
#     @property
#     def is_available_today(self):
#         """Verifica si la habitación está disponible hoy"""
#         today = timezone.now().date()
#         return not self.bookings.filter(
#             check_in_date__lte=today,
#             check_out_date__gt=today,
#             status='confirmed'
#         ).exists()


# class RoomAmenity(TimestampedModel):
#     """
#     Amenidades de las habitaciones (Wi-Fi, TV, etc.)
#     """
#     name = models.CharField(max_length=100, verbose_name='Nombre')
#     icon = models.CharField(max_length=50, help_text='Clase de FontAwesome', verbose_name='Icono')
#     is_premium = models.BooleanField(default=False, verbose_name='Es premium')
#     
#     class Meta:
#         verbose_name = 'Amenidad'
#         verbose_name_plural = 'Amenidades'
#         ordering = ['name']
#     
#     def __str__(self):
#         return self.name


# class RoomAmenityAssignment(models.Model):
#     """
#     Relación muchos a muchos entre habitaciones y amenidades
#     """
#     room = models.ForeignKey(Room, on_delete=models.CASCADE)
#     amenity = models.ForeignKey(RoomAmenity, on_delete=models.CASCADE)
#     
#     class Meta:
#         unique_together = ['room', 'amenity']
#         verbose_name = 'Amenidad de Habitación'
#         verbose_name_plural = 'Amenidades de Habitación'


# class RoomImage(TimestampedModel):
#     """
#     Imágenes de las habitaciones
#     """
#     room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name='images', verbose_name='Habitación')
#     image = models.ImageField(upload_to='rooms/', verbose_name='Imagen')
#     alt_text = models.CharField(max_length=200, verbose_name='Texto alternativo')
#     is_main = models.BooleanField(default=False, verbose_name='Imagen principal')
#     order = models.PositiveIntegerField(default=0, verbose_name='Orden')
#     
#     class Meta:
#         verbose_name = 'Imagen de Habitación'
#         verbose_name_plural = 'Imágenes de Habitación'
#         ordering = ['order']
#     
#     def __str__(self):
#         return f'{self.room} - Imagen {self.order}'


# class Guest(TimestampedModel):
#     """
#     Información de huéspedes
#     """
#     DOCUMENT_TYPES = [
#         ('CC', 'Cédula de Ciudadanía'),
#         ('CE', 'Cédula de Extranjería'),
#         ('PP', 'Pasaporte'),
#         ('TI', 'Tarjeta de Identidad'),
#     ]
#     
#     first_name = models.CharField(max_length=100, verbose_name='Nombres')
#     last_name = models.CharField(max_length=100, verbose_name='Apellidos')
#     document_type = models.CharField(max_length=2, choices=DOCUMENT_TYPES, verbose_name='Tipo de documento')
#     document_number = models.CharField(max_length=20, verbose_name='Número de documento')
#     email = models.EmailField(verbose_name='Correo electrónico')
#     phone = models.CharField(max_length=20, verbose_name='Teléfono')
#     birth_date = models.DateField(null=True, blank=True, verbose_name='Fecha de nacimiento')
#     nationality = models.CharField(max_length=100, default='Colombiana', verbose_name='Nacionalidad')
#     
#     class Meta:
#         verbose_name = 'Huésped'
#         verbose_name_plural = 'Huéspedes'
#         unique_together = ['document_type', 'document_number']
#         ordering = ['last_name', 'first_name']
#     
#     def __str__(self):
#         return f'{self.first_name} {self.last_name}'
#     
#     @property
#     def full_name(self):
#         return f'{self.first_name} {self.last_name}'


# class Booking(TimestampedModel):
#     """
#     Reservas de habitaciones
#     """
#     STATUS_CHOICES = [
#         ('pending', 'Pendiente'),
#         ('confirmed', 'Confirmada'),
#         ('checked_in', 'Check-in Realizado'),
#         ('checked_out', 'Check-out Realizado'),
#         ('cancelled', 'Cancelada'),
#         ('no_show', 'No Show'),
#     ]
#     
#     booking_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True, verbose_name='ID de Reserva')
#     room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name='bookings', verbose_name='Habitación')
#     guest = models.ForeignKey(Guest, on_delete=models.CASCADE, related_name='bookings', verbose_name='Huésped principal')
#     check_in_date = models.DateField(verbose_name='Fecha de entrada')
#     check_out_date = models.DateField(verbose_name='Fecha de salida')
#     number_of_guests = models.PositiveIntegerField(default=1, verbose_name='Número de huéspedes')
#     total_amount = models.DecimalField(max_digits=10, decimal_places=2, verbose_name='Monto total')
#     status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending', verbose_name='Estado')
#     special_requests = models.TextField(blank=True, verbose_name='Solicitudes especiales')
#     payment_status = models.CharField(max_length=20, default='pending', verbose_name='Estado de pago')
#     check_in_time = models.DateTimeField(null=True, blank=True, verbose_name='Hora de check-in')
#     check_out_time = models.DateTimeField(null=True, blank=True, verbose_name='Hora de check-out')
#     
#     class Meta:
#         verbose_name = 'Reserva'
#         verbose_name_plural = 'Reservas'
#         ordering = ['-created_at']
#     
#     def __str__(self):
#         return f'Reserva {self.booking_id} - {self.guest.full_name}'
#     
#     def get_absolute_url(self):
#         return reverse('main:booking_detail', kwargs={'booking_id': self.booking_id})
#     
#     @property
#     def nights(self):
#         """Calcula el número de noches"""
#         return (self.check_out_date - self.check_in_date).days
#     
#     @property
#     def is_current(self):
#         """Verifica si la reserva está activa actualmente"""
#         today = timezone.now().date()
#         return (self.check_in_date <= today <= self.check_out_date and 
#                 self.status in ['confirmed', 'checked_in'])


# class ContactMessage(TimestampedModel):
#     """
#     Mensajes de contacto desde el formulario web
#     """
#     STATUS_CHOICES = [
#         ('new', 'Nuevo'),
#         ('in_progress', 'En Proceso'),
#         ('resolved', 'Resuelto'),
#         ('closed', 'Cerrado'),
#     ]
#     
#     name = models.CharField(max_length=200, verbose_name='Nombre')
#     email = models.EmailField(verbose_name='Correo electrónico')
#     phone = models.CharField(max_length=20, blank=True, verbose_name='Teléfono')
#     subject = models.CharField(max_length=200, verbose_name='Asunto')
#     message = models.TextField(verbose_name='Mensaje')
#     status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new', verbose_name='Estado')
#     response = models.TextField(blank=True, verbose_name='Respuesta')
#     assigned_to = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, verbose_name='Asignado a')
#     
#     class Meta:
#         verbose_name = 'Mensaje de Contacto'
#         verbose_name_plural = 'Mensajes de Contacto'
#         ordering = ['-created_at']
#     
#     def __str__(self):
#         return f'{self.name} - {self.subject}'


# class SiteSettings(TimestampedModel):
#     """
#     Configuraciones del sitio web
#     """
#     site_name = models.CharField(max_length=200, default='Habitaciones Fundadores', verbose_name='Nombre del sitio')
#     site_description = models.TextField(verbose_name='Descripción del sitio')
#     contact_email = models.EmailField(verbose_name='Email de contacto')
#     contact_phone = models.CharField(max_length=20, verbose_name='Teléfono de contacto')
#     whatsapp_number = models.CharField(max_length=20, verbose_name='Número de WhatsApp')
#     address = models.TextField(verbose_name='Dirección')
#     google_maps_embed_url = models.URLField(blank=True, verbose_name='URL de Google Maps')
#     facebook_url = models.URLField(blank=True, verbose_name='URL de Facebook')
#     instagram_url = models.URLField(blank=True, verbose_name='URL de Instagram')
#     check_in_time = models.TimeField(default='15:00', verbose_name='Hora de check-in')
#     check_out_time = models.TimeField(default='12:00', verbose_name='Hora de check-out')
#     cancellation_policy = models.TextField(verbose_name='Política de cancelación')
#     
#     class Meta:
#         verbose_name = 'Configuración del Sitio'
#         verbose_name_plural = 'Configuraciones del Sitio'
#     
#     def __str__(self):
#         return self.site_name
#     
#     def save(self, *args, **kwargs):
#         # Asegurar que solo haya una instancia de configuración
#         if not self.pk and SiteSettings.objects.exists():
#             raise ValueError('Solo puede existir una configuración del sitio')
#         super().save(*args, **kwargs)


# ==============================================================================
# FUNCIONES AUXILIARES Y MANAGERS PERSONALIZADOS
# ==============================================================================

# class AvailableRoomManager(models.Manager):
#     """Manager para obtener habitaciones disponibles"""
#     
#     def available_for_dates(self, check_in, check_out):
#         """Retorna habitaciones disponibles para las fechas dadas"""
#         return self.filter(
#             is_active=True
#         ).exclude(
#             bookings__check_in_date__lt=check_out,
#             bookings__check_out_date__gt=check_in,
#             bookings__status__in=['confirmed', 'checked_in']
#         )
#     
#     def by_type(self, room_type):
#         """Filtra habitaciones por tipo"""
#         return self.filter(room_type=room_type, is_active=True)
#     
#     def by_price_range(self, min_price, max_price):
#         """Filtra habitaciones por rango de precios"""
#         return self.filter(
#             price_per_night__gte=min_price,
#             price_per_night__lte=max_price,
#             is_active=True
#         )


# ==============================================================================
# SIGNALS Y FUNCIONES DE UTILIDAD
# ==============================================================================

# from django.db.models.signals import post_save
# from django.dispatch import receiver


# @receiver(post_save, sender=Booking)
# def send_booking_confirmation(sender, instance, created, **kwargs):
#     """Envía email de confirmación cuando se crea una reserva"""
#     if created and instance.status == 'confirmed':
#         # Aquí iría la lógica para enviar email
#         pass


# @receiver(post_save, sender=ContactMessage)
# def notify_new_contact_message(sender, instance, created, **kwargs):
#     """Notifica cuando llega un nuevo mensaje de contacto"""
#     if created:
#         # Aquí iría la lógica para notificar al personal
#         pass


# ==============================================================================
# UTILIDADES PARA MIGRACIÓN DE DATOS ACTUALES
# ==============================================================================

def migrate_hardcoded_data():
    """
    Función para migrar los datos hardcodeados actuales a la base de datos
    Ejecutar esto después de activar los modelos
    """
    pass
    # Ejemplo de migración:
    # 
    # # Crear tipos de habitación
    # individual_type = RoomType.objects.create(
    #     name='Individual',
    #     description='Cómoda habitación para una persona',
    #     max_occupancy=1,
    #     base_price=80000
    # )
    # 
    # # Crear habitaciones específicas
    # Room.objects.create(
    #     room_number='101',
    #     name='Individual Superior',
    #     room_type=individual_type,
    #     floor=1,
    #     size_m2=20,
    #     price_per_night=85000,
    #     bed_type='Cama sencilla'
    # )
    # 
    # # Crear amenidades
    # wifi = RoomAmenity.objects.create(name='Wi-Fi gratuito', icon='fas fa-wifi')
    # ac = RoomAmenity.objects.create(name='Aire acondicionado', icon='fas fa-snowflake')


# ==============================================================================
# MODELOS TEMPORALES (PARA DESARROLLO ACTUAL)
# ==============================================================================

class TemporaryData(models.Model):
    """
    Modelo temporal para almacenar datos de prueba
    Se puede usar mientras se desarrolla sin activar todos los modelos
    """
    key = models.CharField(max_length=100, unique=True)
    value = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Dato Temporal'
        verbose_name_plural = 'Datos Temporales'

    def __str__(self):
        return self.key


# ==============================================================================
# INSTRUCCIONES PARA ACTIVAR MODELOS
# ==============================================================================

"""
PARA ACTIVAR LOS MODELOS:

1. Descomenta las clases de modelos que necesites arriba
2. Ejecuta en terminal:
   python manage.py makemigrations main
   python manage.py migrate

3. Crea un superusuario:
   python manage.py createsuperuser

4. Actualiza admin.py para registrar los modelos

5. Actualiza views.py para usar los modelos:
   - Cambia los datos hardcodeados por consultas a la base de datos
   - Implementa funcionalidades de reservas
   - Conecta formularios con los modelos

6. Opcional: Ejecuta la función migrate_hardcoded_data() para migrar datos actuales

ORDEN RECOMENDADO DE ACTIVACIÓN:
1. RoomType y RoomAmenity (básicos)
2. Room y RoomImage (habitaciones)
3. Guest y ContactMessage (usuarios)
4. Booking (reservas)
5. SiteSettings (configuración)
"""