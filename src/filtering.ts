import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const filtering = async () => {
  // and Filtering sob condition match kore data dibe
  // const andFiltering = await prisma.post.findMany({
  // where: {
  //     AND: [
  //         {
  //             title: {
  //                 contains: "JavaScript"
  //             },
  //             {published: true}
  //         }
  //     ]
  // }
  //     })

  // or filtering je kono ekta match holei hobe
  const orFiltering = await prisma.post.findMany({
    where: {
      OR: [
        {
          title: {
            contains: "JavaScript",
          },
        },
        { published: true },
      ],
    },
  });

  // not filtering jeta condition e diba seta bad diye baki gula dibe

  const notFiltering = await prisma.post.findMany({
    where: {
      NOT: [
        {
          title: {
            contains: "JavaScript",
          },
          published: true,
        },
      ],
    },
  });

  //   start with surur condition
  const startWith = await prisma.user.findMany({
    where: {
      email: {
        // for endswith
        // endsWith: ".com",
        // for start with
        // startsWith: "s",
        // equals
        equals: "sazzad@gmail.com",
      },
    },
  });

  //   find with array
  const userNameArray = ["Sazzad", "Sazzadur", "Sazzadur1"];
  const userNameByArray = await prisma.user.findMany({
    where: {
      user_name: {
        in: userNameArray,
      },
    },
  });

  //   relational queries, ek model theke relation er madhome onno design e
  const inDepthData = await prisma.user.findUnique({
    where: {
      id: 3,
    },
    include: {
      posts: {
        include: {
          post_category: {
            include: {
              category: true,
            },
          },
        },
      },
    },
  });

  console.dir(inDepthData, { depth: Infinity });
};

filtering();
