from datetime import datetime

from django.core.paginator import Paginator
from django.http import HttpRequest
from ninja import Field, Query, Router, Schema, Status
from ninja.errors import HttpError
from pydantic import ConfigDict

from .models import MAX_CONTENT_LENGTH, Feedback

router = Router(tags=["反馈"])
PAGE_SIZE = 10


class FeedbackIn(Schema):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")
    content: str = Field(min_length=1, max_length=MAX_CONTENT_LENGTH, pattern=r"^[^\x00]*$")


class FeedbackOut(Schema):
    id: int
    content: str
    created_at: datetime


class FeedbackPage(Schema):
    items: list[FeedbackOut]
    total: int
    page: int
    page_count: int


@router.get("/", response=FeedbackPage, summary="按最新优先列出学习反馈")
def list_feedback(request: HttpRequest, page: int = Query(1, ge=1, le=2147483647)):
    paginator = Paginator(Feedback.objects.all(), PAGE_SIZE)
    current = paginator.get_page(page)
    return {
        "items": list(current.object_list),
        "total": paginator.count,
        "page": current.number,
        "page_count": paginator.num_pages,
    }


@router.post("/", response={201: FeedbackOut}, summary="提交匿名学习反馈")
def create_feedback(request: HttpRequest, payload: FeedbackIn):
    if request.content_type != "application/json":
        raise HttpError(415, "仅接受 JSON 格式的反馈")
    feedback = Feedback.objects.create(content=payload.content)
    return Status(201, feedback)
