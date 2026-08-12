from rest_framework.routers import DefaultRouter
from .views import CashSessionViewSet, CashTransactionViewSet

router = DefaultRouter()
router.register(r'sessions', CashSessionViewSet, basename='cash-session')
router.register(r'transactions', CashTransactionViewSet, basename='cash-transaction')

urlpatterns = router.urls
