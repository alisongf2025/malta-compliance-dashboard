import { cookies } from 'next/headers';

export async function GET() {
  const cookie = (await cookies()).get('session');
  const signedIn = cookie?.value === 'demo';
  return Response.json({ signedIn });
}
