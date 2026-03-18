from app.models import LogEntry

# Şuan için Cache olarak kullanalım

class LogStorage:
    def __init__(self):
        self._entries: list[LogEntry] = []

    def clear(self):
        self._entries.clear()

    def add(self, entry: LogEntry):
        self._entries.append(entry)

    def get_all(self) -> list[LogEntry]:
        return self._entries.copy()
    
    def has_data(self) -> bool:
        return bool(self._entries)

storage = LogStorage()