const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.courses.update({
    where: {
      id: '55757860-2789-479f-9c96-e0790560abd6',
    },
    data: {
      duration: 1000,
      name: 'Curso de Java na Unitins',
      description: 'Curso preparatório para Certificação Java',
    },
  });

  console.log(result);
}

main();
