-- CreateTable
CREATE TABLE "SensorLog" (
    "id" SERIAL NOT NULL,
    "airTempK" DOUBLE PRECISION,
    "machineTempK" DOUBLE PRECISION,
    "toolWear" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SensorLog_pkey" PRIMARY KEY ("id")
);
