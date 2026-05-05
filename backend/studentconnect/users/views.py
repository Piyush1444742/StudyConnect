from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import Student, College,Post

@csrf_exempt
def register_user(request):

    # ✅ GET request
    if request.method == "GET":
        return JsonResponse({"message": "API working 🚀"})

    # ✅ POST request
    elif request.method == "POST":
        try:
            data = json.loads(request.body)

            # 🔥 validation
            if not data.get('college'):
                return JsonResponse({"error": "College is required"})

            college_obj = College.objects.get(name=data['college'])

            Student.objects.create(
                name=data['name'],
                email=data['email'],
                username=data['username'],
                password=data['password'],
                college=college_obj,
                branch=data['branch'],
                year=data['year'],
                skills=data['skills'],
                bio=data.get('bio', '')
            )

            return JsonResponse({"message": "User Registered Successfully 🎉"})

        except College.DoesNotExist:
            return JsonResponse({"error": "Selected college not found"})

        except Exception as e:
            return JsonResponse({"error": str(e)})

    # ✅ other methods
    else:
        return JsonResponse({"error": "Invalid request method"})
    
@csrf_exempt
def login_user(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)

            username = data['username']
            password = data['password']

            user = Student.objects.get(username=username, password=password)

            return JsonResponse({
                "message": "Login successful",
                "username": user.username,
                "college": user.college.name
            })

        except Student.DoesNotExist:
            return JsonResponse({"error": "Invalid credentials"})

    return JsonResponse({"error": "Invalid request"})

@csrf_exempt
@csrf_exempt
def create_post(request):
    if request.method == "POST":
        try:
            user = Student.objects.get(username=request.POST.get('username'))

            content = request.POST.get('content')
            image = request.FILES.get('image')

            Post.objects.create(
                user=user,
                content=content,
                image=image
            )

            return JsonResponse({"message": "Post created"})

        except Exception as e:
            return JsonResponse({"error": str(e)})
        
def get_posts(request):
    try:
        username = request.GET.get("username")
        user = Student.objects.get(username=username)

        posts = Post.objects.filter(user__college=user.college).order_by("-created_at")

        data = []

        for post in posts:
            data.append({
                "username": post.user.username,
                "content": post.content,
                "image": post.image.url if post.image else None
            })

        return JsonResponse(data, safe=False)

    except Exception as e:
        return JsonResponse({"error": str(e)})