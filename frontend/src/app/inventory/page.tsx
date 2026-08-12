'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Boxes, AlertTriangle, Plus, ArrowUpRight, ArrowDownRight, RefreshCw, X, ShieldAlert } from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  current_stock: number;
  min_stock: number;
  max_stock: number;
  status: 'NORMAL' | 'LOW' | 'RUPTURE';
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([
    { id: '1', name: 'Banana Prata', category: 'Hortifruti', unit: 'KG', current_stock: 2.5, min_stock: 15.0, max_stock: 50.0, status: 'LOW' },
    { id: '2', name: 'Leite Integral 1L', category: 'Laticínios', unit: 'UN', current_stock: 12, min_stock: 20, max_stock: 100, status: 'LOW' },
    { id: '3', name: 'Arroz Agulhinha 5kg', category: 'Mercearia', unit: 'UN', current_stock: 45, min_stock: 10, max_stock: 80, status: 'NORMAL' },
    { id: '4', name: 'Maçã Fuji', category: 'Hortifruti', unit: 'KG', current_stock: 0.0, min_stock: 10.0, max_stock: 40.0, status: 'RUPTURE' },
  ]);

  const [showLossModal, setShowLossModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<InventoryItem | null>(null);
  const [lossQty, setLossQty] = useState('1.000');
  const [lossReason, setLossReason] = useState('Vencimento');

  const handleRegisterLoss = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    const qty = parseFloat(lossQty) || 0;
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === selectedProduct.id) {
          const newStock = Math.max(0, item.current_stock - qty);
          return {
            ...item,
            current_stock: newStock,
            status: newStock === 0 ? 'RUPTURE' : newStock <= item.min_stock ? 'LOW' : 'NORMAL',
          };
        }
        return item;
      })
    );
    setShowLossModal(false);
    alert(`Perda de ${qty} ${selectedProduct.unit} de ${selectedProduct.name} registrada na auditoria.`);
  };

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-navy-900 border border-navy-800 p-6 rounded-2xl shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-950 text-indigo-400 border border-indigo-800/60 flex items-center justify-center font-bold">
            <Boxes className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white font-heading">Estoque & Perdas</h1>
            <p className="text-xs text-slate-400">Controle de saldos, alertas de estoque mínimo e movimentação rastreável</p>
          </div>
        </div>

        <button
          onClick={() => {
            setSelectedProduct(items[0]);
            setShowLossModal(true);
          }}
          className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-rose-600/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <ShieldAlert className="w-4 h-4" /> Registrar Perda / Avaria
        </button>
      </div>

      {/* Stats Quick Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase">Produtos Cadastrados</span>
          <div className="text-2xl font-mono font-extrabold text-white">{items.length} Itens</div>
        </div>
        <div className="p-4 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-amber-400 uppercase">Abaixo do Mínimo</span>
          <div className="text-2xl font-mono font-extrabold text-amber-400">
            {items.filter((i) => i.status === 'LOW').length} Produtos
          </div>
        </div>
        <div className="p-4 bg-navy-900 border border-navy-800 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-rose-400 uppercase">Em Ruptura (Zerados)</span>
          <div className="text-2xl font-mono font-extrabold text-rose-400">
            {items.filter((i) => i.status === 'RUPTURE').length} Produtos
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-navy-900 border border-navy-800 rounded-2xl overflow-hidden shadow-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-navy-800 text-slate-400 text-xs font-bold uppercase tracking-wider bg-navy-950/60">
              <th className="p-4">Produto</th>
              <th className="p-4">Categoria</th>
              <th className="p-4 text-right">Saldo Atual</th>
              <th className="p-4 text-right">Mínimo</th>
              <th className="p-4 text-right">Máximo</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-800/60 text-sm">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-navy-800/40 transition-colors">
                <td className="p-4 font-semibold text-white">{item.name}</td>
                <td className="p-4 text-slate-400">{item.category}</td>
                <td className="p-4 text-right font-mono font-extrabold text-emerald-400">
                  {item.current_stock.toFixed(item.unit === 'KG' ? 3 : 0)} {item.unit}
                </td>
                <td className="p-4 text-right font-mono text-slate-400">{item.min_stock} {item.unit}</td>
                <td className="p-4 text-right font-mono text-slate-400">{item.max_stock} {item.unit}</td>
                <td className="p-4 text-center">
                  {item.status === 'NORMAL' && (
                    <span className="px-2.5 py-1 text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/50 rounded-full">
                      Estoque OK
                    </span>
                  )}
                  {item.status === 'LOW' && (
                    <span className="px-2.5 py-1 text-xs font-bold bg-amber-950 text-amber-400 border border-amber-800/50 rounded-full">
                      Abaixo do Mínimo
                    </span>
                  )}
                  {item.status === 'RUPTURE' && (
                    <span className="px-2.5 py-1 text-xs font-bold bg-rose-950 text-rose-400 border border-rose-800/50 rounded-full">
                      Em Ruptura
                    </span>
                  )}
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => {
                      setSelectedProduct(item);
                      setShowLossModal(true);
                    }}
                    className="px-3 py-1.5 bg-navy-950 hover:bg-navy-800 border border-navy-800 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition-colors"
                  >
                    Lançar Perda
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Lançar Perda */}
      {showLossModal && selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-navy-800 w-full max-w-md p-6 rounded-2xl shadow-modal space-y-4 animate-fade-up">
            <div className="flex items-center justify-between border-b border-navy-800 pb-3">
              <h3 className="text-base font-bold text-white">Registrar Perda / Avaria</h3>
              <button onClick={() => setShowLossModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterLoss} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Produto</label>
                <input
                  disabled
                  value={`${selectedProduct.name} (Saldo: ${selectedProduct.current_stock} ${selectedProduct.unit})`}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-slate-300 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Quantidade Perdida</label>
                <input
                  type="number"
                  step="0.001"
                  required
                  value={lossQty}
                  onChange={(e) => setLossQty(e.target.value)}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Motivo da Perda</label>
                <select
                  value={lossReason}
                  onChange={(e) => setLossReason(e.target.value)}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white text-sm"
                >
                  <option value="Vencimento">Vencimento do Produto</option>
                  <option value="Deterioração Hortifruti">Deterioração Hortifruti</option>
                  <option value="Avaria / Quebra">Avaria / Quebra de Embalagem</option>
                  <option value="Perda Operacional">Perda Operacional</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLossModal(false)}
                  className="w-full py-2.5 bg-navy-800 text-slate-300 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-600/20"
                >
                  Confirmar Perda
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
