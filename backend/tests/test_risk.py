import unittest
from backend.app.services.risk_engine import calculate_event_risk

class TestRisk(unittest.TestCase):
    def test_critical_risk_scoring(self):
        res = calculate_event_risk(
            severity='critical',
            anomaly_score=85.0,
            asset_criticality='Tier 1',
            has_vulnerability=True,
            intel_confidence=95.0,
            event_frequency=5
        )
        self.assertGreaterEqual(res['overall_risk'], 75.0)
        self.assertEqual(res['risk_level'], 'Critical Risk')

    def test_low_risk_scoring(self):
        res = calculate_event_risk(
            severity='info',
            anomaly_score=5.0,
            asset_criticality='Tier 3',
            has_vulnerability=False,
            intel_confidence=0.0,
            event_frequency=1
        )
        self.assertLess(res['overall_risk'], 30.0)
        self.assertEqual(res['risk_level'], 'Low Risk')

if __name__ == '__main__':
    unittest.main()
