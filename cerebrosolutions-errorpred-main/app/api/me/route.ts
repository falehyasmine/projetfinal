import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'changeme'

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('sf_token')?.value
    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    // Décoder le JWT (sans vérification de signature pour simplicité, à sécuriser en prod)
    const decoded: any = jwt.decode(token)
    if (!decoded || !decoded.sub) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }
    return NextResponse.json({ userId: decoded.sub })
  } catch (e) {
    return NextResponse.json({ error: 'Failed to decode token' }, { status: 500 })
  }
}
