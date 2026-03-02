import { NextResponse } from 'next/server';
import { sessionCookieName } from '@/lib/session';

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL('/', request.url), 303);

  response.cookies.set({
    name: sessionCookieName,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0
  });

  return response;
}