-- CreateTable
CREATE TABLE "kpi_snapshots" (
    "id" TEXT NOT NULL,
    "machineId" TEXT NOT NULL,
    "period" TEXT NOT NULL,
    "periodStart" TIMESTAMP(3) NOT NULL,
    "periodEnd" TIMESTAMP(3) NOT NULL,
    "mtta" DOUBLE PRECISION,
    "mttr" DOUBLE PRECISION,
    "mtbf" DOUBLE PRECISION,
    "availability" DOUBLE PRECISION,
    "alertCount" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "kpi_snapshots_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "kpi_snapshots_machineId_period_idx" ON "kpi_snapshots"("machineId", "period");

-- CreateIndex
CREATE UNIQUE INDEX "kpi_snapshots_machineId_period_periodStart_key" ON "kpi_snapshots"("machineId", "period", "periodStart");

-- AddForeignKey
ALTER TABLE "kpi_snapshots" ADD CONSTRAINT "kpi_snapshots_machineId_fkey" FOREIGN KEY ("machineId") REFERENCES "machines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
