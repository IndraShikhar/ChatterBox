/*
  Warnings:

  - The primary key for the `OnboardingToken` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `username` on the `OnboardingToken` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `OnboardingToken` will be added. If there are existing duplicate values, this will fail.
  - The required column `id` was added to the `OnboardingToken` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `userId` to the `OnboardingToken` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "OnboardingToken" DROP CONSTRAINT "OnboardingToken_username_fkey";

-- DropIndex
DROP INDEX "OnboardingToken_username_key";

-- AlterTable
ALTER TABLE "OnboardingToken" DROP CONSTRAINT "OnboardingToken_pkey",
DROP COLUMN "username",
ADD COLUMN     "id" TEXT NOT NULL,
ADD COLUMN     "userId" TEXT NOT NULL,
ADD CONSTRAINT "OnboardingToken_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE UNIQUE INDEX "OnboardingToken_userId_key" ON "OnboardingToken"("userId");

-- AddForeignKey
ALTER TABLE "OnboardingToken" ADD CONSTRAINT "OnboardingToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
