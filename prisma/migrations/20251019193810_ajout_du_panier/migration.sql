/*
  Warnings:

  - You are about to drop the column `quantité` on the `CartItem` table. All the data in the column will be lost.
  - Added the required column `quantite` to the `CartItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CartItem" DROP COLUMN "quantité",
ADD COLUMN     "quantite" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Orders" ALTER COLUMN "statut" DROP NOT NULL;
