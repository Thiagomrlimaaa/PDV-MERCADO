from django.contrib import admin
from django.urls import path, include
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    
    # API Router endpoints
    path('api/v1/auth/', include('apps.accounts.urls')),
    path('api/v1/tenants/', include('apps.tenants.urls')),
    path('api/v1/products/', include('apps.products.urls')),
    path('api/v1/pos/', include('apps.pos.urls')),
    path('api/v1/sales/', include('apps.sales.urls')),
    path('api/v1/cash/', include('apps.cash.urls')),
]
