/*
  Warnings:

  - You are about to drop the column `url` on the `Files` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Files" DROP COLUMN "url",
ADD COLUMN     "path" TEXT NOT NULL DEFAULT '';
