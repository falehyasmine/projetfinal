-- CreateEnum
CREATE TYPE "AlertStatus" AS ENUM ('DECLENCHEE', 'ACQUITTEE', 'EN_COURS', 'RESOLUE', 'ANNULEE');

-- CreateEnum
CREATE TYPE "AlertPriority" AS ENUM ('NORMAL', 'ASSISTANCE', 'CRITIQUE');

-- CreateTable
CREATE TABLE "alerts" (
    "id" TEXT NOT NULL,
    "machineName" TEXT NOT NULL,
    "ligneProduction" TEXT NOT NULL,
    "failureType" TEXT,
    "description" TEXT,
    "priority" "AlertPriority" NOT NULL DEFAULT 'NORMAL',
    "statut" "AlertStatus" NOT NULL DEFAULT 'DECLENCHEE',
    "operateurId" TEXT,
    "technicienId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "acknowledgedAt" TIMESTAMP(3),
    "startedAt" TIMESTAMP(3),
    "resolvedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "descriptionResolution" TEXT,

    CONSTRAINT "alerts_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_operateurId_fkey" FOREIGN KEY ("operateurId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_technicienId_fkey" FOREIGN KEY ("technicienId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
