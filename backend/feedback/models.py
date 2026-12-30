from django.db import models

MAX_CONTENT_LENGTH = 500


class Feedback(models.Model):
    content = models.CharField(max_length=MAX_CONTENT_LENGTH)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at", "-id"]
        indexes = [models.Index(fields=["-created_at", "-id"])]
