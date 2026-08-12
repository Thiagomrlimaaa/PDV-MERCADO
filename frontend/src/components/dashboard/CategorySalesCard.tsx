'use client';

import React, { useState } from 'react';
import { Layers, ChevronDown } from 'lucide-react';

interface CategoryItem {
  name: string;
  count: string;
  total: string;
  percent: number;
}

export function CategorySalesCard() {
  const [filter, setFilter] = useState('Hoje');

  const categories: CategoryItem[] = [
    { name: 'Hortifruti', count: '64 vendas', total: 'R$ 1.840,00', percent: 75 },
    { name: 'Laticínios', count: '42 vendas', total: 'R$ 1.120,00', percent: 52 },
    { name: 'Mercearia', count: '31 vendas', total: 'R$ 980,00', percent: 42 },
    { name: 'Bebidas', count: '28 vendas', total: 'R$ 910,00', percent: 38 },
    { name: 'Limpeza', count: '18 vendas', total: 'R$ 520,00', percent: 24 },
    { name: 'Outros', count: '12 vendas', total: 'R$ 180,00', percent: 14 },
  ];

  return (
    <div className="bg-white border border-slate-200/90 rounded-card p-5 shadow-xs space-y-4">
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-slate-700" />
          <h3 className="text-sm font-bold text-slate-900 font-heading">
            Vendas por Categoria
          </h3>
        </div>

        <div className="relative">
          <button className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-button text-xs font-semibold text-slate-700 transition-colors cursor-pointer">
            <span>{filter}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Category Sales List */}
      <div className="space-y-3.5">
        {categories.map((cat, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">{cat.name}</span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-slate-500 font-medium">{cat.count}</span>
                <span className="font-mono font-bold text-slate-900">{cat.total}</span>
              </div>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2563EB] rounded-full transition-all duration-500"
                style={{ width: `${cat.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer Link */}
      <div className="pt-2 text-center border-t border-slate-100">
        <button className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-button text-xs font-bold transition-all cursor-pointer">
          Ver todas as categorias
        </button>
      </div>
    </div>
  );
}
