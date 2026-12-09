'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function ProfileAvatarForm() {
  const router = useRouter()
  const [message, setMessage] = useState('')
  const [uploading, setUploading] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const file = new FormData(form).get('avatar')
    if (!(file instanceof File) || file.size === 0) {
      setMessage('Pilih foto terlebih dahulu.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage('Ukuran foto maksimal 5 MB.')
      return
    }
    setUploading(true)
    setMessage('')
    try {
      const response = await fetch('/profile/avatar', { method: 'POST', body: new FormData(form) })
      const result = await response.json().catch(() => null)
      if (!response.ok || !result?.ok) throw new Error(result?.message || 'Upload gagal.')
      form.reset()
      router.refresh()
      setMessage('Foto profil berhasil diperbarui.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Upload gagal. Coba kembali.')
    } finally {
      setUploading(false)
    }
  }

  return <form onSubmit={submit} encType="multipart/form-data" className="mt-6">
    <label className="text-sm font-semibold">Foto profil<input name="avatar" type="file" accept="image/jpeg,image/png,image/webp" required className="mt-2"/></label>
    <p className="mt-2 text-xs text-slate-500">JPEG, PNG, atau WebP · maksimal 5 MB</p>
    <button type="submit" disabled={uploading} className="btn mt-3">{uploading ? 'Mengunggah…' : 'Ganti foto profil'}</button>
    {message && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300" role="status">{message}</p>}
  </form>
}
