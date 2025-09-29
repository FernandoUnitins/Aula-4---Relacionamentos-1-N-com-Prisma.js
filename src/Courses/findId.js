const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.courses.findMany({
    where: {
      id: 'b9460d4c-5927-416f-a524-b1841af9c20a',
    },
  });

  console.log(courses);
}

main();
