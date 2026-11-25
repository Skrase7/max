import { PrismaClient } from "../../database/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.task.create({
    data: {
      title: "Первая задача",
      description: "Проверить подключение к БД",
      isDone: true,
    },
  });

  await prisma.task.create({
    data: {
      title: "Вторая задача",
      description: "Проверить подключение к БД",
      isDone: true,
    },
  });
  
  await prisma.task.create({
    data: {
      title: "3 задача",
      description: "Проверить подключение к БД",
      isDone: false,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });