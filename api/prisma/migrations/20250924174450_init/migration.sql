/*
  Warnings:

  - You are about to drop the column `email` on the `usuario` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `usuario` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `Usuario_email_key` ON `usuario`;

-- AlterTable
ALTER TABLE `usuario` DROP COLUMN `email`,
    DROP COLUMN `nome`;
