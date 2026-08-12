'use client';

import React from 'react';
import { AlertTriangle, TrendingDown, Leaf } from 'lucide-react';
import Link from 'next/link';

export function OperationalAlertsCard() {
  const alerts = [
    {
      icon: AlertTriangle,
      color: 'amber',
      title: 'Estoque baixo',
      desc: '4 produtos com estoque abaixo do mínimo.',
      actionText: 'Ver produtos',
      href: '/inventory',
    },
    {
      icon: TrendingDown,
      color: 'amber',
      title: 'Produtos sem venda',
      desc: '12 produtos sem venda nos últimos 30 dias.',
      actionText: 'Analisar',
      href: '/products',
    },
    {
      icon: Leaf,
      color: 'emerald',
      title: 'Hortifruti perecível',
      desc: '3 itens próximos do vencimento.',
      actionText: 'Ver itens',
      href: '/inventory',
    },
  ];

  return (
    <div className="bg-white border border-slate-200/90 rounded-card p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <AlertTriangle className="w-4 h-4 text-amber-500" />
        <h3 className="text-sm font-bold text-slate-900 font-heading">
          Alertas Operacionais
        </h3>
      </div>

      {/* Alert Rows */}
      <div className="space-y-3">
        {alerts.map((alert, idx) => {
          const Icon = alert.icon;
          return (
            <div
              key={idx}
              className="p-3.5 bg-slate-50/80 border border-slate-200/80 rounded-button flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    alert.color === 'emerald'
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/80'
                      : 'bg-amber-50 text-amber-600 border border-amber-200/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 leading-snug">{alert.title}</h4>
                  <p className="text-slate-500 text-[11px] font-medium">{alert.desc}</p>
                </div>
              </div>

              <Link
                href={alert.href}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-button shadow-2xs transition-colors flex-shrink-0"
              >
                {alert.actionText}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
