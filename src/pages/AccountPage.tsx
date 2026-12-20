import { useState, type FormEvent } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../services/supabase'
import { LogOut, Mail, Lock, UserCheck, Upload, Download, Loader2 } from 'lucide-react'
import type { MediaEntry } from '../types/media'

interface AccountPageProps {
    user: User | null
    mediaList: MediaEntry[]
    localCount: number
    onImportLocalToCloud: () => Promise<void>
}

export function AccountPage({
    user,
    mediaList,
    localCount,
    onImportLocalToCloud,
}: AccountPageProps) {
    const [mode, setMode] = useState<'login' | 'signup'>('login')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [importing, setImporting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [message, setMessage] = useState<string | null>(null)

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        setError(null)
        setMessage(null)
        setLoading(true)

        try {
            if (mode === 'login') {
                const { error: signInError } = await supabase.auth.signInWithPassword({
                    email: email.trim(),
                    password,
                })
                if (signInError) throw signInError
                setMessage('Signed in successfully!')
            } else {
                const { error: signUpError } = await supabase.auth.signUp({
                    email: email.trim(),
                    password,
                })
                if (signUpError) throw signUpError
                setMessage(
                    'Account created! Check your inbox if email verification is required.'
                )
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error during auth')
        } finally {
            setLoading(false)
        }
    }

    async function handleLogout() {
        setLoading(true)
        setError(null)
        setMessage(null)
        try {
            const { error: signOutError } = await supabase.auth.signOut()
            if (signOutError) throw signOutError
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error during logout.')
        } finally {
            setLoading(false)
        }
    }

    async function handleImport() {
        setImporting(true)
        setError(null)
        setMessage(null)
        try {
            await onImportLocalToCloud()
            setMessage('Local data successfully imported!')
        } catch (err: any) {
            console.error('Error while importing in Supabase:', err)
            setError(err?.message || err?.error_description || 'Error while importing.')
        } finally {
            setImporting(false)
        }
    }

    function handleExportBackup() {
        setError(null)
        setMessage(null)

        try {
            const dataStr = JSON.stringify(mediaList, null, 2)
            const blob = new Blob([dataStr], { type: 'application/json' })
            const url = URL.createObjectURL(blob)

            const a = document.createElement('a')
            a.href = url
            a.download = `vaultlog-backup-${new Date().toISOString().slice(0, 10)}.json`
            a.click()

            URL.revokeObjectURL(url)
            setMessage('Backup exported successfully!')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error while exporting backup.')
        }
    }

    // Vista utente loggato
    if (user) {
        const gamesCount = mediaList.filter((m) => m.type === 'game').length
        const moviesCount = mediaList.filter((m) => m.type === 'movie').length
        const mangaCount = mediaList.filter((m) => m.type === 'manga').length

        return (
            <section className="mx-auto max-w-xl px-4 py-10 space-y-6">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-5">
                    <div className="flex items-center gap-3">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-100">
                            <UserCheck className="size-6" />
                        </div>
                        <div className="min-w-0">
                            <h1 className="text-xl font-bold text-zinc-100">Account connected</h1>
                            <p className="truncate text-sm text-zinc-400">{user.email}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
                            <div className="text-2xl font-bold text-zinc-100">{gamesCount}</div>
                            <div className="text-xs text-zinc-400">Games</div>
                        </div>
                        <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
                            <div className="text-2xl font-bold text-zinc-100">{moviesCount}</div>
                            <div className="text-xs text-zinc-400">Movies</div>
                        </div>
                        <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
                            <div className="text-2xl font-bold text-zinc-100">{mangaCount}</div>
                            <div className="text-xs text-zinc-400">Manga</div>
                        </div>
                    </div>

                    {localCount > 0 && (
                        <div className="rounded-xl border border-zinc-700 bg-zinc-950/70 p-4 space-y-3">
                            <p className="text-sm text-zinc-300">
                                Found <span className="font-semibold text-zinc-100">{localCount}</span> titles saved locally on this device.
                            </p>
                            <button
                                type="button"
                                onClick={handleImport}
                                disabled={importing}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-600 bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-100 transition hover:bg-zinc-700 disabled:opacity-50 cursor-pointer"
                            >
                                {importing ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
                                <span>Import local data into database</span>
                            </button>
                        </div>
                    )}

                    <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 space-y-3">
                        <div>
                            <h2 className="text-sm font-semibold text-zinc-100">Backup</h2>
                            <p className="text-xs text-zinc-400">
                                Download a JSON copy of your library ({mediaList.length} titles).
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleExportBackup}
                            disabled={mediaList.length === 0}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-2 text-sm font-medium text-zinc-100 transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                        >
                            <Download className="size-4" />
                            <span>Export JSON backup</span>
                        </button>
                    </div>

                    {error && (
                        <div className="rounded-lg border border-red-900/60 bg-red-950/40 px-3 py-2 text-sm text-red-300">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="rounded-lg border border-emerald-900/60 bg-emerald-950/40 px-3 py-2 text-sm text-emerald-300">
                            {message}
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loading}
                        className="inline-flex w-full items-center justify-center mt-4 gap-2 rounded-lg border border-red-900/60 bg-red-950/30 px-4 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-950/60 disabled:opacity-50 cursor-pointer"
                    >
                        {loading ? <Loader2 className="size-4 animate-spin" /> : <LogOut className="size-4" />}
                        <span>Logout</span>
                    </button>
                </div>
            </section>
        )
    }

    // Vista login / registrazione
    return (
        <section className="mx-auto max-w-md px-4 py-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-6">
                <div className="space-y-1 text-center">
                    <h1 className="text-2xl font-bold text-zinc-100">
                        {mode === 'login' ? 'Login to VaultLog' : 'Create an account'}
                    </h1>
                    <p className="text-sm text-zinc-400">
                        Sync games, movies & manga across devices.
                    </p>
                </div>

                <div className="grid grid-cols-2 rounded-lg border border-zinc-800 bg-zinc-950 p-1">
                    <button
                        type="button"
                        onClick={() => {
                            setMode('login')
                            setError(null)
                            setMessage(null)
                        }}
                        className={`rounded-md py-1.5 text-sm font-medium transition cursor-pointer ${mode === 'login'
                            ? 'bg-zinc-800 text-zinc-100'
                            : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('signup')
                            setError(null)
                            setMessage(null)
                        }}
                        className={`rounded-md py-1.5 text-sm font-medium transition cursor-pointer ${mode === 'signup'
                            ? 'bg-zinc-800 text-zinc-100'
                            : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-medium text-zinc-400">
                            Email
                        </label>
                        <div className="relative">
                            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@example.com"
                                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 py-2.5 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="password" className="text-xs font-medium text-zinc-400">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
                            <input
                                id="password"
                                type="password"
                                required
                                minLength={6}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="At least 6 characters"
                                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 py-2.5 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-lg border border-red-900/60 bg-red-950/40 px-3 py-2 text-sm text-red-300">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="rounded-lg border border-emerald-900/60 bg-emerald-950/40 px-3 py-2 text-sm text-emerald-300">
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-zinc-100 px-4 py-2.5 mt-4 text-sm font-semibold text-zinc-950 transition-all duration-200 ease-out hover:scale-[1.02] hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
                    >
                        {/* Riflesso luminoso che scorre al passaggio del mouse */}
                        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />

                        {loading && <Loader2 className="relative z-10 size-4 animate-spin" />}
                        <span className="relative z-10">{mode === 'login' ? 'Login' : 'Sign in'}</span>
                    </button>

                </form>
            </div>
        </section>
    )
}
