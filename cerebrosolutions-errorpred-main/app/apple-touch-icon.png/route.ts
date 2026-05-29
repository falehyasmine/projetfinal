import { readFile } from 'fs/promises'
import { join } from 'path'
import { NextResponse } from 'next/server'

export async function GET() {
  const iconPath = join(process.cwd(), 'public', 'apple-touch-icon.png')
  const icon = await readFile(iconPath)

  return new NextResponse(icon, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'no-store',
    },
  })
}
