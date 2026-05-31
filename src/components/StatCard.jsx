import { TrendingDown, TrendingUp } from 'lucide-react';

export default function StatCard({ label, value, change, trend, icon: Icon }) {
  const isUp = trend === 'up';

  return (
    <div className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ifm-color-emphasis-500)]">{label}</span>
        {Icon ? (
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0D649A]">
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
      </div>
      <div className="mb-2 text-3xl font-bold text-[#0D649A]">{value}</div>
      {change ? (
        <div className="mt-2 flex items-center gap-1.5">
          <div className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-bold ${isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
            {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span>{change}</span>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ifm-color-emphasis-500)]">vs last month</span>
        </div>
      ) : null}
    </div>
  );
}
