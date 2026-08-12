'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    company_name: '',
    trade_name: '',
    document: '',
    company_email: '',
    company_phone: '',
    username: '',
    user_email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/auth/register-tenant/`, formData);
      const { access, user, tenant } = response.data;
      login(access, user, tenant);
      router.push('/products');
    } catch (err: any) {
      const data = err.response?.data;
      if (typeof data === 'object') {
        const firstKey = Object.keys(data)[0];
        setError(`${firstKey}: ${data[firstKey]}`);
      } else {
        setError('Erro ao cadastrar empresa. Verifique os dados.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950 py-12 px-4">
      <div className="w-full max-w-xl p-8 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/40">
            Onboarding SaaS
          </span>
          <h1 className="text-3xl font-extrabold text-white">Cadastre seu Mercado</h1>
          <p className="text-sm text-slate-400">Configure sua empresa e crie sua conta administrador</p>
        </div>

        {error && (
          <div className="p-3 text-sm text-red-400 bg-red-950/50 border border-red-800/50 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dados da Empresa */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              1. Dados do Estabelecimento
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Razão Social *</label>
                <input
                  name="company_name"
                  required
                  value={formData.company_name}
                  onChange={handleChange}
                  placeholder="Mercadinho Silva LTDA"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nome Fantasia</label>
                <input
                  name="trade_name"
                  value={formData.trade_name}
                  onChange={handleChange}
                  placeholder="Mercadinho Silva"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">CNPJ / CPF *</label>
                <input
                  name="document"
                  required
                  value={formData.document}
                  onChange={handleChange}
                  placeholder="12.345.678/0001-99"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">E-mail Comercial *</label>
                <input
                  name="company_email"
                  type="email"
                  required
                  value={formData.company_email}
                  onChange={handleChange}
                  placeholder="contato@empresa.com"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-sm"
                />
              </div>
            </div>
          </div>

          {/* Dados do Proprietário */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              2. Usuário Administrador
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nome de Usuário *</label>
                <input
                  name="username"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="admin_silva"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">E-mail Pessoal *</label>
                <input
                  name="user_email"
                  type="email"
                  required
                  value={formData.user_email}
                  onChange={handleChange}
                  placeholder="admin@empresa.com"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-400 mb-1">Senha de Acesso *</label>
                <input
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-sm"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
          >
            {loading ? 'Cadastrando...' : 'Concluir Onboarding & Entrar'}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-slate-500">
            Já possui uma conta?{' '}
            <Link href="/login" className="text-emerald-400 hover:underline">
              Ir para o Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
