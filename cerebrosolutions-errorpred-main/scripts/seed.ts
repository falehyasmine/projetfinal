import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const users = [
    {
      nom: 'Ben Ali', prenom: 'Mohamed',
      email: 'superadmin@sf.com', password: 'super123',
      role: 'SUPER_ADMIN', poste: 'Direction',
    },
    {
      nom: 'Trabelsi', prenom: 'Sami',
      email: 'admin@sf.com', password: 'admin123',
      role: 'ADMIN', poste: 'Administration',
    },
    {
      nom: 'Gharbi', prenom: 'Leila',
      email: 'superviseur@sf.com', password: 'super123',
      role: 'SUPERVISEUR', poste: 'Supervision',
      ligneAffectee: 'Ligne A',
    },
    {
      nom: 'Mbarki', prenom: 'Youssef',
      email: 'tech@sf.com', password: 'tech123',
      role: 'TECHNICIEN', poste: 'Maintenance',
      carteRFID_UID: 'RFID001',
    },
  ]

  for (const u of users) {
    await prisma.user.upsert({
      where:  { email: u.email },
      update: {},
      create: {
        ...u,
        password: await bcrypt.hash(u.password, 12),
      } as any,
    })
    console.log(`✅ ${u.role} — ${u.prenom} ${u.nom}`)
  }
}

main().finally(() => prisma.$disconnect()) 
