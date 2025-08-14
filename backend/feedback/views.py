from django.shortcuts import render
from rest_framework import generics,permissions,status
from .serializers import Signupserializer,FeedbackSerializer
from rest_framework.views import APIView
from django.contrib.auth import authenticate
from rest_framework.response import Response
from.models import Feedback
from textblob import TextBlob
from rest_framework.decorators import api_view
from rest_framework_simplejwt.tokens import RefreshToken

# Create your views here.
class SignupView(generics.CreateAPIView):
    serializer_class = Signupserializer
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            user = serializer.save()

            # If admin user, elevate permissions
            if user.username == 'admin' and request.data.get('password') == 'admin123':
                user.is_staff = True
                user.is_superuser = True
                user.save()

            # Always return success response if serializer valid
            return Response({
                'user': {
                    'id': user.id,
                    'email': user.email,
                    'username': user.username,
                }
            }, status=status.HTTP_201_CREATED)

        # Return errors if serializer invalid
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
class SigninView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        
        user = authenticate(request,username=username, password=password)

        refresh = RefreshToken.for_user(user)
        access_token = str(refresh.access_token)
        refresh_token = str(refresh)
        if user is not None:
            return Response({
                "message": "Login successful",
                "user": {
                    "id": user.id,
                    "email": user.email,
                    "username":user.username
                },
                'tokens': {
                    'refresh': refresh_token,
                    'access': access_token,
                }
            }, status=status.HTTP_200_OK)
        else:
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)


class FeedbackCreateView(generics.ListCreateAPIView):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # users can see their own feedbacks
        return Feedback.objects.filter(user=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    
class AdminSigninView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
       
        if username == 'admin' and password == 'admin123':
            return Response({'detail':'ok','admin':True})
        return Response({'detail':'invalid'}, status=status.HTTP_401_UNAUTHORIZED)
class AdminFeedbackListView(generics.ListAPIView):
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAdminUser]  # you can enforce a token in front-end

    def get_queryset(self):
        return Feedback.objects.select_related('user').order_by('-created_at')

@api_view(['GET'])
def admin_summary(request):
    total = Feedback.objects.count()
    return Response({'total_feedbacks': total})