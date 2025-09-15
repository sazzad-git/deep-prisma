import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const paginationSorting = async () => {
  // offset pagination huge data set er jonne khub slow kaj kore tai cursor pagination use kora hoy
  const offsetPagination = await prisma.post.findMany({
    skip: 5,
    take: 2,
  });
  //   console.log("offsetPagination", offsetPagination);

  //   cursor pagination

  const cursorPagination = await prisma.post.findMany({
    skip: 5,
    take: 2,
    cursor: {
      id: 10,
    },
  });
  //   console.log("offsetPagination", cursorPagination);

  // sorting
  const sorting = await prisma.post.findMany({
    orderBy: {
      //   title: "asc",
      id: "desc",
    },
    skip: 2,
    take: 2,
    where: {
      title: "My first post",
    },
  });
//   console.log("sorting", sorting);
};

paginationSorting();
