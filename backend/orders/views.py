import json
from decimal import Decimal

from django.db import transaction
from django.http import JsonResponse
from django.views.decorators.http import require_POST

from products.models import Product
from .models import Order, OrderItem


@require_POST
def create_order(request):
    try:
        data = json.loads(request.body)
        customer = data["customer"]
        items = data["items"]

        if not items:
            return JsonResponse(
                {"error": "Cart is empty"},
                status=400
            )

        with transaction.atomic():
            total = Decimal("0.00")

            order = Order.objects.create(
                user=request.user if request.user.is_authenticated else None,
                full_name=customer["fullName"],
                email=customer["email"],
                address=customer["address"],
                city=customer["city"],
                postal_code=customer["postalCode"],
                total=0
            )

            for item in items:
                product = Product.objects.get(id=item["id"])
                quantity = int(item["quantity"])

                if quantity <= 0:
                    raise ValueError("Invalid quantity")

                price = product.price

                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=quantity,
                    price=price
                )

                total += price * quantity

            order.total = total
            order.save()

        return JsonResponse({
            "message": "Order created successfully!",
            "order_id": order.id
        }, status=201)

    except (KeyError, ValueError, TypeError, json.JSONDecodeError):
        return JsonResponse(
            {"error": "Invalid order data"},
            status=400
        )

    except Product.DoesNotExist:
        return JsonResponse(
            {"error": "Product not found"},
            status=400
        )

from django.views.decorators.http import require_GET


@require_GET
def my_orders(request):
    if not request.user.is_authenticated:
        return JsonResponse(
            {"error": "Not authenticated"},
            status=401
        )

    orders = (
        Order.objects
        .filter(user=request.user)
        .prefetch_related("items__product")
        .order_by("-created_at")
    )

    result = []

    for order in orders:
        result.append({
            "id": order.id,
            "createdAt": order.created_at.isoformat(),
            "total": str(order.total),
            "items": [
                {
                    "name": item.product.name,
                    "quantity": item.quantity,
                    "price": str(item.price),
                }
                for item in order.items.all()
            ],
        })

    return JsonResponse({"orders": result})