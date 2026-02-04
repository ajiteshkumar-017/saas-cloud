"use client"
import React, { useState } from 'react'
import axios from "axios"
import { useRouter } from 'next/navigation'

// impoet {useRouter}

function Videos() {

  const [file,setfile] = useState< File | null>(null)
  const [title, setTitle]= useState("")
  const [description, setDescription] = useState("")
  const [isuploading, setIsUploading] = useState(false)

  const router = useRouter()
  const MAX_FILE_SIZE = 70 * 1024 *1024;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if(!file){
      return 
    }

    if(file.size > MAX_FILE_SIZE){
      alert("File size is too large")
      return;
    }
    setIsUploading(true)
    const formData =  new FormData()
    formData.append("file", file)
    formData.append("title", title)
    formData.append("description", description)
    formData.append("originalSize", file.size.toString())

    try {
      const res = await axios.post("/api/video-upload", formData)
      if(!res){
        console.log("Failing in uploading videos")
        throw new Error("Failing in uploading videos")
      }
    } catch (error) {
      console.log("Error in Uploading Videos to Cloudinary")

      
    }finally{
      setIsUploading(false)
    }


  }

  return (
    <div className="container mx-auto p-6 max-w-2xl">
  <h1 className="text-3xl font-bold mb-8 text-gray-800">Upload Video</h1>
  
  <form onSubmit={handleFormSubmit} className="bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
    <div>
      <label className="block mb-2">
        <span className="text-sm font-medium text-gray-700">Title</span>
      </label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
        placeholder="Enter video title"
        required
      />
    </div>

    <div>
      <label className="block mb-2">
        <span className="text-sm font-medium text-gray-700">Description</span>
      </label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all min-h-30 resize-y"
        placeholder="Enter video description (optional)"
      />
    </div>

    <div>
      <label className="block mb-2">
        <span className="text-sm font-medium text-gray-700">Video File</span>
      </label>
      <input
        type="file"
        accept="video/*"
        onChange={(e) => setfile(e.target.files?.[0] || null)}
        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-500 file:text-white file:font-semibold file:cursor-pointer hover:file:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
        required
      />
    </div>

    <button
      type="submit"
      className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400"
      disabled={isuploading}
    >
      {isuploading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Uploading...
        </span>
      ) : (
        "Upload Video"
      )}
    </button>
  </form>
</div>
  )
}

export default Videos