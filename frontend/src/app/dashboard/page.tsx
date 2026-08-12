'use client';

import React from 'react';
import AppShell from '@/components/layout/AppShell';
import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import Link from 'next/link';
import { KpiCard } from '@/components/dashboard/KpiCard';
import { CategorySalesCard } from '@/components/dashboard/CategorySalesCard';
import { RecentSalesCard } from '@/components/dashboard/RecentSalesCard';
import { OperationalAlertsCard } from '@/components/dashboard/OperationalAlertsCard';
import { SalesByHourChart } from '@/components/dashboard/SalesByHourChart';

export default function ProfessionalDashboardPage() {
  const kpis = [
    {
      title: 'FATURAMENTO HOJE',
      value: 'R$ 4.850,00',
      change: '14,2%',
      isPositive: true,
      subtext: 'vs. ontem (R$ 4.246,00)',
      accentColor: 'green' as const,
      icon: DollarSign,
    },
    {
      title: 'VENDAS REALIZADAS',
      value: '126',
      change: '8,4%',
      isPositive: true,
      subtext: 'Ticket médio R$ 38,49',
      accentColor: 'blue' as const,
      icon: ShoppingCart,
    },
    {
      title: 'MARGEM BRUTA MÉDIA',
      value: '34,8%',
      change: '1,2%',
      isPositive: true,
      subtext: 'Lucro estimado R$ 1.687,80',
      accentColor: 'amber' as const,
      icon: TrendingUp,
    },
    {
      title: 'RUPTURA / ESTOQUE BAIXO',
      value: '6 produtos',
      change: '2 itens',
      isPositive: false,
      subtext: '3 hortifrúti perecíveis',
      accentColor: 'red' as const,
      icon: AlertTriangle,
    },
  ];

  return (
    <AppShell>
      {/* Dashboard Top Title Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black font-heading text-slate-900 tracking-tight">
            Painel de Gestão
          </h1>
          <p className="text-xs font-semibold text-slate-500 mt-1">
            Mercado Central LTDA • Acompanhamento em tempo real
          </p>
        </div>

        <Link href="/pos">
          <button className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-extrabold text-xs rounded-button shadow-sm hover:shadow transition-all cursor-pointer active:scale-95 flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            <span>Abrir Caixa [PDV]</span>
          </button>
        </Link>
      </div>

      {/* 4 KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <KpiCard
            key={idx}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            isPositive={kpi.isPositive}
            subtext={kpi.subtext}
            accentColor={kpi.accentColor}
            icon={kpi.icon}
          />
        ))}
      </div>

      {/* Main Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (1.25fr / 7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <CategorySalesCard />
          <OperationalAlertsCard />
        </div>

        {/* Right Column (0.95fr / 5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <RecentSalesCard />
          <SalesByHourChart />
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-medium gap-2">
        <p>© 2024 SaaS PDV • Todos os direitos reservados.</p>
        <p className="font-mono">Versão 1.0.0</p>
      </footer>
    </AppShell>
  );
}
