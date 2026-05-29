-- CreateTable
CREATE TABLE "escalade_configs" (
    "id" TEXT NOT NULL,
    "niveau" "EscaladeNiveau" NOT NULL,
    "delaiMinutes" INTEGER NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "escalade_configs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "escalade_configs_niveau_key" ON "escalade_configs"("niveau");
