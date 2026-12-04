import urllib.request

try:
    resp = urllib.request.urlopen('http://localhost:8000/', timeout=5)
    print("Server response code:", resp.status)
    content = resp.read().decode('utf-8', errors='ignore')
    print("Page length:", len(content))
    print("Title in HTML:", 'SentinelAI' in content)
except Exception as e:
    print("Error:", e)
