'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Settings, UserPlus, Shield, Key, Store, Save, X, Trash2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface CustomUser {
  id: string;
  username: string;
  role: 'OWNER' | 'ADMIN' | 'MANAGER' | 'CASHIER' | 'STOCKIST';
  email: string;
  active: boolean;
}

export default function SettingsPage() {
  const { tenant } = useAuth();
  const [users, setUsers] = useState<CustomUser[]>([
    { id: '1', username: 'caixa1', role: 'CASHIER', email: 'caixa1@mercado.com', active: true },
    { id: '2', username: 'caixa2', role: 'CASHIER', email: 'caixa2@mercado.com', active: true },
    { id: '3', username: 'gerente_carlos', role: 'MANAGER', email: 'carlos@mercado.com', active: true },
    { id: '4', username: 'admin_silva', role: 'OWNER', email: 'proprietario@mercado.com', active: true },
  ]);

  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUser, setNewUser] = useState({ username: '', email: '', role: 'CASHIER', password: '' });

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const created: CustomUser = {
      id: Date.now().toString(),
      username: newUser.username,
      email: newUser.email,
      role: newUser.role as any,
      active: true,
    };
    setUsers((prev) => [...prev, created]);
    setShowAddUserModal(false);
    setNewUser({ username: '', email: '', role: 'CASHIER', password: '' });
    alert(`Novo login de acesso '${created.username}' criado com sucesso!`);
  };

  const handleToggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, active: !u.active } : u))
    );
  };

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-navy-900 border border-navy-800 p-6 rounded-2xl shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-950 text-purple-400 border border-purple-800/60 flex items-center justify-center font-bold">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white font-heading">Painel Administrativo & Logins</h1>
            <p className="text-xs text-slate-400">Gerenciamento de operacionais, permissões RBAC e configurações da empresa</p>
          </div>
        </div>

        <button
          onClick={() => setShowAddUserModal(true)}
          className="px-4 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 rounded-xl text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" /> Criar Login Personalizado
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Logins Table */}
        <div className="lg:col-span-8 bg-navy-900 border border-navy-800 rounded-2xl overflow-hidden shadow-card">
          <div className="p-4 border-b border-navy-800 bg-navy-950/60 flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" /> Contas e Logins do Estabelecimento
            </h2>
            <span className="text-xs text-slate-400 font-mono">{users.length} Logins Ativos</span>
          </div>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-navy-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="p-4">Usuário</th>
                <th className="p-4">E-mail</th>
                <th className="p-4">Perfil / Nível</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-800/60 text-sm">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-navy-800/40 transition-colors">
                  <td className="p-4 font-mono font-bold text-white">{u.username}</td>
                  <td className="p-4 text-slate-400 text-xs">{u.email}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 text-xs font-bold bg-navy-950 border border-navy-800 rounded-lg text-slate-300">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    {u.active ? (
                      <span className="px-2 py-0.5 text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/40 rounded-full">
                        Ativo
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 text-xs font-bold bg-rose-950 text-rose-400 border border-rose-800/40 rounded-full">
                        Bloqueado
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleToggleUserStatus(u.id)}
                      className="px-3 py-1.5 bg-navy-950 hover:bg-navy-800 border border-navy-800 text-xs font-bold text-slate-300 rounded-lg"
                    >
                      {u.active ? 'Bloquear' : 'Desbloquear'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tenant Config Form */}
        <div className="lg:col-span-4 bg-navy-900 border border-navy-800 p-6 rounded-2xl shadow-card space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-navy-800 pb-3">
            <Store className="w-4 h-4 text-emerald-400" /> Configurações do Mercado
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 font-bold mb-1">Razão Social</label>
              <input
                disabled
                value={tenant?.name || 'Mercado Central LTDA'}
                className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-slate-300 font-medium"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold mb-1">CNPJ</label>
              <input
                disabled
                value={tenant?.document || '12.345.678/0001-99'}
                className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-slate-300 font-mono"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold mb-1">Política Operacional Offline</label>
              <select className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white font-medium">
                <option value="ALLOW">Permitir Vendas Offline (Sincronização Idempotente)</option>
                <option value="WARN">Permitir com Alerta de Estoque</option>
                <option value="BLOCK">Bloquear PDV Offline</option>
              </select>
            </div>
          </div>

          <button
            onClick={() => alert('Configurações do Mercado atualizadas com sucesso!')}
            className="w-full py-3 bg-navy-800 hover:bg-navy-700 border border-navy-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Salvar Configurações
          </button>
        </div>
      </div>

      {/* Modal Criar Login */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-navy-800 w-full max-w-md p-6 rounded-2xl shadow-modal space-y-4">
            <div className="flex items-center justify-between border-b border-navy-800 pb-3">
              <h3 className="text-base font-bold text-white">Criar Login Personalizado</h3>
              <button onClick={() => setShowAddUserModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nome de Usuário (Login)</label>
                <input
                  required
                  placeholder="ex: caixa_pedro"
                  value={newUser.username}
                  onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">E-mail Operacional</label>
                <input
                  type="email"
                  required
                  placeholder="pedro@mercado.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Perfil / Nível de Acesso</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value as any })}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white text-sm"
                >
                  <option value="CASHIER">Operador de Caixa (Somente PDV)</option>
                  <option value="STOCKIST">Estoquista (Estoque & Perdas)</option>
                  <option value="MANAGER">Gerente Operacional (Vendas & Caixas)</option>
                  <option value="ADMIN">Administrador Geral</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Senha Inicial</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-800 rounded text-white text-sm"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="w-full py-2.5 bg-navy-800 text-slate-300 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg"
                >
                  Criar Usuário
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
