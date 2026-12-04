import hashlib
import secrets
import time
from typing import Optional, Dict, Any

def hash_password(password: str, salt: Optional[str] = None) -> str:
    """Hash a password using salted SHA-256."""
    if not salt:
        salt = secrets.token_hex(16)
    hashed = hashlib.sha256((salt + password).encode('utf-8')).hexdigest()
    return f"{salt}:{hashed}"

def verify_password(password: str, stored_hash: str) -> bool:
    """Verify a plain password against the stored salt:hash string."""
    try:
        if not stored_hash or ":" not in stored_hash:
            return False
        salt, hashed = stored_hash.split(":", 1)
        return hashlib.sha256((salt + password).encode('utf-8')).hexdigest() == hashed
    except Exception:
        return False

def generate_session_token(username: str, role: str) -> str:
    """Generate a lightweight bearer-style session token."""
    timestamp = int(time.time())
    entropy = secrets.token_hex(16)
    payload = f"{username}:{role}:{timestamp}:{entropy}"
    signature = hashlib.sha256(payload.encode('utf-8')).hexdigest()[:32]
    return f"stnl_{entropy}_{signature}"
