import {v2 as cloudinary} from 'cloudinary';
import {NextResponse, NextRequest} from 'next/server';
import {auth} from "@clerk/nextjs/server"
import { error } from 'console';
import { PrismaClient } from '@/app/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg'


const connectionString = process.env.DATABASE_URL!

// Create the adapter
const adapter = new PrismaPg({ connectionString })


const primsa = new PrismaClient({adapter});

cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
})

interface UploadImageResult {
    public_id: string;
    bytes: number;
    duration?: number;
    [key:string]: any;
}

export async function POST(request: NextRequest) {

    const {userId} = await auth();
    if (!userId) {
        return NextResponse.json({error: "Unauthorized"}, {status: 401});
    }

    if(!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET){ {
        return NextResponse.json({error: "Cloudinary not configured"}, {status: 500});
    }}

    try {
        const formData = await request.formData();
        const File = formData.get("file") as File || null;
        const title = formData.get("title") as string || "Untitled";
        const description = formData.get("description") as string || "No Description";
        const OriginalSize = formData.get("originalSize") as string;


        if (!File) {
            return NextResponse.json({error: "No video provided"}, {status: 400});
        }

        const bytes = await File.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const result =await new Promise<UploadImageResult>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                folder: "video_uploads",
                resource_type: "video",
                public_id: `${userId}_${Date.now()}`,
                transformation: [
                    { quality: "auto" , fetch_format: "auto" },

                ]
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result as UploadImageResult);
                }
            })

            uploadStream.end(buffer);
        })

        const video = await primsa.video.create({
            data: {
                
                title,
                description,
                publicId: result.public_id,
                originalSize: OriginalSize ,
                compressedSize: String(result.bytes),
                duration: result.duration  || 0,
            }
        })

        return NextResponse.json({video}, {status: 200});

        // return NextResponse.json({imageUrl: result.secure_url, public_id: result.public_id}, {status: 200});
    } catch (error) {
        console.log("Failing In Uploading Video")
        return NextResponse.json({error: "Failed to upload video"}, {status: 500});
    }finally{
        await primsa.$disconnect();
    }
}
