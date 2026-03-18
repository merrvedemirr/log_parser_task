from pydantic import BaseModel  
from datetime import datetime

# İlk önce Log Items Modeli oluşturuyoruz

class LogEntry(BaseModel):
    timestamp: datetime
    ip: str
    method: str
    path: str
    status: int

class IpCount(BaseModel):
    ip: str
    count: int

class PathCount(BaseModel):
    path: str
    count: int
