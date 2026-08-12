'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Search, Bell, Sparkles, User, Store } from 'lucide-react';

export default function TJToHeader() {
  const { user, tenant } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 bg-[#0F172A] border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-30 select-none text-white shadow-md">
      {/* Left: Search Bar in Deep Blue Topbar */}
      <div className="flex items-center gap-3 flex-1 max-w-sm">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar produtos, vendas, clientes [Ctrl+K]"
            className="w-full pl-10 pr-14 py-2 bg-slate-800/90 border border-slate-700/80 focus:border-[#0284C7] rounded-button text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 transition-all font-medium"
          />
          <kbd className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-bold text-sky-300 bg-slate-900 border border-slate-700 rounded shadow-xs">
            Ctrl K
          </kbd>
        </div>
      </div>

      {/* Right: Discrete System Status & Profile */}
      <div className="flex items-center gap-5">
        {/* Real-time System Status Indicator */}
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Online</span>
          <span className="text-slate-600">•</span>
          <span className="font-mono text-slate-300">Caixa #01</span>
        </div>

        <div className="h-4 w-px bg-slate-800" />

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-button transition-colors relative cursor-pointer"
            title="Alertas e Notificações"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#0284C7] rounded-full" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white text-slate-800 border border-slate-200 rounded-card shadow-modal p-4 space-y-3 z-50 animate-fade-up">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" /> Alertas do Negócio
                </span>
                <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                  2 Alertas
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50 rounded-button border border-slate-200">
                  <p className="font-bold text-slate-800">⚠️ Estoque Baixo</p>
                  <p className="text-slate-600 text-[11px] mt-0.5">Banana Prata está com apenas 2.5 KG em estoque.</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-button border border-slate-200">
                  <p className="font-bold text-slate-800">📊 Giro de Vendas</p>
                  <p className="text-slate-600 text-[11px] mt-0.5">Vendas de Hortifruti subiram +14% hoje.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Info */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0284C7] text-white font-black text-xs flex items-center justify-center shadow-xs">
            {user?.username?.substring(0, 1).toUpperCase() || 'C'}
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs font-bold text-white leading-tight">
              {user?.username || 'caixa1admin'}
            </span>
            <span className="text-[10px] font-medium text-sky-400">
              {tenant?.name || 'Mercado Central LTDA'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
