import {v2 as cloudinary} from 'cloudinary';
import {NextResponse, NextRequest} from 'next/server';
import {auth} from "@clerk/nextjs/server"
import { error } from 'console';


console.log("Cloud Name:", process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME)
console.log("API Key:", process.env.CLOUDINARY_API_KEY ? "✓ Set" : "✗ Missing")
console.log("API Secret:", process.env.CLOUDINARY_API_SECRET ? "✓ Set" : "✗ Missing")



cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
})

interface UploadImageResult {
    public_id: string;
    [key:string]: any;
}

export async function POST(request: NextRequest) {

    const {userId} = await auth();
    if (!userId) {
        return NextResponse.json({error: "Unauthorized"}, {status: 401});
    }
    try {
        const formData = await request.formData();
        const File = formData.get("file") as File || null;

        if (!File) {
            return NextResponse.json({error: "No image provided"}, {status: 400});
        }

        const bytes = await File.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const result =await new Promise<UploadImageResult>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                folder: "next-cloudinary-uploads"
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

        return NextResponse.json({imageUrl: result.secure_url, public_id: result.public_id}, {status: 200});
    } catch (error) {
        console.log("Failing In Uploading Image")
        return NextResponse.json({error: "Failed to upload image"}, {status: 500});
    }
}