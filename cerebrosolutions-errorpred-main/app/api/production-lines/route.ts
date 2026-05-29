


import { NextRequest, NextResponse } from 'next/server';
import { buildApiUrl } from '@/lib/backend-url';
const BACKEND_URL = buildApiUrl('/production-lines');

function getAuthHeader(req: NextRequest) {
  // Utilise uniquement req.cookies pour compatibilité maximale
  const token = req.cookies.get('sf_token')?.value || '';
  return token ? `Bearer ${token}` : '';
}

export async function GET(req: NextRequest) {
  const res = await fetch(BACKEND_URL, {
    method: 'GET',
    headers: {
      'Authorization': getAuthHeader(req),
    },
    cache: 'no-store',
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const res = await fetch(BACKEND_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': getAuthHeader(req),
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}


// DELETE expects /api/production-lines?id=xxx
export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ message: 'Missing id' }, { status: 400 });
  }
  const url = `${BACKEND_URL}/${encodeURIComponent(id)}`;
  const res = await fetch(url, {
    method: 'DELETE',
    headers: {
      'Authorization': getAuthHeader(req),
    },
  });
  let data = null;
  try { data = await res.json(); } catch {}
  return NextResponse.json(data, { status: res.status });
}


// PATCH expects /api/production-lines?id=xxx
export async function PATCH(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ message: 'Missing id' }, { status: 400 });
  }
  const body = await req.json();
  const url = `${BACKEND_URL}/${encodeURIComponent(id)}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': getAuthHeader(req),
    },
    body: JSON.stringify(body),
  });
  let data = null;
  try { data = await res.json(); } catch {}
  return NextResponse.json(data, { status: res.status });
}
