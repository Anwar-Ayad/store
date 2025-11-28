/*
  Warnings:

  - The `statut` column on the `Orders` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "OrderStatut" AS ENUM ('PENDING', 'CONFIRMED', 'DELIVRED');

-- AlterTable
ALTER TABLE "Orders" DROP COLUMN "statut",
ADD COLUMN     "statut" "OrderStatut" DEFAULT 'PENDING';
