from datetime import datetime
from app.models import LogEntry

def parse_log_line(line: str) -> LogEntry:
    parts = line.strip().split()

    if len(parts) != 5:
        raise ValueError(f"Geçersiz log formati (5 alan bekleniyor, {len(parts)} bulundu): {line[:50]}...")
    
    #satırdaki veri alanları
    timestamp_str, ip, method, path, status_str = parts

    # Z -> UTC
    timestamp = datetime.fromisoformat(timestamp_str.replace("Z", "+00:00"))
    status = int(status_str)

    return LogEntry(
        timestamp=timestamp,
        ip=ip,
        method=method,
        path=path,
        status=status
    )