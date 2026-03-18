"use client";

import { useState } from "react";
import { useLogUpload } from "@/hooks/useLogUpload";
import Link from "next/link";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const { upload, isLoading, error, data, reset } = useLogUpload();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    reset();
    try {
      await upload(file);
    } catch {
      // Hata mutation tarafından yakalanır, error state güncellenir
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-slate-800 mb-2">
        Log Dosyası Yükle
      </h1>
      <p className="text-slate-500 text-sm mb-6">
        .log veya .txt formatında log dosyanızı seçin
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-slate-300 hover:bg-slate-50/50 transition-colors">
          <input
            type="file"
            accept=".log,.txt"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-100 file:text-slate-700 file:font-medium hover:file:bg-slate-200"
          />
          {file && (
            <p className="mt-2 text-sm text-slate-600">
              Seçilen: <span className="font-medium">{file.name}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={!file || isLoading}
          className="w-full py-3 px-4 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? "Yükleniyor..." : "Yükle"}
        </button>
      </form>

      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {data && (
        <div className="mt-6 p-5 bg-emerald-50 border border-emerald-100 rounded-xl">
          <p className="font-medium text-emerald-800">{data.message}</p>
          <div className="mt-2 flex gap-4 text-sm text-emerald-700">
            <span>Parse: {data.parsed_lines}</span>
            <span>Başarısız: {data.failed_lines}</span>
          </div>
          <Link
            href="/statistics"
            className="mt-3 inline-flex items-center gap-1 text-emerald-700 font-medium hover:text-emerald-900"
          >
            İstatistiklere git
            <span aria-hidden>→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
