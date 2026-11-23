import json
from .models import Profile
from django.views.decorators.http import require_http_methods

from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import IntegrityError
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.contrib.auth import authenticate, login
from django.contrib.auth import logout
from django.views.decorators.http import require_GET
from django.contrib.auth.tokens import default_token_generator
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
from django.core.mail import send_mail
from django.contrib.auth import get_user_model
from django.utils.http import urlsafe_base64_decode
from django.utils.encoding import force_str
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError

User = get_user_model()


@require_POST
def register(request):
    try:
        data = json.loads(request.body)

        username = data["username"].strip()
        email = data["email"].strip()
        password = data["password"]

        if not username or not email or not password:
            return JsonResponse(
                {"error": "All fields are required."},
                status=400
            )

        if User.objects.filter(username=username).exists():
            return JsonResponse(
                {"error": "Username already exists."},
                status=400
            )

        validate_password(password)

        User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        return JsonResponse(
            {"message": "Account created successfully!"},
            status=201
        )

    except ValidationError as error:
        return JsonResponse(
            {"error": " ".join(error.messages)},
            status=400
        )

    except (KeyError, TypeError, ValueError, json.JSONDecodeError):
        return JsonResponse(
            {"error": "Invalid registration data."},
            status=400
        )

    except IntegrityError:
        return JsonResponse(
            {"error": "Username already exists."},
            status=400
        )


@require_POST
def login_user(request):
    try:
        data = json.loads(request.body)

        username = data["username"]
        password = data["password"]

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:
            login(request, user)

            return JsonResponse({
                "message": "Login successful!",
                "username": user.username
            })

        return JsonResponse({
            "error": "Invalid username or password."
        }, status=401)

    except (KeyError, TypeError, ValueError, json.JSONDecodeError):
        return JsonResponse({
            "error": "Invalid login data."
        }, status=400)
    
@require_GET
def current_user(request):
    if not request.user.is_authenticated:
        return JsonResponse(
            {"error": "Not authenticated"},
            status=401
        )

    return JsonResponse({
        "username": request.user.username,
        "email": request.user.email,
    })


@require_POST
def logout_user(request):
    logout(request)

    return JsonResponse({
        "message": "Logged out successfully!"
    })

@require_http_methods(["GET", "POST"])
def profile(request):
    if not request.user.is_authenticated:
        return JsonResponse(
            {"error": "Not authenticated"},
            status=401
        )

    user_profile, created = Profile.objects.get_or_create(
        user=request.user
    )

    if request.method == "POST":
        try:
            data = json.loads(request.body)
        except (json.JSONDecodeError, UnicodeDecodeError):
            return JsonResponse(
                {"error": "Invalid JSON"},
                status=400
            )

        if not isinstance(data, dict):
            return JsonResponse(
                {"error": "Invalid profile data"},
                status=400
            )

        fields = {
            "fullName": "full_name",
            "address": "address",
            "city": "city",
            "postalCode": "postal_code",
        }

        for frontend_name, model_name in fields.items():
            if frontend_name in data:
                value = data[frontend_name]

                if not isinstance(value, str):
                    return JsonResponse(
                        {"error": f"Invalid {frontend_name}"},
                        status=400
                    )

                setattr(user_profile, model_name, value.strip())

        user_profile.save()

    return JsonResponse({
        "username": request.user.username,
        "email": request.user.email,
        "fullName": user_profile.full_name,
        "address": user_profile.address,
        "city": user_profile.city,
        "postalCode": user_profile.postal_code,
    })



@require_POST
def forgot_password(request):
    try:
        data = json.loads(request.body)
        email = data.get("email", "").strip()

        if not email:
            return JsonResponse(
                {"error": "Email is required"},
                status=400
            )

        users = User.objects.filter(
            email__iexact=email,
            is_active=True
        )

        for user in users:
            uid = urlsafe_base64_encode(force_bytes(user.pk))
            token = default_token_generator.make_token(user)

            reset_link = (
                f"http://localhost:5173/reset-password/"
                f"{uid}/{token}"
            )

            print("\nPASSWORD RESET LINK:")
            print(reset_link)
            print()

            send_mail(
                subject="Reset your Café Nook password",
                message=(
                    "Hello,\n\n"
                    "You requested a password reset.\n\n"
                    f"Click here to reset your password:\n{reset_link}\n\n"
                    "If you didn't request this, ignore this email."
                ),
                from_email="noreply@cafenook.example",
                recipient_list=[user.email],
            )

        return JsonResponse({
            "message": "If an account exists with this email, a reset link has been sent."
        })

    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse(
            {"error": "Invalid JSON"},
            status=400
        )



@require_POST
def reset_password(request):
    try:
        data = json.loads(request.body)

        uid = data.get("uid", "")
        token = data.get("token", "")
        new_password = data.get("password", "")

        # Find the user from the reset link
        try:
            user_id = force_str(
                urlsafe_base64_decode(uid)
            )

            UserModel = get_user_model()
            user = UserModel.objects.get(pk=user_id)

        except (
            ValueError,
            TypeError,
            OverflowError,
            UnicodeDecodeError,
            UserModel.DoesNotExist,
        ):
            return JsonResponse(
                {"error": "Invalid or expired reset link."},
                status=400
            )

        # Check if the reset token is valid
        if not default_token_generator.check_token(user, token):
            return JsonResponse(
                {"error": "Invalid or expired reset link."},
                status=400
            )

        # Validate the new password
        try:
            validate_password(new_password, user)
        except ValidationError as err:
            return JsonResponse(
                {"error": " ".join(err.messages)},
                status=400
            )

        # Save the new password securely
        user.set_password(new_password)
        user.save()

        return JsonResponse({
            "message": "Password reset successfully."
        })

    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse(
            {"error": "Invalid request."},
            status=400
        )
