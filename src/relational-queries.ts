import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient()

const relationalQueries = async () =>{

    // fluent api sudu post er data pabo
    // const user = await prisma.user.findUnique({
    //     where: {
    //         id: 3
    //     }
    // }).profile()

    // include queries post er data soho users er datao pabo
    //  const user = await prisma.user.findUnique({
    //     where: {
    //         id: 3
    //     },
    //     include: {
    //         posts: true
    //     }
    // })

    // relational queries

    const publishedPostUsers = await prisma.user.findMany({
        include: {
            posts: {
                where: {
                    published: true
            }
        }
        }
    })

    console.dir(publishedPostUsers, {depth: Infinity})
}

relationalQueries()