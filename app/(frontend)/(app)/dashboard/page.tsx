import Link from 'next/link'
import { currentUser } from '@/lib/session'
import { stats, ticketsFor } from '@/lib/data'
import { label, priorities, statuses } from '@/lib/constants'

export const dynamic = 'force-dynamic'

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ page?: string; updated?: string }> }) {
  const user: any = await currentUser()
  const params = await searchParams
  const requested = Number(params.page || '1')
  const page = Number.isInteger(requested) && requested > 0 ? requested : 1
  const [result, summary] = await Promise.all([ticketsFor(user, page), stats(user)])
  const admin = user.role === 'admin'
  const previous = page > 1 ? `/dashboard?page=${page - 1}` : null
  const next = page < result.totalPages ? `/dashboard?page=${page + 1}` : null

  return <>
    <div className="dashboard-heading"><div><p className="eyebrow">{admin ? 'Panel pengelolaan' : 'Ringkasan permintaan'}</p><h2>{admin ? 'Kelola semua permintaan' : `Halo, ${user.name}`}</h2><p>{admin ? 'Pilih Edit pada tiket untuk memperbarui status, prioritas, dan respons admin.' : 'Pantau progres bantuan yang sedang Anda butuhkan.'}</p></div><Link className="btn" href="/tickets/new"><span className="text-lg leading-none">+</span> Buat tiket baru</Link></div>
    {params.updated && <p className="mt-5 rounded-xl bg-green-50 p-3 text-sm text-green-700">Tiket berhasil diperbarui.</p>}
    {admin && <div className="admin-note"><span className="font-bold">Informasi</span><span>Gunakan aksi Edit pada tabel untuk mengelola tiket satu per satu.</span></div>}
    <section className="stat-grid">{[['Total tiket', result.totalDocs], ['Menunggu', summary.open], ['Menunggu user', summary.waiting], ['Selesai', summary.done]].map(([title, value]) => <div className="stat-card" key={String(title)}><p className="text-sm font-medium text-slate-500">{title}</p><p className="mt-3 text-3xl font-bold tracking-tight">{value}</p><p className="mt-1 text-xs text-slate-400">Permintaan tercatat</p></div>)}</section>
    <section className="ticket-panel"><div className="ticket-panel-head"><div><h3 className="font-bold">{admin ? 'Daftar semua tiket' : 'Tiket saya'}</h3><p className="mt-1 text-sm text-slate-500">Diurutkan dari permintaan terbaru.</p></div><span className="badge bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-200">{result.totalDocs} tiket</span></div>
      {result.docs.length === 0 ? <div className="empty-state"><h3 className="font-bold">Belum ada tiket</h3><p className="mt-1 text-sm text-slate-500">{admin ? 'Tiket baru dari pengguna akan muncul di sini.' : 'Mulai dengan mengirim permintaan bantuan pertama Anda.'}</p><Link className="btn mt-5" href="/tickets/new">Buat tiket</Link></div> : <><div className="overflow-x-auto"><table className="ticket-table"><thead><tr><th>No. tiket</th><th>{admin ? 'Requester' : 'Kategori'}</th><th>Status</th><th>Prioritas</th><th className="hidden lg:table-cell">Lokasi / platform</th>{admin && <th>Aksi</th>}</tr></thead><tbody>{result.docs.map((ticket: any) => <tr key={ticket.id}><td><p className="font-bold text-blue-700 dark:text-blue-300">{ticket.ticketNumber}</p><p className="mt-1 font-semibold">{ticket.title}</p></td><td>{admin ? <><p className="font-semibold">{ticket.owner?.name || 'Pengguna'}</p><p className="text-xs text-slate-500">{ticket.owner?.email}</p></> : label([['it-support', 'IT Support'], ['mabar', 'Mabar'], ['nongkrong', 'Nongkrong'], ['lainnya', 'Bantuan lainnya']], ticket.category)}</td><td><span className="badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">{label(statuses, ticket.status)}</span></td><td><span className="badge bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-200">{label(priorities, ticket.priority)}</span></td><td className="hidden text-slate-500 lg:table-cell">{ticket.location || '—'}</td>{admin && <td><Link href={`/tickets/${ticket.id}/edit`} className="font-semibold text-blue-600 hover:text-blue-800">Edit</Link></td>}</tr>)}</tbody></table></div><div className="flex items-center justify-between border-t px-5 py-4 text-sm"><span className="text-slate-500">Halaman {result.page} dari {result.totalPages}</span><div className="flex gap-2">{previous ? <Link className="btn-secondary !px-3 !py-2" href={previous}>Sebelumnya</Link> : <span className="btn-secondary !cursor-not-allowed !px-3 !py-2 opacity-50">Sebelumnya</span>}{next ? <Link className="btn !px-3 !py-2" href={next}>Berikutnya</Link> : <span className="btn !cursor-not-allowed !px-3 !py-2 opacity-50">Berikutnya</span>}</div></div></>}
    </section>
  </>
}
