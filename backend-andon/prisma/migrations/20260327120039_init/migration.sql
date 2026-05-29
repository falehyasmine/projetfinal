/*
  Warnings:

  - You are about to drop the column `failureType` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the column `typeMachineId` on the `failure_codes` table. All the data in the column will be lost.
  - You are about to drop the column `typeMachineId` on the `machines` table. All the data in the column will be lost.
  - You are about to drop the column `machineName` on the `sensor_data` table. All the data in the column will be lost.
  - You are about to drop the `types_machines` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `machineId` to the `sensor_data` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "failure_codes" DROP CONSTRAINT "failure_codes_typeMachineId_fkey";

-- DropForeignKey
ALTER TABLE "machines" DROP CONSTRAINT "machines_typeMachineId_fkey";

-- AlterTable
ALTER TABLE "alerts" DROP COLUMN "failureType",
ADD COLUMN     "createdById" TEXT,
ADD COLUMN     "failureCodeId" TEXT;

-- AlterTable
ALTER TABLE "failure_codes" DROP COLUMN "typeMachineId",
ADD COLUMN     "niveauCriticite" TEXT;

-- AlterTable
ALTER TABLE "machines" DROP COLUMN "typeMachineId";

-- AlterTable
ALTER TABLE "sensor_data" DROP COLUMN "machineName",
ADD COLUMN     "machineId" TEXT NOT NULL,
ADD COLUMN     "torqueNm" DOUBLE PRECISION;

-- DropTable
DROP TABLE "types_machines";

-- CreateTable
CREATE TABLE "predictions" (
    "id" TEXT NOT NULL,
    "machineId" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "typePredit" TEXT,
    "niveau" TEXT NOT NULL,
    "declenchee" BOOLEAN NOT NULL DEFAULT false,
    "details" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "predictions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_sessions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "chat_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_messages" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_messages_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_failureCodeId_fkey" FOREIGN KEY ("failureCodeId") REFERENCES "failure_codes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sensor_data" ADD CONSTRAINT "sensor_data_machineId_fkey" FOREIGN KEY ("machineId") REFERENCES "machines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "predictions" ADD CONSTRAINT "predictions_machineId_fkey" FOREIGN KEY ("machineId") REFERENCES "machines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_sessions" ADD CONSTRAINT "chat_sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_messages" ADD CONSTRAINT "chat_messages_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "chat_sessions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
