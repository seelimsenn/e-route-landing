import { cookies } from 'next/headers';
import { readSession } from '@/lib/admin-auth';
import { AdminClient } from './panel';
export const dynamic = 'force-dynamic';
export default async function AdminPage() { const session = readSession((await cookies()).get('eroute_admin')?.value); return <AdminClient email={session?.email ?? null} />; }
