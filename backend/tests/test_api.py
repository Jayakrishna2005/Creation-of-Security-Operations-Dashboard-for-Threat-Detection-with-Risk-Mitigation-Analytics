import unittest
from fastapi.testclient import TestClient
from backend.app.main import app

class TestAPI(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_health_check(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "healthy")

    def test_dashboard_summary(self):
        response = self.client.get("/api/dashboard/summary")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("total_events", data)
        self.assertIn("posture_health_score", data)

    def test_threats_list(self):
        response = self.client.get("/api/threats")
        self.assertEqual(response.status_code, 200)
        self.assertIsInstance(response.json(), list)

    def test_mitre_techniques(self):
        response = self.client.get("/api/mitre/techniques")
        self.assertEqual(response.status_code, 200)
        self.assertIsInstance(response.json(), list)

if __name__ == '__main__':
    unittest.main()
