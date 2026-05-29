import { NextRequest, NextResponse } from 'next/server'
import { API_V1_BASE } from '@/lib/backend-url'

export const BACKEND_BASE_URL = process.env.BACKEND_API_URL ?? API_V1_BASE

const METHODS_WITHOUT_BODY = new Set(['GET', 'HEAD'])

type RouteParams = Record<string, string | string[]>

interface ProxyContext {
  params?: RouteParams

  }

type PathFactory = string | ((context: ProxyContext) => string | Promise<string>);

export function getRouteParam(
  params: RouteParams | undefined,
  key: string,
): string {
  const value = params?.[key]
  if (Array.isArray(value)) {
    if (!value[0]) throw new Error(`Missing route param: ${key}`)
    return value[0]
  }
  if (!value) {
    throw new Error(`Missing route param: ${key}`)
  }
  return value
}

export function createProxy(pathFactory: PathFactory) {
  return async (req: NextRequest, context: ProxyContext = {}) => {
    const token = req.cookies.get('sf_token')?.value
    console.log('[api-proxy] sf_token from cookie:', token)

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    let backendPath: string
    try {
      backendPath = await resolvePathAsync(pathFactory, context)
    } catch (error) {
      return NextResponse.json(
        { error: (error as Error).message ?? 'Invalid proxy path' },
        { status: 400 },
      )
    }

    try {
      const targetUrl = buildTargetUrl(backendPath, req.nextUrl.search)
      const init = await buildRequestInit(req, token)
      const backendResponse = await fetch(targetUrl, init)

      const response = new NextResponse(backendResponse.body, {
        status: backendResponse.status,
        statusText: backendResponse.statusText,
      })

      backendResponse.headers.forEach((value, key) => {
        const lower = key.toLowerCase()
        if (['content-length', 'transfer-encoding', 'connection'].includes(lower)) return
        response.headers.set(key, value)
      })

      return response
    } catch (error) {
      console.error('[api-proxy]', error)
      return NextResponse.json({ error: 'Upstream request failed' }, { status: 502 })
    }
  }
}


async function resolvePathAsync(pathFactory: PathFactory, context: ProxyContext): Promise<string> {
  const raw = typeof pathFactory === 'function' ? await pathFactory(context) : pathFactory;
  if (!raw) {
    throw new Error('Proxy path is required');
  }
  if (typeof raw !== 'string') {
    throw new Error('Proxy path must resolve to a string');
  }
  return raw.replace(/^\/+/g, '');
}

function resolvePath(pathFactory: PathFactory, context: ProxyContext): string {
  const raw = typeof pathFactory === 'function' ? pathFactory(context) : pathFactory;
  if (!raw) {
    throw new Error('Proxy path is required');
  }
  if (typeof raw !== 'string') {
    throw new Error('Proxy path must resolve to a string');
  }
  return raw.replace(/^\/+/g, '');
}

function buildTargetUrl(path: string, search: string): string {
  const base = BACKEND_BASE_URL.replace(/\/$/, '')
  const url = new URL(`${base}/${path}`)
  if (search) {
    url.search = search
  }
  return url.toString()
}

async function buildRequestInit(req: NextRequest, token: string): Promise<RequestInit> {
  const headers = new Headers()
  req.headers.forEach((value, key) => {
    const lower = key.toLowerCase()
    if (['connection', 'content-length', 'host', 'authorization'].includes(lower)) return
    headers.set(key, value)
  })
  headers.set('Authorization', `Bearer ${token}`)

  const method = req.method.toUpperCase()
  if (METHODS_WITHOUT_BODY.has(method)) {
    return { method, headers, cache: 'no-store' }
  }

  const body = await req.arrayBuffer()
  return { method, headers, body, cache: 'no-store' }
}
