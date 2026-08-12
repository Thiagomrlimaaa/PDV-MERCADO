from django.utils.deprecation import MiddlewareMixin

class TenantMiddleware(MiddlewareMixin):
    """
    Middleware que extrai o tenant associado ao usuário autenticado
    e anexa em request.tenant.
    """
    def process_request(self, request):
        request.tenant = None
        if hasattr(request, 'user') and request.user.is_authenticated:
            request.tenant = getattr(request.user, 'tenant', None)
