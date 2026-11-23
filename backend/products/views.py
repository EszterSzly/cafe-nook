from django.http import JsonResponse
from .models import Product


def product_list(request):
    products = Product.objects.all()

    data = [
    {
        "id": product.id,
        "name": product.name,
        "description": product.description,
        "price": float(product.price),
        "image": product.image,
    }
    for product in products
]
    
    return JsonResponse(data, safe=False)