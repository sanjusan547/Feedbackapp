from django.urls import path
from.views import SignupView,SigninView,FeedbackCreateView,admin_summary,AdminFeedbackListView,AdminSigninView


urlpatterns = [
    path('signup/',SignupView.as_view(),name='sign-up'),
    path('signin/',SigninView.as_view(),name='sign-in'),
    path('feedback/', FeedbackCreateView.as_view(), name='feedback'),



    # admin
    path('admin/signin/', AdminSigninView.as_view(), name='admin-signin'),
    path('admin/feedbacks/', AdminFeedbackListView.as_view(), name='admin-feedbacks'),
    path('admin/summary/', admin_summary, name='admin-summary'),
]
