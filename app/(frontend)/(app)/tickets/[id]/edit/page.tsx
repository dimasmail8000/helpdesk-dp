import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { currentUser } from '@/lib/session'
import { priorities, statuses } from '@/lib/constants'

export const dynamic = 'force-dynamic'

export default async function EditTicket({ params }: { params: Promise<{ id: string }> }) {
  const user: any = await currentUser()
  if (user?.role !== 'admin') redirect('/dashboard')
  const { id } = await params
  const payload = await getPayload({ config })
  let ticket: any
  try { ticket = await payload.findByID({ collection: 'tickets', id, depth: 1, overrideAccess: false, req: { user } as any }) } catch { notFound() }

  return <div className="mx-auto max-w-3xl">
    <Link href="/dashboard" className="text-sm font-semibold text-blue-600 hover:text-blue-800">← Kembali ke daftar tiket</Link>
    <div className="mt-4 dashboard-heading"><div><p className="eyebrow">Edit tiket</p><h2>{ticket.ticketNumber}</h2><p>{ticket.title}</p></div></div>
    <section className="card mt-6">
      <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300"><p><b>Pemohon:</b> {ticket.owner?.name || 'Pengguna'} · {ticket.owner?.email || '—'}</p><p className="mt-2"><b>Kategori:</b> {ticket.category} · <b>Lokasi:</b> {ticket.location || '—'}</p><p className="mt-2"><b>Detail:</b> {ticket.description}</p></div>
      <form action={`/tickets/${ticket.id}/update`} method="post" className="mt-6 grid gap-4 md:grid-cols-2"><label>Status<select className="mt-2" name="status" defaultValue={ticket.status}>{statuses.map(([value, text]) => <option value={value} key={value}>{text}</option>)}</select></label><label>Prioritas<select className="mt-2" name="priority" defaultValue={ticket.priority}>{priorities.map(([value, text]) => <option value={value} key={value}>{text}</option>)}</select></label><label className="md:col-span-2">Respons admin<textarea className="mt-2" name="adminResponse" defaultValue={ticket.adminResponse || ''} maxLength={2000} rows={6} placeholder="Tulis respons atau perkembangan penanganan tiket..."/></label><div className="flex gap-3 md:col-span-2"><button type="submit" className="btn">Simpan perubahan</button><Link href="/dashboard" className="btn-secondary">Batal</Link></div></form>
    </section>
  </div>
}
