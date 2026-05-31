from django.urls import path, include
from rest_framework import routers
from . import views

router = routers.DefaultRouter()
router.register(r'products', views.ProductViewSet)
router.register(r'categories', views.CategoryViewSet)
router.register(r'reviews', views.ReviewViewSet)
router.register(r'orders', views.OrderViewSet)
router.register(r'users', views.UserViewSet)
router.register(r'wishlist', views.WishlistViewSet)
router.register(r'blogposts', views.BlogPostViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
