from django.urls import path
from .views import POSSyncView

urlpatterns = [
    path('sync/', POSSyncView.as_view(), name='pos_sync'),
]
