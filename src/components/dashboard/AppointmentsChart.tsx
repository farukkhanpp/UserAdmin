"use client";

import { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Appointment } from "@/types/doctor.types";

function formatDay(dateStr: string) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function AppointmentsChart({ history }: { history: Appointment[] }) {
  const data = useMemo(() => {
    const counts = new Map<string, number>();
    history.forEach((appt) => {
      const key = appt.date || "Unknown";
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return Array.from(counts.entries())
      .sort((a, b) => (a[0] > b[0] ? 1 : -1))
      .map(([date, count]) => ({ date: formatDay(date), count }));
  }, [history]);

  if (data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center text-sm text-ink/40">
        Book an appointment to see your activity here.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="apptGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EB5127" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#EB5127" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 6" stroke="#E9E3D6" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: "#0E2A2B99" }}
          axisLine={{ stroke: "#E9E3D6" }}
          tickLine={false}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 11, fill: "#0E2A2B99" }}
          axisLine={false}
          tickLine={false}
          width={28}
        />
        <Tooltip
          cursor={{ stroke: "#1F6F6B", strokeWidth: 1, strokeDasharray: "3 3" }}
          contentStyle={{
            borderRadius: 5,
            border: "1px solid #E9E3D6",
            fontSize: 12,
            boxShadow: "0 8px 24px -8px rgba(14,42,43,0.15)",
          }}
          labelStyle={{ fontWeight: 700, color: "#0E2A2B" }}
          formatter={(value: number) => [`${value} booking${value === 1 ? "" : "s"}`, ""]}
        />
        <Area
          type="monotone"
          dataKey="count"
          stroke="#EB5127"
          strokeWidth={2.5}
          fill="url(#apptGradient)"
          isAnimationActive
          animationDuration={1100}
          animationEasing="ease-out"
          dot={{ r: 3, fill: "#EB5127", strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
