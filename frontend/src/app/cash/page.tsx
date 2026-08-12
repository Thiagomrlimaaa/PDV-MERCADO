'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Banknote, ArrowUpRight, ArrowDownRight, Lock, Unlock, X, ShieldCheck } from 'lucide-react';

export default function CashPage() {
  const [openingBalance] = useState(100.00);
  const [salesCash] = useState(450.00);
  const [sangrias, setSangrias] = useState<number[]>([100.00]);
  const [suprimentos, setSuprimentos] = useState<number[]>([50.00]);

  const totalSangria = sangrias.reduce((a, b) => a + b, 0);
  const totalSuprimento = suprimentos.reduce((a, b) => a + b, 0);
  const expectedBalance = openingBalance + salesCash + totalSuprimento - totalSangria;

  const [showSangriaModal, setShowSangriaModal] = useState(false);
  const [showSuprimentoModal, setShowSuprimentoModal] = useState(false);
  const [showCloseCashModal, setShowCloseCashModal] = useState(false);

  const [amountInput, setAmountInput] = useState('50.00');
  const [reasonInput, setReasonInput] = useState('');
  const [countedAmountInput, setCountedAmountInput] = useState('');
  const [closedResult, setClosedResult] = useState<{ expected: number; reported: number; diff: number } | null>(null);

  const handleAddSangria = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amountInput) || 0;
    if (val <= 0) return;
    setSangrias((prev) => [...prev, val]);
    setShowSangriaModal(false);
    setAmountInput('50.00');
    setReasonInput('');
  };

  const handleAddSuprimento = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amountInput) || 0;
    if (val <= 0) return;
    setSuprimentos((prev) => [...prev, val]);
    setShowSuprimentoModal(false);
    setAmountInput('50.00');
    setReasonInput('');
  };

  const handleCloseCash = (e: React.FormEvent) => {
    e.preventDefault();
    const reported = parseFloat(countedAmountInput) || 0;
    const diff = reported - expectedBalance;
    setClosedResult({ expected: expectedBalance, reported, diff });
    setShowCloseCashModal(false);
  };

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-navy-900 border border-navy-800 p-6 rounded-2xl shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/60 flex items-center justify-center font-bold">
            <Banknote className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white font-heading">Gestão de Caixa</h1>
            <p className="text-xs text-slate-400">Sessão ativa #01 • Operador caixa1 (Aberto às 08:00)</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowSangriaModal(true)}
            className="px-4 py-2.5 bg-navy-800 hover:bg-navy-700 border border-navy-700 text-rose-400 font-bold text-xs rounded-xl transition-all"
          >
            - Sangria (Retirada)
          </button>
          <button
            onClick={() => setShowSuprimentoModal(true)}
            className="px-4 py-2.5 bg-navy-800 hover:bg-navy-700 border border-navy-700 text-emerald-400 font-bold text-xs rounded-xl transition-all"
          >
            + Suprimento (Entrada)
          </button>
          <button
            onClick={() => setShowCloseCashModal(true)}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-600/20 transition-all flex items-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5" /> Fechar Caixa (Cego)
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase">Fundo de Abertura</span>
          <div className="text-2xl font-mono font-extrabold text-white">R$ {openingBalance.toFixed(2)}</div>
        </div>
        <div className="p-5 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-emerald-400 uppercase">Vendas em Dinheiro</span>
          <div className="text-2xl font-mono font-extrabold text-emerald-400">R$ {salesCash.toFixed(2)}</div>
        </div>
        <div className="p-5 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-rose-400 uppercase">Total Sangrias</span>
          <div className="text-2xl font-mono font-extrabold text-rose-400">- R$ {totalSangria.toFixed(2)}</div>
        </div>
        <div className="p-5 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-blue-400 uppercase">Saldo Esperado Gaveta</span>
          <div className="text-2xl font-mono font-black text-blue-400">R$ {expectedBalance.toFixed(2)}</div>
        </div>
      </div>

      {/* Fechamento Resultado Alert */}
      {closedResult && (
        <div className="p-6 bg-navy-900 border border-navy-800 rounded-2xl space-y-4 animate-fade-up">
          <div className="flex items-center gap-2 border-b border-navy-800 pb-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Resultado da Conferência de Caixa</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center font-mono">
            <div className="p-3 bg-navy-950 rounded-xl border border-navy-800">
              <span className="text-xs text-slate-400 uppercase">Esperado pelo Sistema</span>
              <p className="text-xl font-bold text-slate-200 mt-1">R$ {closedResult.expected.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-navy-950 rounded-xl border border-navy-800">
              <span className="text-xs text-slate-400 uppercase">Informado pelo Operador</span>
              <p className="text-xl font-bold text-white mt-1">R$ {closedResult.reported.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-navy-950 rounded-xl border border-navy-800">
              <span className="text-xs text-slate-400 uppercase">Diferença</span>
              <p className={`text-xl font-black mt-1 ${closedResult.diff === 0 ? 'text-emerald-400' : closedResult.diff > 0 ? 'text-blue-400' : 'text-rose-400'}`}>
                {closedResult.diff >= 0 ? '+' : ''}R$ {closedResult.diff.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal Sangria */}
      {showSangriaModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-navy-800 w-full max-w-md p-6 rounded-2xl shadow-modal space-y-4">
            <div className="flex items-center justify-between border-b border-navy-800 pb-3">
              <h3 className="text-base font-bold text-white">Registrar Sangria (Retirada)</h3>
              <button onClick={() => setShowSangriaModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSangria} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Valor da Sangria (R$)</label>
                <input
                  type="number"
                  step="1.00"
                  required
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Motivo / Justificativa</label>
                <input
                  required
                  placeholder="ex: Recolhimento de cédulas altas"
                  value={reasonInput}
                  onChange={(e) => setReasonInput(e.target.value)}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white text-sm"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSangriaModal(false)}
                  className="w-full py-2.5 bg-navy-800 text-slate-300 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl"
                >
                  Confirmar Sangria
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Fechamento Cego */}
      {showCloseCashModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-navy-800 w-full max-w-md p-6 rounded-2xl shadow-modal space-y-4">
            <div className="flex items-center justify-between border-b border-navy-800 pb-3">
              <h3 className="text-base font-bold text-white">Fechamento Cego de Caixa</h3>
              <button onClick={() => setShowCloseCashModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCloseCash} className="space-y-4">
              <p className="text-xs text-slate-400">
                Informe o valor total em dinheiro contado na gaveta. O sistema não exibirá o valor esperado antes da digitação para garantir conferência cega.
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Valor Contado em Dinheiro (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="0.00"
                  value={countedAmountInput}
                  onChange={(e) => setCountedAmountInput(e.target.value)}
                  className="w-full px-4 py-3 bg-navy-950 border border-navy-800 rounded-xl text-xl text-emerald-400 font-mono text-right"
                  autoFocus
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCloseCashModal(false)}
                  className="w-full py-2.5 bg-navy-800 text-slate-300 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg"
                >
                  Encerrar Caixa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
