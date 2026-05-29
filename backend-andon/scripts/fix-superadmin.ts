// scripts/fix-superadmin.ts
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // 1. Vérifier l'état actuel
  const user = await prisma.user.findFirst({
    where: { role: 'SUPER_ADMIN' }, // adapte selon ton role exact
  });

  if (!user) {
    console.log('❌ Super admin introuvable');
    return;
  }

  console.log('👤 Super admin trouvé:', user.email);
  console.log('🔑 Password actuel:', user.password); // voir si vide/corrompu

  // 2. Réinitialiser le password
  const newPassword = 'SuperAdmin123!'; // change ici
  const hashed = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashed },
  });

  console.log('✅ Password réinitialisé avec succès');
  console.log('📧 Email:', user.email);
  console.log('🔐 Nouveau password:', newPassword);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());