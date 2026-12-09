import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { currentUser } from '@/lib/session'

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const origin = req.headers.get('origin') || new URL(req.url).origin
  const user: any = await currentUser()
  if (user?.role !== 'admin') return NextResponse.redirect(new URL('/dashboard', origin))
  const { id } = await params
  const form = await req.formData()
  const status = String(form.get('status') || '')
  const priority = String(form.get('priority') || '')
  const adminResponse = String(form.get('adminResponse') || '').trim()
  if (!['open', 'in-progress', 'waiting-user', 'resolved', 'closed'].includes(status) || !['low', 'normal', 'high', 'urgent'].includes(priority) || adminResponse.length > 2000) return NextResponse.redirect(new URL(`/tickets/${id}/edit?error=invalid`, origin))
  try {
    const payload = await getPayload({ config })
    await payload.update({ collection: 'tickets', id, data: { status, priority, adminResponse }, overrideAccess: false, req: { user } as any })
    return NextResponse.redirect(new URL('/dashboard?updated=1', origin))
  } catch { return NextResponse.redirect(new URL(`/tickets/${id}/edit?error=save`, origin)) }
}
