import { NextRequest, NextResponse } from 'next/server';
import { fsCreate } from '@/lib/firestore-rest';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email) || email.length > 254) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    const normalized = email.trim().toLowerCase();
    try { await fsCreate('newsletterSubscribers', { email: normalized, createdAt: new Date(), source: 'website' }, undefined, Buffer.from(normalized).toString('base64url')); } catch (e: any) { if (!String(e.message).includes('already exists')) throw e; }
    return NextResponse.json({ ok: true });
  } catch (e) { console.error(e); return NextResponse.json({ error: 'Unable to subscribe right now.' }, { status: 500 }); }
}
