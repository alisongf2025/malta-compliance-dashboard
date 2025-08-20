import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET() {
  const c = (await cookies()).get('sub_active');
  const next = c?.value === '1' ? '0' : '1';
  (await cookies()).set('sub_active', next, { httpOnly: false, path: '/' });
  redirect('/dashboard');
}
