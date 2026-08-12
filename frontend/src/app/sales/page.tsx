'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Receipt, Search, Filter, Eye, XCircle, CheckCircle, X } from 'lucide-react';

interface SaleRecord {
  id: string;
  time: string;
  operator: string;
  items_count: number;
  subtotal: number;
  discount: number;
  total: number;
  method: string;
  status: 'COMPLETED' | 'CANCELED';
  items_summary: string;
}

export default function SalesPage() {
  const [sales, setSales] = useState<SaleRecord[]>([
    { id: '#1524', time: '2026-08-12 15:24', operator: 'caixa1', items_count: 2, subtotal: 19.67, discount: 1.50, total: 18.17, method: 'PIX', status: 'COMPLETED', items_summary: 'Banana Prata (1.5kg), Leite Integral 1L (x2)' },
    { id: '#1523', time: '2026-08-12 15:18', operator: 'caixa1', items_count: 2, subtotal: 34.90, discount: 0.00, total: 34.90, method: 'DINHEIRO', status: 'COMPLETED', items_summary: 'Arroz Agulhinha 5kg, Feijão Carioca 1kg' },
    { id: '#1522', time: '2026-08-12 15:02', operator: 'caixa1', items_count: 1, subtotal: 7.19, discount: 0.00, total: 7.19, method: 'DÉBITO', status: 'COMPLETED', items_summary: 'Maçã Fuji (0.8kg)' },
    { id: '#1521', time: '2026-08-12 14:45', operator: 'caixa2', items_count: 3, subtotal: 8.97, discount: 0.00, total: 8.97, method: 'CRÉDITO', status: 'CANCELED', items_summary: 'Detergente Neutro 500ml (x3)' },
  ]);

  const [selectedSale, setSelectedSale] = useState<SaleRecord | null>(null);
  const [search, setSearch] = useState('');

  const handleCancelSale = (id: string) => {
    if (confirm(`Tem certeza que deseja cancelar a Venda ${id}? Esta ação será registrada na auditoria.`)) {
      setSales((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'CANCELED' } : s))
      );
      setSelectedSale(null);
    }
  };

  const filteredSales = sales.filter((s) => s.id.includes(search) || s.items_summary.toLowerCase().includes(search.toLowerCase()));

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-navy-900 border border-navy-800 p-6 rounded-2xl shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 border border-blue-800/60 flex items-center justify-center font-bold">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white font-heading">Histórico de Vendas</h1>
            <p className="text-xs text-slate-400">Consulta de comprovantes, itens vendidos, formas de pagamento e cancelamentos</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Buscar por #Venda ou produto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 bg-navy-950 border border-navy-800 rounded-xl text-xs text-white placeholder-slate-500"
          />
        </div>
      </div>

      {/* Sales Table */}
      <div className="bg-navy-900 border border-navy-800 rounded-2xl overflow-hidden shadow-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-navy-800 text-slate-400 text-xs font-bold uppercase tracking-wider bg-navy-950/60">
              <th className="p-4"># Venda</th>
              <th className="p-4">Data / Hora</th>
              <th className="p-4">Operador</th>
              <th className="p-4">Itens</th>
              <th className="p-4 text-right">Total</th>
              <th className="p-4 text-center">Pagamento</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-800/60 text-sm">
            {filteredSales.map((sale) => (
              <tr key={sale.id} className="hover:bg-navy-800/40 transition-colors">
                <td className="p-4 font-mono font-bold text-white">{sale.id}</td>
                <td className="p-4 font-mono text-xs text-slate-400">{sale.time}</td>
                <td className="p-4 text-slate-300">{sale.operator}</td>
                <td className="p-4 text-slate-400 text-xs truncate max-w-xs">{sale.items_summary}</td>
                <td className="p-4 text-right font-mono font-extrabold text-emerald-400">
                  R$ {sale.total.toFixed(2)}
                </td>
                <td className="p-4 text-center font-mono text-xs font-bold">
                  <span className="px-2.5 py-1 bg-navy-950 border border-navy-800 rounded-lg text-slate-300">
                    {sale.method}
                  </span>
                </td>
                <td className="p-4 text-center">
                  {sale.status === 'COMPLETED' ? (
                    <span className="px-2.5 py-1 text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/50 rounded-full">
                      Concluída
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 text-xs font-bold bg-rose-950 text-rose-400 border border-rose-800/50 rounded-full">
                      Cancelada
                    </span>
                  )}
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => setSelectedSale(sale)}
                    className="p-2 text-slate-400 hover:text-white hover:bg-navy-800 rounded-xl transition-colors"
                    title="Ver Detalhes"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Detalhes da Venda */}
      {selectedSale && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-navy-800 w-full max-w-md p-6 rounded-2xl shadow-modal space-y-4">
            <div className="flex items-center justify-between border-b border-navy-800 pb-3">
              <h3 className="text-base font-bold text-white">Detalhes da Venda {selectedSale.id}</h3>
              <button onClick={() => setSelectedSale(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-navy-950 rounded-xl border border-navy-800 space-y-1">
                <p className="text-slate-400"><strong>Itens:</strong> {selectedSale.items_summary}</p>
                <p className="text-slate-400"><strong>Operador:</strong> {selectedSale.operator}</p>
                <p className="text-slate-400"><strong>Data/Hora:</strong> {selectedSale.time}</p>
                <p className="text-slate-400"><strong>Forma de Pagamento:</strong> {selectedSale.method}</p>
              </div>

              <div className="p-3 bg-navy-950 rounded-xl border border-navy-800 space-y-1 font-mono text-right">
                <p className="text-slate-400">Subtotal: R$ {selectedSale.subtotal.toFixed(2)}</p>
                <p className="text-amber-400">Desconto: - R$ {selectedSale.discount.toFixed(2)}</p>
                <p className="text-emerald-400 font-extrabold text-lg pt-1">Total: R$ {selectedSale.total.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              {selectedSale.status === 'COMPLETED' && (
                <button
                  onClick={() => handleCancelSale(selectedSale.id)}
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl"
                >
                  Cancelar Venda (Auditar)
                </button>
              )}
              <button
                onClick={() => setSelectedSale(null)}
                className="w-full py-2.5 bg-navy-800 text-slate-300 font-bold text-xs rounded-xl"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
