import { NextRequest, NextResponse } from 'next/server'
import { buildApiUrl } from '@/lib/backend-url'

// Appelé par le bouton physique / IoT — pas d'auth requise
// OU appelé par le frontend avec auth pour planifier une intervention
export async function POST(req: NextRequest) {
  try {
    const { machineName, ligneProduction, priority, description, scheduledDate } = await req.json()

    if (!machineName || !ligneProduction) {
      return NextResponse.json(
        { error: 'machineName et ligneProduction requis' },
        { status: 400 }
      )
    }

    // Check if we have a token (from frontend) or not (from IoT button)
    const token = req.cookies.get('sf_token')?.value
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    
    // Add auth header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    // Appel vers le backend NestJS
    const response = await fetch(buildApiUrl('/alerts'), {
      method: 'POST',
      headers,
      body: JSON.stringify({
        machineName,
        ligneProduction,
        priority: priority ?? 'MAJEURE',
        description: description || null,
        scheduledDate: scheduledDate || null,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur création alerte' },
        { status: response.status }
      )
    }

    return NextResponse.json({ ok: true, alert: data }, { status: 201 })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}