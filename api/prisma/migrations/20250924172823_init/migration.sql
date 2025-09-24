/*
  Warnings:

  - You are about to drop the column `data_inclusao` on the `equipamento` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `equipamento` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `equipamento` table. All the data in the column will be lost.
  - Added the required column `ativo` to the `Equipamento` table without a default value. This is not possible if the table is not empty.
  - Added the required column `equipamento` to the `Equipamento` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `equipamento` DROP COLUMN `data_inclusao`,
    DROP COLUMN `nome`,
    DROP COLUMN `status`,
    ADD COLUMN `ativo` INTEGER NOT NULL,
    ADD COLUMN `data` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `equipamento` VARCHAR(191) NOT NULL;
