import { cookies } from 'next/headers'
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
const name='app-session'
export const currentUser=cache(async function currentUser(){ const token=(await cookies()).get(name)?.value; if(!token)return null; const payload=await getPayload({config}); try { const auth=await payload.auth({headers:new Headers({authorization:`JWT ${token}`})}); if(!auth.user)return null; return payload.findByID({collection:'users',id:auth.user.id,depth:1,overrideAccess:false,req:{user:auth.user} as any}) } catch{return null} })
export async function requireUser(){const user=await currentUser(); if(!user) throw new Error('UNAUTHENTICATED'); return user}
export function cookieOptions(){ const preview=Boolean(process.env.FIGMA_PUBLIC_URL); return {httpOnly:true,secure:preview||process.env.NODE_ENV==='production',sameSite:(preview?'none':'lax') as 'none'|'lax',path:'/',...(preview?{partitioned:true}:{})} }
