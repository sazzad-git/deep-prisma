import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const main = async () => {
  //   const result = await prisma.post.create({
  //     data: {
  //       title: "My first post",
  //       content: "This is my first post content",
  //       authorName: "John Doe",
  //     },
  //   });

  const findFirst = await prisma.post.findFirstOrThrow({
    where: {
      published: false,
    },
  });

  //   sudhu unique jinish er jonno kaj kore
  const findUnique = await prisma.post.findUnique({
    where: {
      id: 2,
    },
  });

  //   sob data niye asbe
  const findMany = await prisma.post.findMany();

  //   for checking the output
  console.log(findMany);
};

main();
