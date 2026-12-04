import os
import pandas as pd
import json
import re
from datetime import datetime
from typing import Dict, Any, Tuple, List

COLUMN_SYNONYMS = {
    'source_ip': ['source_ip', 'src_ip', 'sourceaddress', 'src', 'client_ip', 'source', 'c_ip', 'ip_src'],
    'destination_ip': ['destination_ip', 'dst_ip', 'destinationaddress', 'dst', 'server_ip', 'destination', 'cs_ip', 'ip_dst'],
    'timestamp': ['timestamp', 'event_time', 'time', 'datetime', 'date', 'log_time', 'event_timestamp'],
    'username': ['username', 'user', 'account', 'user_id', 'usr', 'account_name', 'login_user'],
    'event_type': ['event_type', 'event', 'action', 'message', 'activity', 'event_name', 'signature', 'rule_name'],
    'protocol': ['protocol', 'proto', 'network_protocol'],
    'source_port': ['source_port', 'src_port', 'sport', 'client_port'],
    'destination_port': ['destination_port', 'dst_port', 'dport', 'port', 'server_port'],
    'bytes_sent': ['bytes_sent', 'bytes_out', 'sent_bytes', 'out_bytes', 'sc_bytes'],
    'bytes_received': ['bytes_received', 'bytes_in', 'rcvd_bytes', 'in_bytes', 'cs_bytes'],
    'login_status': ['login_status', 'result', 'status', 'auth_result', 'outcome'],
    'severity': ['severity', 'level', 'priority', 'risk_severity'],
    'asset_criticality': ['asset_criticality', 'criticality', 'tier', 'asset_tier']
}

def auto_detect_mapping(columns: List[str]) -> Dict[str, str]:
    mapping = {}
    lower_cols = {c.lower().replace('-', '_').replace(' ', '_'): c for c in columns}
    
    for standard_field, synonyms in COLUMN_SYNONYMS.items():
        for syn in synonyms:
            if syn in lower_cols:
                mapping[standard_field] = lower_cols[syn]
                break
    return mapping

def parse_uploaded_file(file_path: str, filename: str) -> Tuple[pd.DataFrame, Dict[str, Any]]:
    ext = os.path.splitext(filename)[1].lower()
    
    if ext == '.csv' or ext == '.tsv':
        sep = '\t' if ext == '.tsv' else ','
        df = pd.read_csv(file_path, sep=sep, encoding='utf-8', on_bad_lines='skip')
    elif ext == '.json':
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        if isinstance(data, list):
            df = pd.DataFrame(data)
        elif isinstance(data, dict):
            # If JSON has a records/data key
            for key in ['events', 'data', 'logs', 'records']:
                if key in data and isinstance(data[key], list):
                    df = pd.DataFrame(data[key])
                    break
            else:
                df = pd.DataFrame([data])
        else:
            df = pd.DataFrame()
    elif ext in ['.log', '.txt']:
        # Parse common web / syslog log formats
        lines = []
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            for l in f.readlines()[:10000]:
                lines.append(l.strip())
                
        # Try regex parsing for common Apache/Nginx web logs
        # e.g.: 103.21.244.9 - - [16/Nov/2026:14:02:10 +0000] "GET /path HTTP/1.1" 200 4522
        parsed_rows = []
        web_pattern = re.compile(r'^(\S+) \S+ \S+ \[(.*?)\] "(.*?)" (\d{3}) (\S+)')
        for line in lines:
            m = web_pattern.match(line)
            if m:
                ip, ts, req, status, size = m.groups()
                parts = req.split(' ')
                method = parts[0] if len(parts) > 0 else 'GET'
                path = parts[1] if len(parts) > 1 else '/'
                parsed_rows.append({
                    'source_ip': ip,
                    'destination_ip': '192.168.1.50',
                    'timestamp': ts,
                    'event_type': f"{method} {path}",
                    'action': 'allow' if status.startswith('2') else 'denied' if status.startswith('4') else 'alert',
                    'bytes_received': int(size) if size.isdigit() else 0,
                    'bytes_sent': 450,
                    'destination_port': 443,
                    'protocol': 'HTTPS'
                })
            else:
                # Fallback: extract IPs and keywords
                ip_match = re.findall(r'\b(?:\d{1,3}\.){3}\d{1,3}\b', line)
                src = ip_match[0] if len(ip_match) > 0 else '127.0.0.1'
                dst = ip_match[1] if len(ip_match) > 1 else '192.168.1.1'
                parsed_rows.append({
                    'source_ip': src,
                    'destination_ip': dst,
                    'timestamp': datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S'),
                    'event_type': line[:120],
                    'action': 'alert' if 'error' in line.lower() or 'fail' in line.lower() else 'allow',
                    'bytes_received': len(line),
                    'bytes_sent': 64,
                    'destination_port': 80,
                    'protocol': 'TCP'
                })
        df = pd.DataFrame(parsed_rows)
    else:
        raise ValueError(f"Unsupported file format: {ext}")

    meta = {
        'total_rows': int(len(df)),
        'total_columns': int(len(df.columns)),
        'columns': list(df.columns),
        'missing_values': {col: int(df[col].isna().sum()) for col in df.columns},
        'duplicate_rows': int(df.duplicated().sum()),
        'suggested_mapping': auto_detect_mapping(list(df.columns)),
        'preview': df.head(15).fillna('').to_dict(orient='records')
    }
    return df, meta
