from django.conf import settings
from django.urls import path
from ninja import NinjaAPI

from feedback.api import router as feedback_router

api = NinjaAPI(title="Rico's blog", docs_url="/docs" if settings.DEBUG else None)
api.add_router("/feedback/", feedback_router)

urlpatterns = [path("api/", api.urls)]
