from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)

    if response is None:
        return Response(
            {
                "status": "error",
                "code": "internal_server_error",
                "detail": "Ocorreu um erro interno no servidor. Tente novamente mais tarde.",
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

    response.data = {
        "status": "error",
        "code": getattr(exc, 'default_code', 'invalid_request'),
        "detail": response.data
    }
    return response
