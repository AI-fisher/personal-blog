from django.test import TestCase

from .models import Feedback


class FeedbackTests(TestCase):
    url = "/api/feedback/"

    def post(self, payload):
        return self.client.post(self.url, payload, content_type="application/json")

    def test_empty_list(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"items": [], "total": 0, "page": 1, "page_count": 1})

    def test_create_then_read(self):
        response = self.post({"content": "  React 和 Django\n如何联调？  "})
        self.assertEqual(response.status_code, 201)
        created = response.json()
        self.assertEqual(set(created), {"id", "content", "created_at"})
        self.assertEqual(created["content"], "React 和 Django\n如何联调？")
        self.assertEqual(self.client.get(self.url).json()["items"], [created])
        self.assertEqual(self.post({"content": "学" * 500}).status_code, 201)

    def test_invalid_submissions_are_not_saved(self):
        for value in ("", " \n\t ", "学" * 501, "a\x00b", None, 10):
            with self.subTest(value=value):
                self.assertEqual(self.post({"content": value}).status_code, 422)
        self.assertEqual(self.post({}).status_code, 422)
        self.assertEqual(self.post({"id": 1, "content": "SQL"}).status_code, 422)
        self.assertEqual(Feedback.objects.count(), 0)

    def test_pagination_and_order(self):
        Feedback.objects.bulk_create([Feedback(content=f"主题 {i}") for i in range(11)])
        first = self.client.get(self.url).json()
        second = self.client.get(self.url, {"page": 2}).json()
        self.assertEqual((first["total"], first["page_count"], first["page"]), (11, 2, 1))
        self.assertEqual(len(first["items"]), 10)
        self.assertEqual(len(second["items"]), 1)
        self.assertEqual(
            [item["content"] for item in first["items"] + second["items"]],
            [f"主题 {i}" for i in range(10, -1, -1)],
        )
        self.assertEqual(self.client.get(self.url, {"page": 999}).json(), second)

    def test_invalid_page(self):
        for value in ("abc", "1.5", -1, 0):
            with self.subTest(page=value):
                self.assertEqual(self.client.get(self.url, {"page": value}).status_code, 422)
