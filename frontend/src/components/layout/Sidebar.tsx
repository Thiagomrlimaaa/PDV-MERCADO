'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Receipt,
  Users,
  Settings,
  Store,
  DollarSign,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function TJToSidebar() {
  const pathname = usePathname();
  const { logout, user, tenant } = useAuth();

  const menuItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Operação PDV', href: '/pos', icon: ShoppingCart, highlight: true },
    { label: 'Produtos & Hortifruti', href: '/products', icon: Package },
    { label: 'Estoque & Perdas', href: '/inventory', icon: Boxes },
    { label: 'Caixas & Sangria', href: '/cash', icon: DollarSign },
    { label: 'Vendas & Histórico', href: '/sales', icon: Receipt },
    { label: 'Clientes', href: '/customers', icon: Users },
    { label: 'Painel Admin & Logins', href: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#0F172A] text-slate-100 flex flex-col fixed inset-y-0 left-0 z-40 select-none shadow-xl border-r border-slate-800">
      {/* Brand Header — Deep Ocean Blue */}
      <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800/80 bg-[#0B132B]">
        <div className="w-9 h-9 rounded-xl bg-[#0284C7] text-white p-2 flex items-center justify-center shadow-md">
          <Store className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-heading font-black text-white text-base leading-tight tracking-tight">
            SaaS PDV
          </h1>
          <p className="text-[11px] font-semibold text-sky-400 truncate max-w-[130px]">
            {tenant?.name || 'Mercado Central'}
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
          Menu Principal
        </div>

        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-button text-xs font-bold transition-all duration-150 group cursor-pointer ${
                isActive
                  ? 'bg-[#0284C7] text-white shadow-md'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-white' : 'text-sky-400 group-hover:text-white'
                }`} />
                <span>{item.label}</span>
              </div>

              {item.highlight && !isActive && (
                <span className="px-2 py-0.5 text-[10px] font-extrabold bg-[#0284C7]/30 text-sky-300 border border-sky-500/40 rounded-full">
                  Caixa
                </span>
              )}

              {isActive && (
                <ChevronRight className="w-3.5 h-3.5 text-white opacity-80" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Footer Card */}
      <div className="p-3 m-3 bg-slate-900/90 border border-slate-800 rounded-card flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#0284C7] text-white font-black text-xs flex items-center justify-center shadow-xs flex-shrink-0">
            {user?.username?.substring(0, 1).toUpperCase() || 'U'}
          </div>
          <div className="truncate">
            <p className="text-xs font-bold text-white truncate">{user?.username || 'Operador'}</p>
            <p className="text-[10px] font-medium text-slate-400 capitalize truncate">{user?.role || 'Caixa'}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          title="Sair do Sistema"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
