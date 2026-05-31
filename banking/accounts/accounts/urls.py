from django.urls import path,include
from rest_framework . router import DefaultRouter
from .views import AccountViewSet
router=DefaultRouter
router.register(
    'accounts',AccountViewSet
)
urlpatterns=[
    path('',include(router.urls))
]
