# Log Analiz Uygulaması

Log dosyası yükleme ve istatistik analizi yapan full-stack uygulama.

## Gereksinimler

- Python 3.10+
- Node.js 18+
- npm veya pnpm

---

## 1. Backend Çalıştırma

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Linux / macOS
pip install -r requirements.txt
uvicorn app.main:app --reload

# Bu site adresinden API test yapılabilir
Backend: http://127.0.0.1:8000/docs



## 2. Frontend Çalıştırma

cd frontend
npm install
npm run dev

# Bu site adresinden dosya yükleme ve istatistik görme sağlanır.
Frontend: http://localhost:3000

```
