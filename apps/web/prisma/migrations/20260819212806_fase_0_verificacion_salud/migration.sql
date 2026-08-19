-- CreateTable
CREATE TABLE "verificacion_salud" (
    "id" TEXT NOT NULL,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "verificacion_salud_pkey" PRIMARY KEY ("id")
);
