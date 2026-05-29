-- CreateTable
CREATE TABLE "AlertData" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "machineName" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "statut" TEXT NOT NULL,
    "technicien" TEXT,
    "tempsReponse" TEXT,

    CONSTRAINT "AlertData_pkey" PRIMARY KEY ("id")
);
