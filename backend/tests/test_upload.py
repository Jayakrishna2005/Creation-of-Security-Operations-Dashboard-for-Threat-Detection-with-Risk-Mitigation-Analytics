import unittest
import os
from backend.app.core.config import settings
from backend.app.services.upload_service import parse_uploaded_file, auto_detect_mapping

class TestUpload(unittest.TestCase):
    def test_auto_detect_mapping(self):
        cols = ['src_ip', 'dst_ip', 'dport', 'user', 'time', 'bytes_out']
        mapping = auto_detect_mapping(cols)
        self.assertEqual(mapping.get('source_ip'), 'src_ip')
        self.assertEqual(mapping.get('destination_ip'), 'dst_ip')
        self.assertEqual(mapping.get('destination_port'), 'dport')
        self.assertEqual(mapping.get('username'), 'user')

    def test_parse_csv_file(self):
        csv_path = os.path.join(settings.DATA_DIR, 'synthetic_security_logs.csv')
        if os.path.exists(csv_path):
            df, meta = parse_uploaded_file(csv_path, 'synthetic_security_logs.csv')
            self.assertGreaterEqual(meta['total_rows'], 1000)
            self.assertIn('source_ip', meta['columns'])

if __name__ == '__main__':
    unittest.main()
