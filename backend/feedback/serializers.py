from rest_framework import serializers
from .models import User
from.models import Feedback
from feedback.test_predict import predict

class Signupserializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    
    class Meta:
        model=User
        fields=['email','password','username','id']

    def create(self, validated_data):
          user =User.objects.create_user(
            email=validated_data['email'],
            username=validated_data['username'],
            password=validated_data['password']
          )
          user.save()
          return user
    
class Userserializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields='__all__'
    
class FeedbackSerializer(serializers.ModelSerializer):
    user = Userserializer(read_only=True)

    class Meta:
        model = Feedback
        fields = ('id','user','rating','comment','sentiment','created_at')
        read_only_fields = ('sentiment','created_at','user',)
       
    def create(self, validated_data):
        text = validated_data['comment']
        validated_data['sentiment'] = predict(text)
        return super().create(validated_data)
    
    def to_representation(self, instance):
        rep = super().to_representation(instance)
        request = self.context.get('request')
        if request and not request.user.is_staff:
            # Remove sentiment field for non-admin users
            rep.pop('sentiment', None)
        return rep