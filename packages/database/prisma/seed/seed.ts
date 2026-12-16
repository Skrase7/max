import bcrypt from "bcrypt";
import { PrismaClient } from "../../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const roleNames = ["Владелец", "Администратор", "Участник"];
  const roles = new Map<string, string>();

  for (const name of roleNames) {
    const role = await prisma.role.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    roles.set(name, role.id);
  }

  const seedUsers = [
    {
      name: "Тестовый владелец",
      login: "owner",
      password: "owner-dev-only",
      roleName: "Владелец",
    },
    {
      name: "Тестовый администратор",
      login: "admin",
      password: "admin-dev-only",
      roleName: "Администратор",
    },
    {
      name: "Тестовый участник",
      login: "member",
      password: "member-dev-only",
      roleName: "Участник",
    },
  ];
  const userIds = new Map<string, string>();

  for (const seedUser of seedUsers) {
    const roleId = roles.get(seedUser.roleName);
    if (!roleId) {
      throw new Error(`Missing seeded role: ${seedUser.roleName}`);
    }

    const password = await bcrypt.hash(seedUser.password, 8);
    const user = await prisma.user.upsert({
      where: { login: seedUser.login },
      update: { name: seedUser.name, password, roleId },
      create: {
        name: seedUser.name,
        login: seedUser.login,
        password,
        roleId,
      },
    });
    userIds.set(seedUser.login, user.id);
  }

  const ownerId = userIds.get("owner");
  const memberId = userIds.get("member");
  if (!ownerId || !memberId) {
    throw new Error("Seed users for task author and assignee were not created");
  }

  await prisma.task.updateMany({
    where: { authorId: null },
    data: { authorId: ownerId, assigneeId: memberId },
  });

  if ((await prisma.task.count()) === 0) {
    const seedTasks = [
      {
        title: "Первая задача",
        description: "Проверить подключение к БД",
        isDone: true,
      },
      {
        title: "Вторая задача",
        description: "Проверить подключение к БД",
        isDone: true,
      },
      {
        title: "3 задача",
        description: "Проверить подключение к БД",
        isDone: false,
      },
    ];

    for (const task of seedTasks) {
      await prisma.task.create({
        data: { ...task, authorId: ownerId, assigneeId: memberId },
      });
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
