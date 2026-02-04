"use client"
import React,{useState, useEffect, useRef} from 'react'
import { CldImage } from 'next-cloudinary';
import { request } from 'http';

const socialFormat = {
  "Instagram Square (1:1)":{width:1080, height:1080, aspectRatio:"1:1"},
  "Instagram Portrait (4:5)":{width:1080, height:1350, aspectRatio:"4:5"},
  "Twitter Post (16:9)":{width:1024, height:512, aspectRatio:"16:9"},
  "Twitter Header (3:1)":{width:1500, height:500, aspectRatio:"3:1"},
  "Facebook Post (1.91:1)":{width:1200, height:628, aspectRatio:"1.91:1"},
  "Facebook Cover (16:9)":{width:820, height:312, aspectRatio:"16:9"},
  "LinkedIn Post (1.91:1)":{width:1200, height:628, aspectRatio:"1.91:1"},
  "LinkedIn Banner (4:1)":{width:1584, height:396, aspectRatio:"4:1"},
  }

  type SocialFormatKey = keyof typeof socialFormat;

export default function SocialShare() {
  const [selectedFormat, setSelectedFormat] = useState<SocialFormatKey>("Instagram Square (1:1)");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);


  useEffect(() => {
    if (uploadedImage) {
        setIsTransforming(true);
    }
  }, [uploadedImage,selectedFormat]);

    const handleFileUpload = async(event : React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];

      if(!file) return 

      console.log("File selected:", file.name, file.type, file.size)
      
      setIsUploading(true)
      
      const formData = new FormData()
      formData.append("file", file)

      try {
        const res = await fetch('/api/image-upload', {
          method : "POST",
          body : formData
        })
        if(!res.ok){
          console.log("Failed to Upload Image") 
        }

        console.log(res)

        const data = await res.json()
        console.log("API Response:", data)

        setUploadedImage(data.public_id)
      } catch (error) {
        console.log("Failed to Upload Image")
        alert("Failed to Upload Image")
      }finally{
        setIsUploading(false)
      }
      
    }

    const handleDownload = async () => {
      if(!imageRef.current) return;

      fetch(imageRef.current.src)
        .then((response) => response.blob())
        .then((blob) => {
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a")
          link.href = url;
          link.download = "image.png"
          document.body.appendChild(link)
          link.click();
          document.body.removeChild(link)
          window.URL.revokeObjectURL(url)
          document.body.removeChild(link);

        })
    }



  return (
    <div className="container mx-auto p-4 max-w-4xl">
  <h1 className="text-3xl font-bold mb-6 text-center text-white">
    Social Media Image Creator
  </h1>

  <div className="bg-white rounded-lg shadow-lg p-6">
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Upload an Image</h2>
      
      <div className="space-y-2">
        <label className="block">
          <span className="text-sm text-gray-600 font-medium">Choose an image file</span>
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="w-full px-4 py-3 rounded-lg border-2 border-blue-500 bg-white text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-500 file:text-white file:font-semibold file:cursor-pointer hover:file:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all cursor-pointer"
        />
      </div>

      {isUploading && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full animate-pulse w-full"></div>
          </div>
          <p className="text-sm text-gray-600 mt-2 text-center">Uploading...</p>
        </div>
      )}

      {uploadedImage && (
        <div className="mt-6 space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">Select Social Media Format</h2>
          
          <div>
            <select
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700 font-medium cursor-pointer"
              value={selectedFormat}
              onChange={(e) =>
                setSelectedFormat(e.target.value as SocialFormatKey)
              }
            >
              {Object.keys(socialFormat).map((format) => (
                <option key={format} value={format}>
                  {format}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Preview:</h3>
            <div className="relative bg-gray-100 rounded-lg p-6 flex justify-center items-center min-h-100">
              {isTransforming && (
                <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-90 rounded-lg z-10">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-gray-600 font-medium">Transforming image...</p>
                  </div>
                </div>
              )}

              <CldImage
                width={socialFormat[selectedFormat].width}
                height={socialFormat[selectedFormat].height}
                src={uploadedImage}
                sizes="100vw"
                alt="Transformed Image"
                crop="fill"
                aspectRatio={socialFormat[selectedFormat].aspectRatio}
                gravity="auto"
                ref={imageRef}
                onLoad={() => setIsTransforming(false)}
                className="max-w-full h-auto rounded-lg shadow-md"
              />
            </div>
          </div>

          <div className="flex justify-end mt-6">
            <button 
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleDownload}
            >
              Download for {selectedFormat}
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
</div>
  )
}

 