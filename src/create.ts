
import { PrismaClient } from "@prisma/client";
import { connect } from "http2";

const prisma = new PrismaClient();

const main = async () => {
  // const createMany = await prisma.post.createMany({
  //   data: [
  //     {
  //       title: "My first post",
  //       content: "This is my first post content",
  //       authorName: "John Doe",
  //     },
  //     {
  //       title: "My second post",
  //       content: "This is my second post content",
  //       authorName: "Jane Smith",
  //     },
  //     {
  //       title: "My third post",
  //       content: "This is my third post content",
  //       authorName: "Alice Johnson",
  //     },
  //     {
  //       title: "My fourth post",
  //       content: "This is my fourth post content",
  //       authorName: "Bob Brown",
  //     },
  //   ],
  // });

  //   for checking the output
  // console.log(createMany);

// const createUser = await prisma.user.create({
//   data: {
//     user_name: "Sazzadur6",
//     email: "sazzad@gmail.com",
//     role: 'admin'
//   }
// })

// const createProfile = await prisma.profile.create({
//   data: {
//     bio: 'this is first bio',
//     user_id: 8
//   }
// })

// const createCategory = await prisma.category.create({
//   data:{
//     name: "TypeScript",
//   }
// })

const createPost = await prisma.post.create({
  data:{
    title: "this is JavaScript",
    content: "this is content",
    author_id: 3,
    post_category:{
      create: [
        {category_id: 1},
        {category_id: 3},
        {category_id: 5}
      ]
      // create: {
        // category_id: 2
        // category: {
        //   connect: { id: 5}
        // }
      // }
    }
  },
  include: {
    post_category: true
  }
})

console.log(createPost)

};

main();
