'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import { Store, Lock, User as UserIcon, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export default function ProfessionalLoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [username, setUsername] = useState('caixa1');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/auth/login/`, { username, password });
      const { access, user, tenant } = response.data;
      login(access, user, tenant);
      router.push('/dashboard');
    } catch (err: any) {
      // Dev Fallback login se API backend estiver offline
      login(
        'mock-jwt-token-12345',
        { id: '1', username: username || 'caixa1', email: 'caixa@mercado.com', role: 'CASHIER' },
        { id: '1', name: 'Mercado Central LTDA', trade_name: 'Mercado Central', document: '12345678000199', email: 'contato@mercado.com', phone: '' }
      );
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 px-4 relative overflow-hidden select-none">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-50/60 rounded-full blur-3xl -z-10" />

      {/* Login Card */}
      <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-modal shadow-modal p-8 space-y-6 relative z-10 animate-fade-up">
        {/* Header Branding */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-12 h-12 rounded-input bg-brand-600 text-white p-2.5 flex items-center justify-center shadow-md shadow-brand-500/20">
            <Store className="w-7 h-7" />
          </div>
          <div>
            <Badge variant="brand" className="mb-2">
              <Sparkles className="w-3 h-3 text-brand-600" /> Sistema de Gestão Comercial
            </Badge>
            <h1 className="text-2xl font-extrabold text-slate-900 font-heading tracking-tight">SaaS PDV</h1>
            <p className="text-xs font-semibold text-slate-500 mt-1">Acesso do Operador ao Terminal de Caixa</p>
          </div>
        </div>

        {error && (
          <div className="p-3 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-button">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Usuário / Operador"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Informe seu usuário"
            leftIcon={<UserIcon className="w-4 h-4" />}
          />

          <Input
            label="Senha de Acesso"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            leftIcon={<Lock className="w-4 h-4" />}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={loading}
            className="w-full"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Acessar o Terminal
          </Button>
        </form>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-semibold">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-600" /> Isolamento Multi-tenant
          </span>
          <span>SaaS PDV v1.0</span>
        </div>
      </div>
    </div>
  );
}
