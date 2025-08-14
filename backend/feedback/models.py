from django.db import models
from  django.contrib.auth.models import AbstractBaseUser,PermissionsMixin
from .managers import CustomUserManager

# Create your models here.
class User(AbstractBaseUser, PermissionsMixin):
    
    email=models.EmailField(unique=True)
    username=models.CharField(max_length=100,unique=True)
    is_verified=models.BooleanField(default=False)
    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    USERNAME_FIELD='username'
    REQUIRED_FIELDS=[]
    
    objects=CustomUserManager()

    def __str__(self):
        return self.email
    

class Feedback(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    rating = models.IntegerField()
    comment = models.TextField()
    sentiment = models.CharField(max_length=20, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.rating}"


    