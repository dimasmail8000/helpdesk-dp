import {NextResponse} from 'next/server'; import {cookieOptions} from '@/lib/session';
export async function POST(req:Request){const origin=req.headers.get('origin')||new URL(req.url).origin;const res=NextResponse.redirect(new URL('/',origin));res.cookies.set('app-session','',{...cookieOptions(),maxAge:0});return res}
