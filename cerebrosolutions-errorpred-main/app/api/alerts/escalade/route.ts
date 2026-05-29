import { NextResponse } from 'next/server'
import { buildApiUrl } from '@/lib/backend-url'

// Appelé par un cron job toutes les minutes
export async function POST() {
  try {
    // Appel vers le backend NestJS
    const response = await fetch(buildApiUrl('/alerts/escalade/check'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur escalade' },
        { status: response.status }
      )
    }

    return NextResponse.json({ ok: true, ...data })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}