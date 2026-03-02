import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createSessionValue } from '@/lib/auth';
import { sessionCookieName } from '@/lib/session';

export default function DashboardPage() {
  const cookieStore = cookies();
  const sessionValue = cookieStore.get(sessionCookieName)?.value;

  if (!sessionValue || sessionValue !== createSessionValue()) {
    redirect('/');
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
        position: 'relative'
      }}
    >
      <form action="/api/logout" method="POST" style={{ position: 'absolute', top: 20, right: 20 }}>
        <button
          type="submit"
          style={{
            border: '1px solid #d0d5dd',
            background: '#fff',
            borderRadius: 8,
            padding: '0.45rem 0.75rem',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </form>
      <h1>Dashboard</h1>
    </main>
  );
}