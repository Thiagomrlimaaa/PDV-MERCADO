'use client';

import AppShell from '@/components/layout/AppShell';
import {
  TrendingUp,
  DollarSign,
  ShoppingCart,
  ShoppingBag,
  AlertTriangle,
  Layers,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export default function HumanDashboardPage() {
  const stats = [
    {
      title: 'Faturamento Hoje',
      value: 'R$ 4.850,00',
      change: '+14,2%',
      isPositive: true,
      icon: DollarSign,
      subtext: 'vs. ontem R$ 4.246,00'
    },
    {
      title: 'Vendas Realizadas',
      value: '126',
      change: '+8,4%',
      isPositive: true,
      icon: ShoppingCart,
      subtext: 'Ticket Médio R$ 38,49'
    },
    {
      title: 'Margem Bruta Média',
      value: '34,8%',
      change: '+1,2%',
      isPositive: true,
      icon: TrendingUp,
      subtext: 'Lucro estimado R$ 1.687,80'
    },
    {
      title: 'Ruptura / Estoque Baixo',
      value: '6 Produtos',
      change: '-2 itens',
      isPositive: false,
      icon: AlertTriangle,
      subtext: '3 hortifrúti perecíveis'
    },
  ];

  const recentSales = [
    { id: '#1524', time: '15:24', items: 'Banana Prata (1.2kg), Leite 1L', total: 'R$ 18,17', method: 'PIX', status: 'Concluída' },
    { id: '#1523', time: '15:18', items: 'Arroz 5kg, Feijão Carioca 1kg', total: 'R$ 34,90', method: 'DINHEIRO', status: 'Concluída' },
    { id: '#1522', time: '15:02', items: 'Maçã Fuji (0.8kg)', total: 'R$ 7,19', method: 'DÉBITO', status: 'Concluída' },
    { id: '#1521', time: '14:45', items: 'Detergente Neutro 500ml (x3)', total: 'R$ 8,97', method: 'CRÉDITO', status: 'Concluída' },
  ];

  const topCategories = [
    { name: 'Hortifruti', total: 'R$ 1.840,00', percent: 38, count: '64 vendas' },
    { name: 'Laticínios', total: 'R$ 1.120,00', percent: 23, count: '42 vendas' },
    { name: 'Mercearia', total: 'R$ 980,00', percent: 20, count: '31 vendas' },
    { name: 'Bebidas', total: 'R$ 910,00', percent: 19, count: '28 vendas' },
  ];

  return (
    <AppShell>
      {/* Clean Top Title Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black font-heading text-slate-900 tracking-tight">
            Painel de Gestão Comercial
          </h1>
          <p className="text-xs font-semibold text-slate-500 mt-1">
            Mercado Central LTDA • Acompanhamento em tempo real
          </p>
        </div>

        <Link href="/pos">
          <Button variant="primary" size="md" leftIcon={<ShoppingCart className="w-4 h-4" />}>
            Abrir Caixa [PDV]
          </Button>
        </Link>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            isPositive={stat.isPositive}
            subtext={stat.subtext}
            icon={stat.icon}
          />
        ))}
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Top Categorias */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-slate-700" /> Vendas por Categoria
              </CardTitle>
              <span className="text-xs font-semibold text-slate-400">Hoje</span>
            </CardHeader>

            <div className="space-y-4">
              {topCategories.map((cat, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{cat.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-500">{cat.count}</span>
                      <span className="font-mono font-black text-slate-900">{cat.total}</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-900 rounded-full transition-all duration-500"
                      style={{ width: `${cat.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Alertas Operacionais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Alertas Operacionais
              </CardTitle>
            </CardHeader>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-card space-y-1">
                <p className="font-bold text-slate-900">Risco de Ruptura (3 produtos)</p>
                <p className="text-slate-600">Banana Prata, Maçã Fuji e Leite 1L estão abaixo do estoque mínimo.</p>
                <Link href="/inventory" className="text-slate-900 font-bold hover:underline inline-flex items-center gap-1 pt-1">
                  Ajustar Estoque <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-card space-y-1">
                <p className="font-bold text-slate-900">Recomendação de Compra</p>
                <p className="text-slate-600">Com base na média diária de 24un, recomenda-se pedir 80un de Leite Integral.</p>
                <Link href="/products" className="text-slate-900 font-bold hover:underline inline-flex items-center gap-1 pt-1">
                  Ver Fornecedores <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <Card className="flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-slate-700" /> Últimas Vendas no Caixa
                </CardTitle>
                <Link href="/sales" className="text-xs font-bold text-slate-700 hover:underline">
                  Ver Histórico
                </Link>
              </CardHeader>

              <div className="space-y-3">
                {recentSales.map((sale) => (
                  <div
                    key={sale.id}
                    className="p-3.5 bg-slate-50 border border-slate-200 rounded-card flex items-center justify-between hover:border-slate-400 transition-colors"
                  >
                    <div className="space-y-0.5 max-w-[200px] truncate">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-slate-900">{sale.id}</span>
                        <span className="text-slate-400 font-mono text-[11px]">{sale.time}</span>
                        <Badge variant="brand" size="sm">{sale.method}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{sale.items}</p>
                    </div>

                    <div className="text-right">
                      <span className="font-mono font-black text-slate-900 text-sm">{sale.total}</span>
                      <p className="text-[10px] text-emerald-600 font-bold">{sale.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/pos" className="block pt-2">
              <Button variant="outline" className="w-full justify-center" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Ir para o Terminal de Vendas
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
