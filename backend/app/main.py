from collections import Counter
from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from app.parser import parse_log_line
from app.storage import storage
from app.constant import ALLOWED_EXTENSIONS, ENCODING, ERR_INVALID_EXTENSION, ERR_INVALID_ENCODING
from app.models import IpCount, LogEntry, PathCount
from app.dependencies import get_log_entries
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Log Analiz Uygulaması")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/logs/upload")
async def upload_log_file(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(ALLOWED_EXTENSIONS):
        raise HTTPException(status_code=400, detail=ERR_INVALID_EXTENSION)


    try:
        content_str = (await file.read()).decode(ENCODING)
    except UnicodeDecodeError:
        raise HTTPException(status_code=400, detail=ERR_INVALID_ENCODING)


    lines = content_str.splitlines()
    storage.clear()

    parsed, failed = 0, 0
    for line in lines:
        if not line.strip():
            continue
        try:
            storage.add(parse_log_line(line))
            parsed += 1
        except ValueError:
            failed += 1

    storage.set_upload_summary(parsed, failed)

    return {
        "message": "Log dosyası başarıyla yüklendi",
        "filename": file.filename,
        "total_lines": len(lines),
        "parsed_lines": parsed,
        "failed_lines": failed,
    }

@app.get("/stats/top-ips", response_model=list[IpCount])
def get_top_ips(entries: list[LogEntry] = Depends(get_log_entries)):
    ip_counts = Counter(e.ip for e in entries)
    return [{"ip": ip, "count": n} for ip, n in ip_counts.most_common(5)]

@app.get("/stats/status-codes")
def get_status_codes(entries: list[LogEntry] = Depends(get_log_entries)):
    counts = Counter(e.status for e in entries)
    return {str(code): count for code, count in sorted(counts.items())}

@app.get("/stats/top-paths", response_model=list[PathCount])
def get_top_paths(entries: list[LogEntry] = Depends(get_log_entries)):
    path_counts = Counter(e.path for e in entries)
    return [{"path": path, "count": n} for path, n in path_counts.most_common(5)]
