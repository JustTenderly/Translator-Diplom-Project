/*
  Warnings:

  - You are about to drop the `Flashcard` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `FlashcardDeck` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Flashcard" DROP CONSTRAINT "Flashcard_flashcardDeckId_fkey";

-- DropForeignKey
ALTER TABLE "Flashcard" DROP CONSTRAINT "Flashcard_userId_fkey";

-- DropForeignKey
ALTER TABLE "FlashcardDeck" DROP CONSTRAINT "FlashcardDeck_userId_fkey";

-- DropTable
DROP TABLE "Flashcard";

-- DropTable
DROP TABLE "FlashcardDeck";
