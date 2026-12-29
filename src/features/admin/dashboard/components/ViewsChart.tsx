'use client';

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DashboardSummary } from '@/common/interfaces';

const axis = { fill: 'hsl(var(--muted))', fontSize: 12 };

export default function ViewsChart({ data }: { data: DashboardSummary['chartData'] }) {
  return (
    <>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
            <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tick={axis} tickMargin={8} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={axis} />
            <Tooltip
              cursor={{ stroke: 'hsl(var(--muted))' }}
              formatter={(value) => [value, 'Lượt xem']}
              labelFormatter={(label) => `Ngày ${label}`}
              contentStyle={{
                background: 'hsl(var(--surface))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 7,
              }}
              itemStyle={{ color: 'hsl(var(--foreground))' }}
              labelStyle={{ color: 'hsl(var(--muted))' }}
            />
            <Line
              dataKey="views"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{
                r: 4,
                fill: 'hsl(var(--primary))',
                stroke: 'hsl(var(--surface))',
                strokeWidth: 2,
              }}
              activeDot={{ r: 6 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-muted hover:text-foreground">Xem dạng bảng</summary>
        <table className="mt-3 w-full max-w-xs">
          <thead>
            <tr className="border-b text-left text-muted">
              <th className="py-1.5 font-normal">Ngày</th>
              <th className="py-1.5 text-right font-normal">Lượt xem</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.date} className="border-b last:border-0">
                <td className="py-1.5">{row.date}</td>
                <td className="py-1.5 text-right tabular-nums">{row.views}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
