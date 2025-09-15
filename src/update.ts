import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const update = async () => {
  // caile sompurno othoba jekono ekta field update kora jabe
  const updateAPost = await prisma.post.update({
    where: {
      id: 25,
    },
    data: {
      //   title: "Updated Post Title",
      //   content: "Updated content for the post",
      published: false,
      //   authorName: "Updated Author Name",
    },
  });

  //   caile ekta field o change kora jabe abar onek field o change kora jabe, ekhane count dibe koto gula update hoyeche ekhane where unique important na
  //   const updateMany = await prisma.post.updateMany({
  //     where: {
  //       published: false,
  //     },
  //     data: {
  //       published: true,
  //     },
  //   });

  //   thakle update kore dibe na thakle notun field create korbe
  //   const upsertData = await prisma.post.upsert({
  //     where: {
  //       id: 18,
  //     },

  //     update: {
  //       title: "Upserted Post Title",
  //     },
  //     create: {
  //       title: "New Upserted Post",
  //       content: "Content for the new upserted post",
  //     },
  //   });

  //   sudhu specific field gula niye asbe
  const findUnique = await prisma.post.findFirstOrThrow({
    where: {
      id: 18,
    },
    select: {
      title: true,
      content: true,
    },
  });

  console.log(findUnique);
};

update();
