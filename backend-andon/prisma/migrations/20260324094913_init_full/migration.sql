/*
  Warnings:

  - The values [OPERATEUR] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `operateurId` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the `AlertData` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SensorData` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[carteRFID_UID]` on the table `users` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "EscaladeNiveau" AS ENUM ('TECHNICIEN', 'SUPERVISEUR', 'ADMIN');

-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'SUPERVISEUR', 'TECHNICIEN');
ALTER TABLE "users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "users" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "Role_old";
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'TECHNICIEN';
COMMIT;

-- DropForeignKey
ALTER TABLE "alerts" DROP CONSTRAINT "alerts_operateurId_fkey";

-- AlterTable
ALTER TABLE "alerts" DROP COLUMN "operateurId";

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'TECHNICIEN';

-- DropTable
DROP TABLE "AlertData";

-- DropTable
DROP TABLE "SensorData";

-- CreateTable
CREATE TABLE "escalades" (
    "id" TEXT NOT NULL,
    "alertId" TEXT NOT NULL,
    "niveau" "EscaladeNiveau" NOT NULL,
    "notifiedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "message" TEXT,

    CONSTRAINT "escalades_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sensor_data" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "machineName" TEXT NOT NULL,
    "airTempK" DOUBLE PRECISION,
    "machineTempK" DOUBLE PRECISION,
    "motorRPM" DOUBLE PRECISION,
    "toolWear" DOUBLE PRECISION,

    CONSTRAINT "sensor_data_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lignes_production" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lignes_production_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "machines" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "ligneId" TEXT NOT NULL,
    "typeMachineId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "machines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "types_machines" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "types_machines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "failure_codes" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "typeMachineId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "failure_codes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "lignes_production_nom_key" ON "lignes_production"("nom");

-- CreateIndex
CREATE UNIQUE INDEX "types_machines_nom_key" ON "types_machines"("nom");

-- CreateIndex
CREATE UNIQUE INDEX "failure_codes_code_key" ON "failure_codes"("code");

-- CreateIndex
CREATE UNIQUE INDEX "users_carteRFID_UID_key" ON "users"("carteRFID_UID");

-- AddForeignKey
ALTER TABLE "escalades" ADD CONSTRAINT "escalades_alertId_fkey" FOREIGN KEY ("alertId") REFERENCES "alerts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "machines" ADD CONSTRAINT "machines_ligneId_fkey" FOREIGN KEY ("ligneId") REFERENCES "lignes_production"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "machines" ADD CONSTRAINT "machines_typeMachineId_fkey" FOREIGN KEY ("typeMachineId") REFERENCES "types_machines"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "failure_codes" ADD CONSTRAINT "failure_codes_typeMachineId_fkey" FOREIGN KEY ("typeMachineId") REFERENCES "types_machines"("id") ON DELETE SET NULL ON UPDATE CASCADE;
