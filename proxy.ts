import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set('x-orq-locale', request.nextUrl.pathname.split('/')[1] === 'en' ? 'en' : 'fr');
  if (request.nextUrl.pathname === '/robots.txt' || process.env.SITE_PUBLIC === 'true') return NextResponse.next({ request: { headers } });
  const localhost = ['localhost', '127.0.0.1', '[::1]'].includes(request.nextUrl.hostname);
  if (process.env.SITE_LOCAL_PREVIEW !== 'true' || !localhost) {
    const secret = process.env.STAGING_PASSWORD;
    const expected = Buffer.from('Basic ' + Buffer.from('review:' + secret).toString('base64'));
    const supplied = Buffer.from(request.headers.get('authorization') ?? '');
    if (!secret || expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
      return new NextResponse('Private preview', { status: secret ? 401 : 503, headers: {
        'WWW-Authenticate': 'Basic realm="ORQ SOLUTIONS review", charset="UTF-8"',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'private, no-store',
      } });
    }
  }
  return NextResponse.next({ request: { headers }, headers: { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'private, no-store' } });
}
export const config = { matcher: ['/((?!_next/static|_next/image).*)'] };
