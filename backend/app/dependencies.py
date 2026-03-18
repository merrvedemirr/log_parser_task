from fastapi import HTTPException

from app.storage import storage
from app.constant import ERR_NO_LOG_DATA
from app.models import LogEntry

def get_log_entries() -> list[LogEntry]:
    if not storage.has_data():
        raise HTTPException(status_code=400,detail=ERR_NO_LOG_DATA)
    return storage.get_all()