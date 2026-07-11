-- AlterTable
ALTER TABLE "User" ADD COLUMN     "avatar_url" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "is_suspended" BOOLEAN NOT NULL DEFAULT false;
