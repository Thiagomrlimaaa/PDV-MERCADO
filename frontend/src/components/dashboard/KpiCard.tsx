'use client';

import React from 'react';

export interface KpiCardProps {
  title: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  subtext: string;
  accentColor: 'green' | 'blue' | 'amber' | 'red';
  icon: React.ElementType;
}

export function KpiCard({
  title,
  value,
  change,
  isPositive,
  subtext,
  accentColor,
  icon: Icon,
}: KpiCardProps) {
  const accentStyles = {
    green: {
      border: 'border-l-4 border-l-emerald-600',
      iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-200/80',
      changeText: 'text-emerald-600',
      arrow: '↗',
    },
    blue: {
      border: 'border-l-4 border-l-[#2563EB]',
      iconBg: 'bg-blue-50 text-[#2563EB] border border-blue-200/80',
      changeText: 'text-emerald-600',
      arrow: '↗',
    },
    amber: {
      border: 'border-l-4 border-l-amber-500',
      iconBg: 'bg-amber-50 text-amber-600 border border-amber-200/80',
      changeText: 'text-emerald-600',
      arrow: '↗',
    },
    red: {
      border: 'border-l-4 border-l-rose-600',
      iconBg: 'bg-rose-50 text-rose-600 border border-rose-200/80',
      changeText: 'text-rose-600',
      arrow: '↘',
    },
  };

  const style = accentStyles[accentColor];

  return (
    <div className={`bg-white border border-slate-200/90 rounded-card p-5 shadow-xs hover:shadow-sm transition-all space-y-3 ${style.border}`}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider">
          {title}
        </span>
        <div className={`w-9 h-9 rounded-full ${style.iconBg} flex items-center justify-center flex-shrink-0 shadow-2xs`}>
          <Icon className="w-4.5 h-4.5" />
        </div>
      </div>

      <div className="space-y-1">
        <div className="text-2xl sm:text-3xl font-black font-mono text-slate-900 tracking-tight">
          {value}
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <span className={`font-mono font-bold ${style.changeText}`}>
            {style.arrow} {change}
          </span>
          <span className="text-slate-500">{subtext}</span>
        </div>
      </div>
    </div>
  );
}
