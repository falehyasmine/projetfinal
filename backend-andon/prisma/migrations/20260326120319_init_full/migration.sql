/*
  Warnings:

  - You are about to drop the column `operateurId` on the `alerts` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "alerts" DROP CONSTRAINT "alerts_operateurId_fkey";

-- AlterTable
ALTER TABLE "alerts" DROP COLUMN "operateurId";
