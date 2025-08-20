import { cookies } from 'next/headers';

export async function GET() {
  // In production: look up the user's subscription via your DB after auth.
  const cookie = (await cookies()).get('sub_active');
  const active = cookie?.value === '1';
  return Response.json({ active });
}
