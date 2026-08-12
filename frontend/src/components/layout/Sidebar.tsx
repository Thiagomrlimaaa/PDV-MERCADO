'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Users,
  Receipt,
  ShoppingBag,
  DollarSign,
  CreditCard,
  Building2,
  FileText,
  TrendingUp,
  ShieldCheck,
  Settings,
  Store,
  LogOut,
  ChevronRight,
  X
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function ProfessionalSidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { logout, user, tenant } = useAuth();

  const menuSections = [
    {
      title: 'PRINCIPAL',
      items: [
        { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { label: 'Operação PDV', href: '/pos', icon: ShoppingCart, badge: 'Caixa' },
      ],
    },
    {
      title: 'GESTÃO',
      items: [
        { label: 'Produtos & Hortifruti', href: '/products', icon: Package },
        { label: 'Estoque & Perdas', href: '/inventory', icon: Boxes },
        { label: 'Clientes', href: '/customers', icon: Users },
        { label: 'Vendas & Histórico', href: '/sales', icon: Receipt },
        { label: 'Compras', href: '/purchases', icon: ShoppingBag },
      ],
    },
    {
      title: 'FINANCEIRO',
      items: [
        { label: 'Caixas & Sangria', href: '/cash', icon: DollarSign },
        { label: 'Contas a Pagar', href: '/accounts-payable', icon: CreditCard },
        { label: 'Contas a Receber', href: '/accounts-receivable', icon: Building2 },
      ],
    },
    {
      title: 'RELATÓRIOS',
      items: [
        { label: 'Relatórios', href: '/reports', icon: FileText },
        { label: 'Indicadores', href: '/analytics', icon: TrendingUp },
      ],
    },
    {
      title: 'ADMINISTRAÇÃO',
      items: [
        { label: 'Usuários & Permissões', href: '/settings', icon: ShieldCheck },
        { label: 'Configurações', href: '/settings/config', icon: Settings },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      <aside
        className={`w-64 bg-[#0F172A] text-slate-200 flex flex-col fixed inset-y-0 left-0 z-50 select-none shadow-xl transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/80 bg-[#0F172A] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white p-1.5 flex items-center justify-center shadow-xs">
              <Store className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <h1 className="font-heading font-black text-white text-base tracking-tight">
                SaaS PDV
              </h1>
              <p className="text-[11px] font-semibold text-slate-400 truncate max-w-[130px]">
                {tenant?.name || 'Mercado Central LTDA'}
              </p>
            </div>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-1 text-slate-400 hover:text-white rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Categorized Navigation Menu */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto custom-scrollbar">
          {menuSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              <div className="px-3 pb-1 text-[10px] font-extrabold text-slate-400 tracking-wider uppercase">
                {section.title}
              </div>

              {section.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center justify-between px-3 py-2 rounded-button text-xs font-semibold transition-all duration-150 group cursor-pointer ${
                      isActive
                        ? 'bg-[#2563EB] text-white shadow-xs font-bold'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 transition-transform group-hover:scale-105 ${
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && !isActive && (
                      <span className="px-2 py-0.5 text-[10px] font-extrabold bg-[#2563EB]/20 text-sky-400 border border-sky-500/30 rounded-full">
                        {item.badge}
                      </span>
                    )}

                    {isActive && (
                      <ChevronRight className="w-3.5 h-3.5 text-white opacity-80" />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User Footer Profile */}
        <div className="p-3 border-t border-slate-800/80 bg-[#0F172A] flex-shrink-0">
          <div className="p-2.5 bg-slate-800/60 rounded-button border border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white font-extrabold text-xs flex items-center justify-center shadow-xs flex-shrink-0">
                {user?.username?.substring(0, 1).toUpperCase() || 'C'}
              </div>
              <div className="truncate">
                <p className="text-xs font-bold text-white truncate leading-snug">
                  {user?.username || 'caixa1admin'}
                </p>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider truncate">
                  {user?.role || 'CASHIER'}
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-700/60 rounded-lg transition-colors cursor-pointer"
              title="Sair do Sistema"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
