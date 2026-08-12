'use client';

import AppShell from '@/components/layout/AppShell';
import { DollarSign, ArrowDownLeft, ArrowUpRight, Calendar, Landmark } from 'lucide-react';

export default function FinancePage() {
  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-navy-900 border border-navy-800 p-6 rounded-2xl shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/60 flex items-center justify-center font-bold">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white font-heading">Gestão Financeira & DRE</h1>
            <p className="text-xs text-slate-400">Fluxo de caixa, contas a pagar para fornecedores e contas a receber</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-emerald-400 uppercase">Receitas Mês Atual</span>
          <div className="text-2xl font-mono font-extrabold text-emerald-400">R$ 142.500,00</div>
        </div>
        <div className="p-5 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-rose-400 uppercase">Contas a Pagar (Mês)</span>
          <div className="text-2xl font-mono font-extrabold text-rose-400">R$ 92.800,00</div>
        </div>
        <div className="p-5 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-blue-400 uppercase">Resultado Operacional</span>
          <div className="text-2xl font-mono font-black text-blue-400">R$ 49.700,00</div>
        </div>
      </div>
    </AppShell>
  );
}
