'use client';

import React from 'react';
import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';

interface SaleItem {
  id: string;
  time: string;
  method: 'PIX' | 'DINHEIRO' | 'DÉBITO' | 'CRÉDITO';
  items: string;
  total: string;
  status: string;
}

export function RecentSalesCard() {
  const sales: SaleItem[] = [
    { id: '#1524', time: '15:24', method: 'PIX', items: 'Banana Prata (1.2kg), Leite 1L', total: 'R$ 18,17', status: 'Concluída' },
    { id: '#1523', time: '15:18', method: 'DINHEIRO', items: 'Arroz 5kg, Feijão Carioca 1kg', total: 'R$ 34,90', status: 'Concluída' },
    { id: '#1522', time: '15:02', method: 'DÉBITO', items: 'Maçã Fuji (0.8kg)', total: 'R$ 7,19', status: 'Concluída' },
    { id: '#1521', time: '14:55', method: 'CRÉDITO', items: 'Café Pilão 500g, Açúcar 1kg', total: 'R$ 25,40', status: 'Concluída' },
    { id: '#1520', time: '14:41', method: 'PIX', items: 'Sabão OMO 1.6kg', total: 'R$ 16,90', status: 'Concluída' },
  ];

  const getBadgeStyle = (method: string) => {
    switch (method) {
      case 'PIX':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'DINHEIRO':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'DÉBITO':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'CRÉDITO':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-card p-5 shadow-xs space-y-4 flex flex-col justify-between h-full">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-slate-700" />
            <h3 className="text-sm font-bold text-slate-900 font-heading">
              Últimas Vendas no Caixa
            </h3>
          </div>

          <Link href="/sales" className="text-xs font-semibold text-[#2563EB] hover:underline">
            Ver histórico
          </Link>
        </div>

        {/* List of Recent Sales */}
        <div className="divide-y divide-slate-100">
          {sales.map((sale) => (
            <div key={sale.id} className="py-3 flex items-center justify-between gap-3 text-xs">
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-slate-900">{sale.id}</span>
                  <span className="text-slate-400 font-mono text-[11px]">{sale.time}</span>
                  <span className={`px-1.5 py-0.2 text-[10px] font-extrabold border rounded-md ${getBadgeStyle(sale.method)}`}>
                    {sale.method}
                  </span>
                </div>
                <p className="text-slate-600 truncate font-medium">{sale.items}</p>
              </div>

              <div className="text-right flex-shrink-0">
                <span className="font-mono font-black text-slate-900 text-sm block">
                  {sale.total}
                </span>
                <span className="text-[10px] font-bold text-emerald-600">
                  {sale.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Link */}
      <div className="pt-2 text-center border-t border-slate-100">
        <Link href="/sales" className="block text-center text-xs font-bold text-[#2563EB] hover:underline py-1">
          Ver mais vendas
        </Link>
      </div>
    </div>
  );
}
