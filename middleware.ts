import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { sessionCookieName } from '@/lib/session';

async function createExpectedSessionValue() {
  const adminUser = process.env.ADMIN_USER;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminUser || !adminPassword) return null;

  const raw = `${adminUser}:${adminPassword}`;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
  return Array.from(new Uint8Array(digest))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('');
}

export async function middleware(request: NextRequest) {
  const sessionValue = request.cookies.get(sessionCookieName)?.value;
  const expected = await createExpectedSessionValue();

  if (!sessionValue || !expected || sessionValue !== expected) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*']
};