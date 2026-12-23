import { NextResponse, type NextRequest } from 'next/server';
export function GET(request: NextRequest) { return NextResponse.redirect(new URL('/fr/',request.url),307); }
