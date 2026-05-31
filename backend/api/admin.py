from django.contrib import admin
from .models import User, Product, Category, Review, Order, OrderItem, Transaction, Wishlist, BlogPost

admin.site.register(User)
admin.site.register(Product)
admin.site.register(Category)
admin.site.register(Review)
admin.site.register(Order)
admin.site.register(OrderItem)
admin.site.register(Transaction)
admin.site.register(Wishlist)
admin.site.register(BlogPost)
