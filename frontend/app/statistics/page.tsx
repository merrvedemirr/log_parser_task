"use client";

import { useLogStats } from "@/hooks/useLogStats";
import Link from "next/link";
import { BarChartCard } from "@/components/BarChartCard";
import { PieChartCard } from "@/components/PieChartCard";

export default function StatisticsPage() {
  const { topIps, statusCodes, topPaths, isLoading, error } = useLogStats();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-pulse flex flex-col gap-4 w-64">
          <div className="h-4 bg-slate-200 rounded w-3/4" />
          <div className="h-4 bg-slate-200 rounded w-1/2" />
          <div className="h-4 bg-slate-200 rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md text-center py-12">
        <div className="p-6 bg-amber-50 border border-amber-100 rounded-xl">
          <p className="text-amber-800 font-medium">{error}</p>
          <Link
            href="/upload"
            className="mt-4 inline-block py-2 px-4 bg-amber-100 text-amber-800 rounded-lg font-medium hover:bg-amber-200 transition-colors"
          >
            Log dosyası yükle
          </Link>
        </div>
      </div>
    );
  }

  const statusData = Object.entries(statusCodes).map(([name, value]) => ({
    name: `HTTP ${name}`,
    value,
  }));

  const ipData = topIps.map(({ ip, count }) => ({ name: ip, count }));
  const pathData = topPaths.map(({ path, count }) => ({ name: path, count }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">İstatistikler</h1>
        <p className="text-slate-500 text-sm mt-1">Log verilerinizin özeti</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BarChartCard
          title="En Çok İstek Atan IP Adresleri"
          data={ipData}
          barColor="#3b82f6"
          yAxisWidth={120}
          className="lg:col-span-2"
        />

        <PieChartCard title="Status Code Dağılımı" data={statusData} />

        <BarChartCard
          title="En Çok Çağrılan Endpointler"
          data={pathData}
          barColor="#8b5cf6"
          yAxisWidth={140}
        />
      </div>
    </div>
  );
}
