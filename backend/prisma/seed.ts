import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.quiz.create({
    data: {
      title: 'Sample Quiz: Basics',
      questions: {
        create: [
          {
            order: 0,
            type: 'boolean',
            prompt: 'Is the sky blue?',
            meta: JSON.stringify({ correct: true }),
          },
          {
            order: 1,
            type: 'input',
            prompt: 'What is 2+2?',
            meta: JSON.stringify({ correct: '4' }),
          },
          {
            order: 2,
            type: 'checkbox',
            prompt: 'Select prime numbers',
            meta: JSON.stringify({ options: ['2', '3', '4', '5'], correctIndexes: [0, 1, 3] }),
          },
        ],
      },
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
