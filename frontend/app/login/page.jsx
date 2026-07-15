'use client';

import { useForm } from 'react-hook-form';
import { useAuth } from '@/presentation/hooks/useAuth';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: 'admin@vistoria.local',
      password: 'admin123',
    },
  });

  async function onSubmit(data) {
    await login(data);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Frota Municipal</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-950">Acesso ao sistema</h1>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <input
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-brand"
              type="email"
              {...register('email', { required: 'Informe o email' })}
            />
            {errors.email && <span className="text-sm text-red-600">{errors.email.message}</span>}
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">Senha</span>
            <input
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-brand"
              type="password"
              {...register('password', { required: 'Informe a senha' })}
            />
            {errors.password && (
              <span className="text-sm text-red-600">{errors.password.message}</span>
            )}
          </label>

          <button
            className="w-full rounded-md bg-brand px-4 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
            disabled={loading}
            type="submit"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </section>
    </main>
  );
}
