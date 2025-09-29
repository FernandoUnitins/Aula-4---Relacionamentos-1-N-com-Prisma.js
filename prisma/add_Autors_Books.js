const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const newAuthor = await prisma.authors.create({
    data: {
      name: 'Fernando Veríssimo3',
      books: {
        create: [
          { name: 'Comédias da Vida Privada3' },
          { name: 'Comédias para se Ler na Escola3' },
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
    console.error('Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
