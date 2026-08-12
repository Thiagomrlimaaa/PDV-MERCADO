'use client';

import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  subtext?: string;
  icon: React.ElementType;
}

export function StatCard({ title, value, change, isPositive, subtext, icon: Icon }: StatCardProps) {
  return (
    <div className="bg-white border border-slate-200/90 p-5 rounded-card shadow-sm hover:shadow-md transition-all space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">{title}</span>
        <div className="p-2.5 bg-sky-50 text-[#0284C7] border border-sky-200/80 rounded-button shadow-2xs">
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div>
        <div className="text-2xl font-black text-slate-900 font-mono tracking-tight">{value}</div>
        {(change || subtext) && (
          <div className="flex items-center gap-1.5 mt-1 text-xs">
            {change && (
              <span className={`font-bold flex items-center ${isPositive ? 'text-emerald-600' : 'text-amber-600'}`}>
                {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {change}
              </span>
            )}
            {subtext && <span className="text-slate-500 font-semibold">{subtext}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
