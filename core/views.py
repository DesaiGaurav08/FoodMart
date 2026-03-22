from django.shortcuts import render

# Create your views here.
def home_page(request):
    return render(request, 'index.html')

def about_page(request):
    return render(request, 'about.html')

def contact_page(request):
    return render(request, 'contact.html')

def blog_page(request):
    return render(request, 'blog.html')

def shipment_page(request):
    return render(request, 'shipment.html')

def return_page(request):
    return render(request, 'return.html')

def privacy_page(request):
    return render(request, 'privacy.html')

def conditions_page(request):
    return render(request, 'conditons.html')

def wishlist_page(request):
    return render(request, 'wishlist.html')

def product_single(request):
    return render(request, 'product-single.html')

def cart_page(request):
    return render(request, 'cart.html')
