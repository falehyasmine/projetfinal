import { NextRequest, NextResponse } from 'next/server'
import { buildApiUrl } from '@/lib/backend-url'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email et mot de passe requis' },
        { status: 400 }
      )
    }

    const response = await fetch(buildApiUrl('/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Identifiants incorrects' },
        { status: response.status }
      )
    }

    const userData = {
      id:            data.user.id,
      email:         data.user.email,
      role:          data.user.role,
      nom:           data.user.nom,
      prenom:        data.user.prenom,
      poste:         data.user.poste,
      ligneAffectee: data.user.ligneAffectee,
    }

    const res = NextResponse.json({ ok: true, user: userData })

    const isSecure =
      req.nextUrl.protocol === 'https:' ||
      req.headers.get('x-forwarded-proto') === 'https'

    // ✅ accessToken (pas access_token)
    res.cookies.set('sf_token', data.accessToken, {
      httpOnly: true,
      secure:   isSecure,
      sameSite: 'lax',
      maxAge:   60 * 60 * 24 * 7,
      path:     '/',
    })

    res.cookies.set('sf_user', JSON.stringify(userData), {
      httpOnly: false,
      secure:   isSecure,
      sameSite: 'lax',
      maxAge:   60 * 60 * 24 * 7,
      path:     '/',
    })

    return res

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}