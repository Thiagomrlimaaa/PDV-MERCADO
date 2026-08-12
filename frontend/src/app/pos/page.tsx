'use client';

import React, { useState, useEffect } from 'react';
import { useShortcuts } from '@/hooks/useShortcuts';
import {
  ShoppingCart,
  Search,
  Trash2,
  CheckCircle,
  CreditCard,
  Banknote,
  QrCode,
  Plus,
  Minus,
  Store,
  ArrowLeft,
  X,
  Zap,
  UserCheck,
  RotateCcw,
  Check,
  Clock,
  LogOut
} from 'lucide-react';
import Link from 'next/link';

interface CartProduct {
  id: string;
  name: string;
  sku: string;
  unit: string;
  price: number;
  qty: number;
  category: string;
  is_weighable?: boolean;
}

export default function LargePOSPage() {
  const [cart, setCart] = useState<CartProduct[]>([
    { id: '1', name: 'Banana Prata Orgânica', sku: 'HORT-001', unit: 'KG', price: 6.99, qty: 1.450, category: 'Hortifruti', is_weighable: true },
    { id: '2', name: 'Leite Integral Camponesa 1L', sku: 'LAT-002', unit: 'UN', price: 4.89, qty: 2.0, category: 'Laticínios' },
    { id: '3', name: 'Arroz Agulhinha Tipo 1 5kg', sku: 'MER-003', unit: 'UN', price: 24.90, qty: 1.0, category: 'Mercearia' },
  ]);

  const [barcodeInput, setBarcodeInput] = useState('');
  const [discount, setDiscount] = useState<number>(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'DINHEIRO' | 'PIX' | 'DÉBITO' | 'CRÉDITO'>('DINHEIRO');
  const [paidAmountInput, setPaidAmountInput] = useState<string>('50.00');
  const [saleCompletedModal, setSaleCompletedModal] = useState(false);
  const [lastChange, setLastChange] = useState<number>(0);
  const [lastTotal, setLastTotal] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalToPay = Math.max(0, subtotal - discount);
  const paidAmount = parseFloat(paidAmountInput) || 0;
  const change = Math.max(0, paidAmount - totalToPay);

  const handleAddItemByBarcode = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!barcodeInput.trim()) return;

    const newItem: CartProduct = {
      id: Date.now().toString(),
      name: `Item (${barcodeInput.toUpperCase()})`,
      sku: barcodeInput.toUpperCase(),
      unit: 'UN',
      price: 12.50,
      qty: 1,
      category: 'Geral',
    };
    setCart((prev) => [...prev, newItem]);
    setBarcodeInput('');
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = Math.max(0.1, item.qty + delta);
            return { ...item, qty: newQty };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOpenPayment = (method: 'DINHEIRO' | 'PIX' | 'DÉBITO' | 'CRÉDITO') => {
    setSelectedMethod(method);
    setPaidAmountInput(totalToPay.toFixed(2));
    setShowPaymentModal(true);
  };

  const handleConfirmCheckout = () => {
    setShowPaymentModal(false);
    setLastChange(change);
    setLastTotal(totalToPay);
    setSaleCompletedModal(true);
    setCart([]);
    setDiscount(0);
  };

  // Keyboard Shortcuts (F2-F10 & ESC)
  useShortcuts({
    onF2_Pix: () => handleOpenPayment('PIX'),
    onF3_Debit: () => handleOpenPayment('DÉBITO'),
    onF4_Credit: () => handleOpenPayment('CRÉDITO'),
    onF5_Cash: () => handleOpenPayment('DINHEIRO'),
    onF10_Finish: () => handleOpenPayment('DINHEIRO'),
    onEscape: () => {
      setShowPaymentModal(false);
      setSaleCompletedModal(false);
    },
  });

  return (
    <div className="min-h-screen lg:h-screen w-full bg-slate-100 text-slate-800 font-sans select-none overflow-x-hidden flex flex-col">
      {/* Sleek Top Navbar Header */}
      <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-30">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-button text-xs font-bold transition-colors cursor-pointer"
            title="Sair do Caixa e Voltar ao Painel"
          >
            <LogOut className="w-3.5 h-3.5 text-slate-500" />
            <span>Sair [ESC]</span>
          </Link>

          <div className="h-4 w-px bg-slate-200" />

          <div className="flex items-center gap-2">
            <span className="font-heading font-extrabold text-slate-900 text-sm tracking-tight">
              MERCADO CENTRAL
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-bold text-slate-500 font-mono">Caixa #01</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="hidden sm:flex items-center gap-1.5 text-slate-500 font-mono font-bold">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{currentTime || '16:07:00'}</span>
          </div>

          <div className="h-4 w-px bg-slate-200 hidden sm:block" />

          <div className="flex items-center gap-2 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-slate-700 font-bold">Operador: caixa1</span>
          </div>
        </div>
      </header>

      {/* Main Container - Responsive Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 p-3 sm:p-4 lg:p-6 gap-4 lg:gap-6 overflow-y-auto lg:overflow-hidden">
        {/* Left Column: Barcode Reader & Large Cart Table */}
        <div className="lg:col-span-7 flex flex-col gap-4 min-h-[450px] lg:min-h-0 overflow-hidden">
          {/* Barcode Search Form (Large Input) */}
          <form onSubmit={handleAddItemByBarcode} className="relative flex-shrink-0">
            <div className="relative shadow-xs rounded-input overflow-hidden">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Passe o Código de Barras EAN-13 ou digite o nome do produto [ENTER]"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                className="w-full pl-12 pr-32 py-3.5 bg-white border border-slate-200 rounded-input text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-800 focus:ring-2 focus:ring-slate-900/10 transition-all"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-button shadow-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
              >
                <Zap className="w-4 h-4" />
                <span>Adicionar</span>
              </button>
            </div>
          </form>

          {/* Full-Height Spacious Cart Table with Large Fonts */}
          <div className="flex-1 bg-white border border-slate-200/80 rounded-card shadow-sm overflow-hidden flex flex-col">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
              <span className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <ShoppingCart className="w-4.5 h-4.5 text-brand-600" /> Itens no Carrinho ({cart.length})
              </span>
              {cart.length > 0 && (
                <button
                  onClick={() => setCart([])}
                  className="text-xs font-bold text-slate-500 hover:text-rose-600 hover:underline cursor-pointer flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Limpar Carrinho
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600 text-xs font-extrabold uppercase tracking-wider bg-slate-50/80 sticky top-0 z-10">
                    <th className="py-3.5 px-4">#</th>
                    <th className="py-3.5 px-4">Produto</th>
                    <th className="py-3.5 px-4 text-center">Quantidade</th>
                    <th className="py-3.5 px-4 text-right">Preço Unit.</th>
                    <th className="py-3.5 px-4 text-right">Total</th>
                    <th className="py-3.5 px-4 text-center">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {cart.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-20 text-center text-slate-400">
                        <ShoppingCart className="w-14 h-14 mx-auto mb-3 opacity-20 text-slate-600" />
                        <p className="font-heading font-extrabold text-slate-800 text-base">Carrinho Vazio</p>
                        <p className="text-xs text-slate-500 mt-1">Passe um código de barras para registrar itens</p>
                      </td>
                    </tr>
                  ) : (
                    cart.map((item, idx) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-4.5 px-4 font-mono text-slate-400 font-bold text-sm">{idx + 1}</td>
                        <td className="py-4.5 px-4">
                          <p className="font-extrabold text-slate-900 text-base leading-snug">{item.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-mono text-slate-400 font-medium">SKU: {item.sku}</span>
                            {item.is_weighable && (
                              <span className="px-2 py-0.5 text-[10px] font-extrabold bg-amber-50 text-amber-800 border border-amber-200 rounded">
                                Balança
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-4.5 px-4 text-center">
                          <div className="inline-flex items-center gap-1.5 bg-slate-100 p-1.5 border border-slate-200 rounded-button shadow-xs">
                            <button
                              onClick={() => handleUpdateQty(item.id, -0.5)}
                              className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-white rounded transition-colors cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-mono font-black text-slate-900 text-sm px-2 min-w-[65px] text-center">
                              {item.qty.toFixed(item.unit === 'KG' ? 3 : 0)} {item.unit}
                            </span>
                            <button
                              onClick={() => handleUpdateQty(item.id, 0.5)}
                              className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-white rounded transition-colors cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                        <td className="py-4.5 px-4 text-right font-mono text-slate-600 font-bold text-sm sm:text-base">
                          R$ {item.price.toFixed(2)}
                        </td>
                        <td className="py-4.5 px-4 text-right font-mono font-black text-slate-900 text-base sm:text-lg">
                          R$ {(item.price * item.qty).toFixed(2)}
                        </td>
                        <td className="py-4.5 px-4 text-center">
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-button transition-colors cursor-pointer"
                            title="Remover Item"
                          >
                            <Trash2 className="w-4.5 h-4.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Prominent Total Display */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          {/* Order Summary Card */}
          <div className="bg-white border border-slate-200/80 p-6 rounded-card shadow-sm space-y-6 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">Resumo da Venda</span>
                <span className="text-xs font-mono font-bold text-slate-500">{cart.length} Itens</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-mono font-bold text-slate-800">R$ {subtotal.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500">Desconto (R$)</span>
                  <input
                    type="number"
                    step="0.50"
                    value={discount || ''}
                    onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                    className="w-24 text-right px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-input text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-brand-600"
                  />
                </div>
              </div>

              {/* HUGE HIGH-CONTRAST PROMINENT TOTAL DISPLAY */}
              <div className="p-6 bg-gradient-to-b from-emerald-50/80 to-white border-2 border-emerald-500/50 rounded-card text-center space-y-1 shadow-sm">
                <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider block">
                  TOTAL A PAGAR
                </span>
                <div className="text-5xl sm:text-6xl font-black font-mono text-emerald-600 tracking-tight">
                  R$ {totalToPay.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Finalize Button */}
            <button
              onClick={() => handleOpenPayment('DINHEIRO')}
              disabled={cart.length === 0}
              className="w-full py-4 font-extrabold text-base text-white bg-emerald-600 hover:bg-emerald-700 rounded-button shadow-sm transition-all cursor-pointer active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <span>FINALIZAR VENDA [F10]</span>
            </button>
          </div>

          {/* Professional Payment Options Panel */}
          <div className="bg-white border border-slate-200/80 p-4 rounded-card shadow-sm space-y-3">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Formas de Pagamento
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <button
                onClick={() => handleOpenPayment('PIX')}
                className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-400 rounded-button text-left transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-0.5 bg-white border border-slate-300 font-mono text-slate-900 rounded font-black text-xs shadow-xs">
                    F2
                  </kbd>
                  <span className="text-slate-800 font-bold">PIX</span>
                </div>
                <QrCode className="w-4.5 h-4.5 text-slate-500 group-hover:text-slate-900 transition-colors" />
              </button>

              <button
                onClick={() => handleOpenPayment('DÉBITO')}
                className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-400 rounded-button text-left transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-0.5 bg-white border border-slate-300 font-mono text-slate-900 rounded font-black text-xs shadow-xs">
                    F3
                  </kbd>
                  <span className="text-slate-800 font-bold">Débito</span>
                </div>
                <CreditCard className="w-4.5 h-4.5 text-slate-500 group-hover:text-slate-900 transition-colors" />
              </button>

              <button
                onClick={() => handleOpenPayment('CRÉDITO')}
                className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-400 rounded-button text-left transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-0.5 bg-white border border-slate-300 font-mono text-slate-900 rounded font-black text-xs shadow-xs">
                    F4
                  </kbd>
                  <span className="text-slate-800 font-bold">Crédito</span>
                </div>
                <CreditCard className="w-4.5 h-4.5 text-slate-500 group-hover:text-slate-900 transition-colors" />
              </button>

              <button
                onClick={() => handleOpenPayment('DINHEIRO')}
                className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-400 rounded-button text-left transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-0.5 bg-white border border-slate-300 font-mono text-slate-900 rounded font-black text-xs shadow-xs">
                    F5
                  </kbd>
                  <span className="text-slate-800 font-bold">Dinheiro</span>
                </div>
                <Banknote className="w-4.5 h-4.5 text-slate-500 group-hover:text-slate-900 transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Receber Pagamento */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-md p-6 rounded-modal shadow-modal space-y-5 animate-fade-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900 font-heading">
                Receber Pagamento — {selectedMethod}
              </h3>
              <button onClick={() => setShowPaymentModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-card text-center space-y-1">
                <span className="text-xs text-emerald-800 font-bold uppercase">Total a Receber</span>
                <div className="text-3xl font-black font-mono text-emerald-600">R$ {totalToPay.toFixed(2)}</div>
              </div>

              {selectedMethod === 'DINHEIRO' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Valor Recebido (R$)</label>
                    <input
                      type="number"
                      step="1.00"
                      value={paidAmountInput}
                      onChange={(e) => setPaidAmountInput(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-input text-xl text-slate-900 font-mono text-right font-bold focus:outline-none focus:border-emerald-600"
                      autoFocus
                    />
                  </div>

                  <div className="p-3.5 bg-slate-50 rounded-card border border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600 uppercase">Troco do Cliente:</span>
                    <span className="text-xl font-black font-mono text-emerald-600">R$ {change.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-button transition-colors"
              >
                Cancelar [ESC]
              </button>
              <button
                onClick={handleConfirmCheckout}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-button shadow-xs transition-all"
              >
                Confirmar Pagamento
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Venda Concluída */}
      {saleCompletedModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-sm p-6 rounded-modal shadow-modal text-center space-y-4 animate-fade-up">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
              <Check className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">Venda Concluída!</h3>
              <p className="text-xs font-semibold text-slate-500 mt-1">Comprovante gerado com sucesso</p>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-card font-mono text-center space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase">Total Registrado</span>
              <p className="text-lg font-extrabold text-slate-900">R$ {lastTotal.toFixed(2)}</p>
              {lastChange > 0 && (
                <p className="text-xs font-bold text-emerald-600 pt-1 border-t border-slate-200 mt-1">
                  Troco: R$ {lastChange.toFixed(2)}
                </p>
              )}
            </div>

            <button
              onClick={() => setSaleCompletedModal(false)}
              className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs rounded-button shadow-xs transition-all cursor-pointer"
            >
              Próxima Venda [ENTER]
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
