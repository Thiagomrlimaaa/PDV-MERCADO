'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Users, UserPlus, Phone, Mail, MapPin } from 'lucide-react';

export default function CustomersPage() {
  const [customers] = useState([
    { id: '1', name: 'Maria Souza', document: '123.456.789-00', phone: '(63) 99988-7766', email: 'maria@gmail.com', total_spent: 'R$ 840,00' },
    { id: '2', name: 'João Santos', document: '987.654.321-11', phone: '(63) 98877-6655', email: 'joao@gmail.com', total_spent: 'R$ 1.250,50' },
  ]);

  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-navy-900 border border-navy-800 p-6 rounded-2xl shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-950 text-teal-400 border border-teal-800/60 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white font-heading">Gestão de Clientes</h1>
            <p className="text-xs text-slate-400">Cadastro de clientes fiéis e histórico de compras</p>
          </div>
        </div>

        <button
          onClick={() => alert('Cadastro de cliente')}
          className="px-4 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 rounded-xl text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" /> Cadastrar Cliente
        </button>
      </div>

      <div className="bg-navy-900 border border-navy-800 rounded-2xl overflow-hidden shadow-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-navy-800 text-slate-400 text-xs font-bold uppercase tracking-wider bg-navy-950/60">
              <th className="p-4">Nome do Cliente</th>
              <th className="p-4">CPF</th>
              <th className="p-4">Telefone</th>
              <th className="p-4">E-mail</th>
              <th className="p-4 text-right">Total Comprado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-800/60 text-sm">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-navy-800/40 transition-colors">
                <td className="p-4 font-semibold text-white">{c.name}</td>
                <td className="p-4 font-mono text-slate-400 text-xs">{c.document}</td>
                <td className="p-4 text-slate-300 font-mono text-xs">{c.phone}</td>
                <td className="p-4 text-slate-400 text-xs">{c.email}</td>
                <td className="p-4 text-right font-mono font-bold text-emerald-400">{c.total_spent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
