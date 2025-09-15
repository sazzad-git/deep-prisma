import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const deleteData = async () => {
  // where e unique field dite hobe
  //   const singleDelete = await prisma.post.delete({
  //     where: {
  //       id: 20,
  //     },
  //   });
  //   where na dile sompurno table er data delete hoye jabe tai khub careful hote hobe
  // const deleteMant = await prisma.post.deleteMany({
  //   where: {
  //     authorName: "John Doe",
  //   },
  // });
  // console.log(deleteMant);
};

deleteData();
