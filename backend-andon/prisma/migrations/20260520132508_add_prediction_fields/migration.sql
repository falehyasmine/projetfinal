-- AlterTable
ALTER TABLE "predictions" ADD COLUMN     "actionRequired" TEXT,
ADD COLUMN     "confidence" DOUBLE PRECISION,
ADD COLUMN     "estimatedFailureAt" TEXT,
ADD COLUMN     "modeFlags" JSONB,
ADD COLUMN     "predictedClass" INTEGER,
ADD COLUMN     "predictedLabel" TEXT,
ADD COLUMN     "probabilities" JSONB,
ADD COLUMN     "trigger" TEXT;
