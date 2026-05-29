import { readFile } from 'fs/promises'
import { join } from 'path'
import { NextResponse } from 'next/server'

export async function GET() {
  const manifestPath = join(process.cwd(), 'public', 'manifest.json')
  const manifest = await readFile(manifestPath)

  return new NextResponse(manifest, {
    headers: {
      'Content-Type': 'application/manifest+json',
      'Cache-Control': 'no-store',
    },
  })
}
