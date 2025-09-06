"use client"
import { signIn } from 'next-auth/react'
import { useState } from 'react'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const res = await signIn('credentials', { email, password, redirect: false })
    if (res?.error) setError(res.error)
    else window.location.href = '/'
  }

  return (
    <main className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="bg-brand text-white px-4 py-2 rounded" type="submit">Entrar</button>
      </form>
      <div className="mt-4 space-y-2">
        <button onClick={() => signIn('google')} className="w-full border px-4 py-2 rounded">Google</button>
        <button onClick={() => signIn('facebook')} className="w-full border px-4 py-2 rounded">Facebook</button>
      </div>
    </main>
  )
}
