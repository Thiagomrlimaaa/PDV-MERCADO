'use client';

import React, { useState } from 'react';
import { ChevronDown, BarChart3 } from 'lucide-react';

interface HourlyData {
  hour: string;
  value: number; // 0 to 1000
}

export function SalesByHourChart() {
  const [filter, setFilter] = useState('Hoje');

  const hourlyData: HourlyData[] = [
    { hour: '06h', value: 50 },
    { hour: '07h', value: 120 },
    { hour: '08h', value: 380 },
    { hour: '09h', value: 680 },
    { hour: '10h', value: 890 },
    { hour: '11h', value: 820 },
    { hour: '12h', value: 710 },
    { hour: '13h', value: 790 },
    { hour: '14h', value: 630 },
    { hour: '15h', value: 480 },
    { hour: '16h', value: 320 },
    { hour: '17h', value: 510 },
    { hour: '18h', value: 390 },
    { hour: '19h', value: 210 },
    { hour: '20h', value: 150 },
    { hour: '21h', value: 80 },
    { hour: '22h', value: 30 },
  ];

  const maxValue = 1000;

  return (
    <div className="bg-white border border-slate-200/90 rounded-card p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-slate-700" />
          <h3 className="text-sm font-bold text-slate-900 font-heading">
            Vendas por Hora <span className="text-slate-400 font-normal">• Hoje</span>
          </h3>
        </div>

        <button className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-button text-xs font-semibold text-slate-700 transition-colors cursor-pointer">
          <span>{filter}</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>

      {/* Chart Grid */}
      <div className="pt-2">
        {/* Y Axis Grid Lines */}
        <div className="relative h-44 flex flex-col justify-between border-b border-slate-200 text-[10px] font-mono text-slate-400">
          <div className="flex items-center justify-between border-b border-slate-100/80 pb-1">
            <span>1000</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-100/80 pb-1">
            <span>750</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-100/80 pb-1">
            <span>500</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-100/80 pb-1">
            <span>250</span>
          </div>
          <div className="flex items-center justify-between">
            <span>0</span>
          </div>

          {/* Bars Positioned Absolute */}
          <div className="absolute inset-0 pt-3 flex items-end justify-between px-6 gap-1">
            {hourlyData.map((item, idx) => {
              const heightPercent = (item.value / maxValue) * 100;
              // Subtle blue color gradient based on value
              const isPeak = item.value >= 700;

              return (
                <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                  {/* Tooltip on hover */}
                  <div className="absolute -top-8 bg-slate-900 text-white text-[10px] font-mono py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none whitespace-nowrap shadow-xs">
                    R$ {item.value * 5}
                  </div>

                  <div
                    className={`w-full max-w-[18px] rounded-t-sm transition-all duration-300 ${
                      isPeak ? 'bg-[#2563EB]' : 'bg-[#60A5FA]/70 group-hover:bg-[#2563EB]'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* X Axis Labels */}
        <div className="flex justify-between px-6 pt-2 text-[9px] font-mono text-slate-400">
          {hourlyData.map((item, idx) => (
            <span key={idx} className="w-full text-center">
              {item.hour}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
