/*
  Warnings:

  - You are about to drop the `SensorLog` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "SensorLog";

-- CreateTable
CREATE TABLE "SensorData" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "machineName" TEXT NOT NULL,
    "airTempK" DOUBLE PRECISION,
    "machineTempK" DOUBLE PRECISION,
    "motorRPM" DOUBLE PRECISION,
    "motorAngle" DOUBLE PRECISION,
    "toolWear" DOUBLE PRECISION,

    CONSTRAINT "SensorData_pkey" PRIMARY KEY ("id")
);
