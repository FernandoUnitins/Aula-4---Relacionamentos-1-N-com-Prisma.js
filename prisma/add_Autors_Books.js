const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const newAuthor = await prisma.authors.create({
    data: {
      name: 'Fernando Veríssimo',
      books: {
        create: [
          { name: 'Comédias da Vida Privada' },
          { name: 'Comédias para se Ler na Escola' },
        ],
      },
    },
    include: {
      books: true,
    },
  });

  console.log('Autor e livros criados:', newAuthor);
}

main()
  .catch(e => {
    console.error('Erro:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
