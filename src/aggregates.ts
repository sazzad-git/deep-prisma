import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const aggregate = async () => {
  // aggregate for avarage number
  const avarage = await prisma.user.aggregate({
    _avg: {
      age: true,
    },
  });

  //   Sum of all number
  const sumAge = await prisma.user.aggregate({
    _sum: {
      age: true,
    },
  });

  //   Cound of all number
  const countAge = await prisma.user.aggregate({
    _count: {
      age: true,
    },
  });
  //   find number of record
  const countData = await prisma.user.count();

  //   find max number
  const maxAge = await prisma.user.aggregate({
    _max: {
      age: true,
    },
  });

  //   find minimum number
  const minAge = await prisma.user.aggregate({
    _min: {
      age: true,
    },
  });

  //   sudhu ei field e aggregrate e number charao onno field e kaj korbe
  const countField = await prisma.post.aggregate({
    _count: {
      title: true,
    },
    where: {
      published: true,
    },
  });

  console.log(countField);
};

aggregate();
