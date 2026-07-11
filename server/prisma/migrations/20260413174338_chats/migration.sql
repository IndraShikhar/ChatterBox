/*
  Warnings:

  - A unique constraint covering the columns `[user_a_id,user_b_id]` on the table `Chats` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Chats_user_a_id_user_b_id_key" ON "Chats"("user_a_id", "user_b_id");
