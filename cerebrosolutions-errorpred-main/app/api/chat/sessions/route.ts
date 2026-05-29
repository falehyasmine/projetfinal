import { NextRequest, NextResponse } from 'next/server'
import { buildApiUrl } from '@/lib/backend-url'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await req.json()
    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 })
    }
    const response = await fetch(buildApiUrl('/chat/sessions'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId }),
    })
    const data = await response.json()
    if (!response.ok) {
      return NextResponse.json({ error: data.error || 'Failed to create session' }, { status: response.status })
    }
    return NextResponse.json(data)
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Failed to create session' }, { status: 500 })
  }
}
