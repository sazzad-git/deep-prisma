import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const batchTransection = async () => {
  const createuser = prisma.user.create({
    data: {
      user_name: "Mahmudul hasan",
      email: "mahmud@gmail.com",
    },
  });

  //   console.log(createuser);

  const updateUser = prisma.user.update({
    where: {
      id: 16,
    },
    data: {
      age: 30,
    },
  });

  //   console.log(updateUser);

  const [userData, updateData] = await prisma.$transaction([
    createuser,
    updateUser,
  ]);
  console.log(userData, updateData);
};

batchTransection();
