/*
  Warnings:

  - The values [DELIVRED] on the enum `OrderStatut` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "OrderStatut_new" AS ENUM ('PENDING', 'CANCELED', 'CONFIRMED', 'DELIVERED');
ALTER TABLE "public"."Orders" ALTER COLUMN "statut" DROP DEFAULT;
ALTER TABLE "Orders" ALTER COLUMN "statut" TYPE "OrderStatut_new" USING ("statut"::text::"OrderStatut_new");
ALTER TYPE "OrderStatut" RENAME TO "OrderStatut_old";
ALTER TYPE "OrderStatut_new" RENAME TO "OrderStatut";
DROP TYPE "public"."OrderStatut_old";
ALTER TABLE "Orders" ALTER COLUMN "statut" SET DEFAULT 'PENDING';
COMMIT;
