'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Search, Bell, Menu, Shield } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export default function ProfessionalHeader({ onToggleSidebar }: HeaderProps) {
  const { user, tenant } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 select-none shadow-xs">
      {/* Left: Sidebar Toggle Button + Global Search Input */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-button transition-colors lg:hidden"
          title="Alternar Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar produtos, vendas, clientes..."
            className="w-full pl-10 pr-16 py-2 bg-slate-50 border border-slate-200 rounded-input text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all font-medium"
          />
          <kbd className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-500 bg-white border border-slate-200 rounded shadow-xs">
            Ctrl + K
          </kbd>
        </div>
      </div>

      {/* Right: Discrete System Status & User Information */}
      <div className="flex items-center gap-4 sm:gap-5">
        {/* Connection & Cashier Status */}
        <div className="hidden sm:flex items-center gap-3 text-xs font-semibold">
          <div className="flex items-center gap-1.5 text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Online</span>
          </div>
          <span className="text-slate-300">|</span>
          <div className="text-slate-700 font-bold font-mono">
            Caixa #01
          </div>
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-button transition-colors relative cursor-pointer"
            title="Alertas e Notificações"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-white rounded-full text-[9px] font-black flex items-center justify-center border-2 border-white">
              3
            </span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-modal shadow-modal p-4 space-y-3 z-50 animate-fade-up">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Notificações do Caixa
                </span>
                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                  3 Não Lidas
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-amber-50 rounded-input border border-amber-200">
                  <p className="font-bold text-amber-800">⚠️ Ruptura de Estoque</p>
                  <p className="text-slate-600 text-[11px] mt-0.5">Banana Prata está abaixo do estoque mínimo (2.5kg).</p>
                </div>
                <div className="p-2.5 bg-blue-50 rounded-input border border-blue-200">
                  <p className="font-bold text-blue-800">💡 Dica de Reposição</p>
                  <p className="text-slate-600 text-[11px] mt-0.5">Recomendado comprar 80un de Leite Integral 1L.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="h-5 w-px bg-slate-200 hidden sm:block" />

        {/* User Info Avatar */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
            {user?.username?.substring(0, 1).toUpperCase() || 'C'}
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-900 leading-tight">
              {user?.username || 'caixa1admin'}
            </span>
            <span className="text-[10px] font-medium text-slate-500">
              {tenant?.name || 'Mercado Central LTDA'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
