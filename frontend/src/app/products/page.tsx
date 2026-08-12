'use client';

import React, { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Package, Plus, Search, Scale, Sparkles, X, Check, Filter } from 'lucide-react';

interface ProductItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  unit: string;
  cost_price: number;
  sale_price: number;
  stock: number;
  is_weighable: boolean;
}

export default function CleanLightProductsPage() {
  const [products, setProducts] = useState<ProductItem[]>([
    { id: '1', name: 'Banana Prata Orgânica', sku: 'HORT-001', category: 'Hortifruti', unit: 'KG', cost_price: 3.50, sale_price: 6.99, stock: 15.5, is_weighable: true },
    { id: '2', name: 'Leite Integral Camponesa 1L', sku: 'LAT-002', category: 'Laticínios', unit: 'UN', cost_price: 3.10, sale_price: 4.89, stock: 45.0, is_weighable: false },
    { id: '3', name: 'Arroz Agulhinha Tipo 1 5kg', sku: 'MER-003', category: 'Mercearia', unit: 'UN', cost_price: 18.20, sale_price: 24.90, stock: 22.0, is_weighable: false },
    { id: '4', name: 'Maçã Fuji Nacional', sku: 'HORT-002', category: 'Hortifruti', unit: 'KG', cost_price: 4.80, sale_price: 8.90, stock: 12.0, is_weighable: true },
  ]);

  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProd, setNewProd] = useState({
    name: '',
    sku: '',
    category: 'Hortifruti',
    unit: 'KG',
    cost_price: '',
    sale_price: '',
    stock: '',
    is_weighable: true,
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const created: ProductItem = {
      id: Date.now().toString(),
      name: newProd.name,
      sku: newProd.sku || `SKU-${Date.now().toString().slice(-4)}`,
      category: newProd.category,
      unit: newProd.unit,
      cost_price: parseFloat(newProd.cost_price) || 0,
      sale_price: parseFloat(newProd.sale_price) || 0,
      stock: parseFloat(newProd.stock) || 0,
      is_weighable: newProd.is_weighable,
    };
    setProducts((prev) => [...prev, created]);
    setShowAddModal(false);
    setNewProd({ name: '', sku: '', category: 'Hortifruti', unit: 'KG', cost_price: '', sale_price: '', stock: '', is_weighable: true });
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell>
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white/90 border border-slate-200/80 p-6 rounded-3xl shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 border border-brand-200 flex items-center justify-center font-bold shadow-xs">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 font-heading">Catálogo de Produtos & Hortifruti</h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">Gestão de preços, custo, margem de lucro e pesagem por balança</p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-3 bg-gradient-to-r from-brand-600 to-ocean-600 hover:from-brand-700 hover:to-ocean-700 text-white rounded-2xl text-xs font-extrabold shadow-lg shadow-brand-500/20 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
        >
          <Plus className="w-4 h-4" /> Cadastrar Novo Produto
        </button>
      </div>

      {/* Filter Bar & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nome ou código EAN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        <span className="text-xs font-mono font-bold text-slate-500">{filtered.length} Produtos Exibidos</span>
      </div>

      {/* Products Table */}
      <div className="bg-white/90 border border-slate-200/80 rounded-3xl overflow-hidden shadow-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200/80 text-slate-400 text-xs font-bold uppercase tracking-wider bg-slate-50/60">
              <th className="p-4 pl-6">Produto</th>
              <th className="p-4">SKU / EAN</th>
              <th className="p-4">Categoria</th>
              <th className="p-4 text-center">Unidade</th>
              <th className="p-4 text-right">Preço Custo</th>
              <th className="p-4 text-right">Preço Venda</th>
              <th className="p-4 text-right">Margem %</th>
              <th className="p-4 text-right pr-6">Estoque</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm font-medium">
            {filtered.map((p) => {
              const margin = p.sale_price > 0 ? (((p.sale_price - p.cost_price) / p.sale_price) * 100).toFixed(1) : '0';
              return (
                <tr key={p.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="p-4 pl-6 font-bold text-slate-900">
                    <div className="flex items-center gap-2">
                      <span>{p.name}</span>
                      {p.is_weighable && (
                        <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200 rounded">
                          Balança
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 font-mono text-xs text-slate-400 font-semibold">{p.sku}</td>
                  <td className="p-4 text-slate-600 text-xs font-semibold">{p.category}</td>
                  <td className="p-4 text-center">
                    <span className="px-2 py-0.5 text-xs font-extrabold bg-brand-50 text-brand-700 border border-brand-200 rounded-lg">
                      {p.unit}
                    </span>
                  </td>
                  <td className="p-4 text-right font-mono text-slate-500">R$ {p.cost_price.toFixed(2)}</td>
                  <td className="p-4 text-right font-mono font-extrabold text-brand-600">R$ {p.sale_price.toFixed(2)}</td>
                  <td className="p-4 text-right font-mono font-bold text-emerald-600">+{margin}%</td>
                  <td className="p-4 text-right pr-6 font-mono font-bold text-slate-900">
                    {p.stock.toFixed(p.unit === 'KG' ? 3 : 0)} {p.unit}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal Cadastro de Produto */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-lg p-6 rounded-3xl shadow-modal space-y-4 animate-fade-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 font-heading">Cadastrar Novo Produto</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nome do Produto</label>
                <input
                  required
                  placeholder="ex: Abacaxi Pérola Unidade"
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Categoria</label>
                  <select
                    value={newProd.category}
                    onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                  >
                    <option value="Hortifruti">Hortifruti</option>
                    <option value="Laticínios">Laticínios</option>
                    <option value="Mercearia">Mercearia</option>
                    <option value="Padaria">Padaria</option>
                    <option value="Bebidas">Bebidas</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Unidade de Medida</label>
                  <select
                    value={newProd.unit}
                    onChange={(e) => setNewProd({ ...newProd, unit: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                  >
                    <option value="KG">Quilo (KG)</option>
                    <option value="UN">Unidade (UN)</option>
                    <option value="CX">Caixa (CX)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Preço Custo (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={newProd.cost_price}
                    onChange={(e) => setNewProd({ ...newProd, cost_price: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Preço Venda (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={newProd.sale_price}
                    onChange={(e) => setNewProd({ ...newProd, sale_price: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold text-brand-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Estoque Inicial</label>
                  <input
                    type="number"
                    step="0.001"
                    required
                    placeholder="0"
                    value={newProd.stock}
                    onChange={(e) => setNewProd({ ...newProd, stock: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="weighable"
                  checked={newProd.is_weighable}
                  onChange={(e) => setNewProd({ ...newProd, is_weighable: e.target.checked })}
                  className="w-4 h-4 rounded text-brand-600"
                />
                <label htmlFor="weighable" className="text-xs font-bold text-slate-700">
                  Produto Pesável em Balança Filizola / Toledo (Etiqueta EAN)
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-full py-3 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-brand-500/20"
                >
                  Salvar Produto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
