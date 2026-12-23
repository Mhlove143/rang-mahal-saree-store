import { NextRequest, NextResponse } from 'next/server';
import { verifyUser, fsGet, fsCreate, fsListActiveProducts } from '@/lib/firestore-rest';
export const runtime = 'nodejs';
type Line = { productId: string; quantity: number };
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace(/^Bearer\s+/, '');
    if (!token) return NextResponse.json({ error: 'Please sign in before placing an order.' }, { status: 401 });
    const uid = await verifyUser(token);
    if (!uid) return NextResponse.json({ error: 'Please sign in before placing an order.' }, { status: 401 });
    const body = await req.json() as { items: Line[]; customer: { name: string; phone: string; address: string; city: string; note?: string } };
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) return NextResponse.json({ error: 'Your cart is empty or invalid.' }, { status: 400 });
    const c = body.customer;
    if (!c?.name?.trim() || !c.phone?.trim() || !c.address?.trim() || !c.city?.trim()) return NextResponse.json({ error: 'Please complete your delivery details.' }, { status: 400 });
    const lines = []; let total = 0; const catalog: any[] = await fsListActiveProducts(token); const slugMap: Record<string,string> = { p1:'royal-maroon-banarasi', p2:'emerald-zari-silk', p3:'royal-purple-kanjivaram', p4:'classic-rose-tissue', n0:'royal-maroon-banarasi', n1:'emerald-zari-silk', n2:'royal-purple-kanjivaram', n3:'classic-rose-tissue' };
    for (const line of body.items) {
      if (!line.productId || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 20) return NextResponse.json({ error: 'Invalid cart item.' }, { status: 400 });
      const p: any = catalog.find((x:any)=>x.id===line.productId || x.slug===line.productId || x.slug===slugMap[line.productId]) || await fsGet('products', line.productId);
      if (!p || p.active !== true) return NextResponse.json({ error: 'A product is no longer available.' }, { status: 409 });
      if (typeof p.price !== 'number' || (typeof p.stock === 'number' && p.stock < line.quantity)) return NextResponse.json({ error: `Insufficient stock for ${p.name}.` }, { status: 409 });
      total += p.price * line.quantity;
      lines.push({ productId: line.productId, name: p.name, image: p.image, unitPrice: p.price, quantity: line.quantity, lineTotal: p.price * line.quantity });
    }
    const orderId = await fsCreate('orders', { userId: uid, customer: { name: c.name.trim(), phone: c.phone.trim(), address: c.address.trim(), city: c.city.trim(), note: (c.note || '').slice(0, 500) }, items: lines, total, currency: 'BDT', status: 'pending', paymentMethod: 'cash_on_delivery', createdAt: new Date() }, token);
    return NextResponse.json({ orderId, total });
  } catch (e) { console.error('order create failed', e); return NextResponse.json({ error: 'Could not place your order. Please try again.' }, { status: 500 }); }
}
