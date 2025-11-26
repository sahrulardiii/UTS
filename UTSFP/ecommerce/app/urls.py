from django.urls import path,include
from rest_framework.routers import DefaultRouter
from .views import *
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = DefaultRouter()
router.register(r'pelanggan', PelangganViewSet)
router.register(r'produk', ProdukViewSet)
router.register(r'order', OrderViewSet)
router.register(r'orderitem', OrderItemViewSet)

urlpatterns = router.urls

urlpatterns = [
    # path('admin/', admin.site.urls),
    # path('', include('blog.urls')),  # Ganti `blog` dengan nama aplikasi Anda
    path('', include(router.urls)),
    path('token/',TokenObtainPairView.as_view()),
    path('token/refresh',TokenRefreshView.as_view()),
    # path('items/', views.item_list, name='item-list'),
    # path('items/<int:id>', views.item_detail, name='itemdetail'),
    # path('items/', ItemListCreateView.as_view(), name='item-list'),
    # path('items/<int:id>', ItemDetailView.as_view(), name='itemdetail'),
]