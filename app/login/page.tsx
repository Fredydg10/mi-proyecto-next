import { signIn } from '@/auth'

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171a2b] p-8 shadow-2xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-violet-300">
          Mi Portafolio
        </p>
        <h1 className="mb-3 text-3xl font-bold text-white">Iniciar sesión</h1>
        <p className="mb-8 text-slate-300">
          Accede con tu cuenta de GitHub para continuar al dashboard.
        </p>

        <form
          action={async () => {
            'use server'
            await signIn('github', { redirectTo: '/dashboard' })
          }}
        >
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 font-semibold text-slate-950 transition hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            Continuar con GitHub
          </button>
        </form>
      </section>
    </main>
  )
}
