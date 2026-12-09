import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { currentUser } from '@/lib/session'

export async function POST(req: Request) {
  const origin = req.headers.get('origin') || new URL(req.url).origin
  const user: any = await currentUser()
  if (!user) return NextResponse.redirect(new URL('/login', origin))

  const form = await req.formData()
  const name = String(form.get('name') || '').trim()
  if (name.length < 2 || name.length > 80) {
    return NextResponse.redirect(new URL('/profile?error=name', origin))
  }

  try {
    const payload = await getPayload({ config })
    await payload.update({
      collection: 'users',
      id: user.id,
      data: { name },
      overrideAccess: false,
      req: { user } as any,
    })
    return NextResponse.redirect(new URL('/profile?name=updated', origin))
  } catch {
    return NextResponse.redirect(new URL('/profile?error=name', origin))
  }
}
