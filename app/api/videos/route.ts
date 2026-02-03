import {NextRequest, NextResponse} from "next/server"
// import {PrismaClient} from "@app/generated/prisma/client"; 
// import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaClient } from "@/app/generated/prisma/client";
import { log } from "mathjs";
import { PrismaPg } from '@prisma/adapter-pg'

//new Version of Prisma 
//We need to create adapter for prisma pg
//then pass it to prisma client

// Create the adapter
const connectionString = process.env.DATABASE_URL!
const adapter = new PrismaPg({ connectionString })

const prisma = new PrismaClient({ adapter })

    


// const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
    try {
        const videos = await prisma.video.findMany({
            orderBy:{createdAt:"desc"}
        })
        return NextResponse.json(videos)
    } catch (error:any) {
        console.log("Error in Db Connection")
        return NextResponse.json({error: error.message, errors: "Error fetching Videos"}, {status: 500})
        
    }finally{
        await prisma.$disconnect();
    }
}