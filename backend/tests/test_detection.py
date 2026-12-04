import unittest
import pandas as pd
from backend.app.services.rule_engine import evaluate_security_rules
from backend.app.services.ml_service import run_ml_inference

class TestDetection(unittest.TestCase):
    def test_known_malicious_ip_rule(self):
        event = {
            'source_ip': '103.21.244.9',
            'destination_ip': '192.168.1.50',
            'destination_port': 443,
            'bytes_sent': 500,
            'action': 'allow'
        }
        res = evaluate_security_rules(event)
        self.assertEqual(res['severity'], 'critical')
        self.assertIn("RULE 5", res['rules_fired'][0])
        self.assertTrue(res['is_confirmed_malicious'])

    def test_data_exfiltration_rule(self):
        event = {
            'source_ip': '192.168.1.50',
            'destination_ip': '185.56.80.14',
            'destination_port': 443,
            'bytes_sent': 15000000, # 15 MB
            'action': 'allow'
        }
        res = evaluate_security_rules(event)
        self.assertEqual(res['category'], 'Data Exfiltration Indicator')
        self.assertEqual(res['severity'], 'critical')

    def test_brute_force_rule(self):
        event = {
            'source_ip': '45.142.212.33',
            'destination_ip': '192.168.1.50',
            'login_status': 'failure',
            'event_type': 'Failed Login Storm',
            'username': 'admin'
        }
        res = evaluate_security_rules(event, frequency_count=4)
        self.assertEqual(res['category'], 'Brute Force Indicator')
        self.assertEqual(res['severity'], 'high')

    def test_ml_inference(self):
        sample_df = pd.DataFrame([
            {
                'destination_port': 4444,
                'bytes_sent': 15000000,
                'bytes_received': 200,
                'protocol': 'TCP',
                'action': 'alert',
                'login_status': 'failure'
            }
        ])
        results = run_ml_inference(sample_df)
        self.assertEqual(len(results), 1)
        self.assertIn('anomaly_score', results[0])

if __name__ == '__main__':
    unittest.main()
