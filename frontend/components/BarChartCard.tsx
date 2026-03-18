"use client";

import {
  BarChart as RechartsBar,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type BarChartCardProps = {
  title: string;
  data: { name: string; count: number }[];
  barColor?: string;
  yAxisWidth?: number;
  className?: string;
};

const TOOLTIP_STYLE = {
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
} as const;

export function BarChartCard({
  title,
  data,
  barColor = "#3b82f6",
  yAxisWidth = 120,
  className = "",
}: BarChartCardProps) {
  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 p-6 shadow-sm ${className}`}
    >
      <h2 className="text-lg font-semibold text-slate-800 mb-4">{title}</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBar
            data={data}
            layout="vertical"
            margin={{ left: 20, right: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="name"
              width={yAxisWidth}
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "#f1f5f9" }}
              contentStyle={TOOLTIP_STYLE}
            />
            <Bar dataKey="count" fill={barColor} radius={[0, 4, 4, 0]} />
          </RechartsBar>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
