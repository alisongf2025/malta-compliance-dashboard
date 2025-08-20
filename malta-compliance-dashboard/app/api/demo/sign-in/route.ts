import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET() {
  (await cookies()).set('session', 'demo', { httpOnly: false, path: '/' });
  redirect('/dashboard');
}
