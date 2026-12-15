import { NextResponse } from 'next/server';
import { getOpenSlots, canAutoConfirm, supabaseConnected } from '@/lib/bookings';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const exclude = new URL(req.url).searchParams.get('exclude') ?? undefined;
  try {
    const slots = await getOpenSlots(exclude && /^[0-9a-f-]{36}$/.test(exclude) ? exclude : undefined);
    return NextResponse.json({ slots, mode: canAutoConfirm() ? 'instant' : 'request', live: supabaseConnected });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Availability is temporarily unavailable.' }, { status: 503 });
  }
}
