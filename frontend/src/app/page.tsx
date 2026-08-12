import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-slate-950 text-white">
      <div className="max-w-3xl space-y-6">
        <span className="px-3 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-950/60 border border-emerald-800/50 rounded-full">
          SaaS PDV Multi-Tenant
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-slate-100">
          Gestão Inteligente para <span className="text-emerald-400">Pequenos Mercados</span>
        </h1>
        <p className="text-lg text-slate-400">
          PDV Ultrarrápido, Controle de Estoque de Hortifruti, Auditoria Cega de Caixa e Operação Offline-First Resiliente.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Link
            href="/pos"
            className="px-6 py-3 font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-lg shadow-emerald-500/20 transition-all"
          >
            Abrir Operação de Caixa (PDV)
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-3 font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all"
          >
            Painel do Gestor (Dashboard)
          </Link>
        </div>
      </div>
    </main>
  );
}
