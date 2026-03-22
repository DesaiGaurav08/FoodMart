from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from . import views

urlpatterns = [
    path('', views.home_page, name='home'),
    path('about/', views.about_page, name='about'),
    path('contact/', views.contact_page, name='contact'),
    path('blog/', views.blog_page, name='blog'),
    path('shipment/', views.shipment_page, name='shipment'),
    path('return/', views.return_page, name='return'),
    path('privacy/', views.privacy_page, name='privacy'),
    path('conditions/', views.conditions_page, name='conditions'),
    path('wishlist/',  views.wishlist_page,  name='wishlist'),
    path('product/',   views.product_single, name='product_single'),
    path('cart/',   views.cart_page, name='cart')
]