-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'OPERATEUR';

-- AlterTable
ALTER TABLE "alerts" ADD COLUMN     "operateurId" TEXT;

-- AddForeignKey
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_operateurId_fkey" FOREIGN KEY ("operateurId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
