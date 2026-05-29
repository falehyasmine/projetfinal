import { NextRequest, NextResponse } from 'next/server'
import { buildApiUrl } from '@/lib/backend-url'

export async function POST(req: NextRequest) {
  try {
    const {
      nom, prenom, email, password,
      role, poste, ligneAffectee, carteRFID_UID
    } = await req.json()

    if (!email || !password || !nom || !prenom) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      )
    }

    // Map frontend role keys to backend role enum
    const roleMap: Record<string, string> = {
      'admin': 'ADMIN',
      'plant_manager': 'SUPERVISEUR',
      'technician': 'TECHNICIEN',
      'viewer': 'OPERATEUR',
    }
    
    const backendRole = roleMap[role] || 'TECHNICIEN'

    // Bloquer création de compte OPERATEUR via l'app
    if (backendRole === 'OPERATEUR') {
      return NextResponse.json(
        { error: "Les opérateurs n'utilisent pas l'application" },
        { status: 400 }
      )
    }

    // Appel vers le backend NestJS
    const response = await fetch(buildApiUrl('/users'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nom, prenom, email, password,
        role:          backendRole,
        poste:         poste         ?? null,
        ligneAffectee: ligneAffectee ?? null,
        carteRFID_UID: carteRFID_UID ?? null,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur lors de la création' },
        { status: response.status }
      )
    }

    return NextResponse.json({ ok: true, user: data }, { status: 201 })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}