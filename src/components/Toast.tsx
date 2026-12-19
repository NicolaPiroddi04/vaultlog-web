// src/components/Toast.tsx
import { useEffect, useState } from 'react'
import { Check, Pencil, Trash2 } from 'lucide-react'
import type { MediaType } from '../types/media'
import { TYPE_BORDER } from '../constants/mediaStyles'

export type ToastKind = 'added' | 'updated' | 'removed'

interface ToastPayload {
  message: string
  kind: ToastKind
  type?: MediaType
}

export function showToast(payload: ToastPayload) {
  window.dispatchEvent(new CustomEvent<ToastPayload>('vaultlog:toast', { detail: payload }))
}

export function Toast() {
  const [toast, setToast] = useState<ToastPayload | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>
    let clearTimer: ReturnType<typeof setTimeout>

    function handleToast(event: Event) {
      const detail = (event as CustomEvent<ToastPayload>).detail
      clearTimeout(hideTimer)
      clearTimeout(clearTimer)

      setToast(detail)
      setIsVisible(true)

      hideTimer = setTimeout(() => {
        setIsVisible(false)
        clearTimer = setTimeout(() => setToast(null), 250)
      }, 2500)
    }

    window.addEventListener('vaultlog:toast', handleToast)
    return () => {
      window.removeEventListener('vaultlog:toast', handleToast)
      clearTimeout(hideTimer)
      clearTimeout(clearTimer)
    }
  }, [])

  if (!toast) return null

  const Icon =
    toast.kind === 'removed' ? Trash2 : toast.kind === 'updated' ? Pencil : Check

  const borderClass =
    toast.kind === 'removed'
      ? 'border-red-500/50'
      : toast.type
        ? TYPE_BORDER[toast.type]
        : 'border-zinc-700'

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-24 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2.5 rounded-full border bg-zinc-900/95 px-4 py-2.5 text-sm font-medium text-zinc-100 shadow-2xl shadow-black/60 backdrop-blur-md transition-all duration-250 ${borderClass} ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      <Icon className="size-4 shrink-0 text-zinc-200" />
      <span className="whitespace-nowrap">{toast.message}</span>
    </div>
  )
}
