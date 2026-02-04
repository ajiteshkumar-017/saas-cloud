"use client"

import React,{useEffect, useState, useCallback,} from 'react'
import VideoCard from "@/components/VideoCard"
import axios from 'axios'
import {Videos} from "@/types"

function Home() {

  const [videos, setVideos] = useState<Videos[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null >(null)


  const fetchVideos = useCallback(async () => {
    try {
        const response = await axios.get("/api/videos")
        if(Array.isArray(response.data)){
          setVideos(response.data)
        }else{
          throw new Error("Unexpected response Format")
        }

        
    } catch (error) {
      console.log(error)
      setError("failed to fetch Videos")
    }finally{
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {fetchVideos()}, [fetchVideos])

  const handleDownload = useCallback((url: string, title: string) => {
  const link = document.createElement("a")
  link.href = url
  link.setAttribute("download", `${title}.mp4`) 
  link.setAttribute("target", "_blank")
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}, [])

  if(isLoading){
    return <div>...Loading</div>
  }

  
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-500 to-gray-800">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {/* Header */}
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Videos</h1>
      <p className="text-gray-600">
        {videos.length === 0 
          ? 'No videos yet' 
          : `${videos.length} video${videos.length === 1 ? '' : 's'} available`
        }
      </p>
    </div>

    {/* Content */}
    {videos.length === 0 ? (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6">
          <svg 
            className="w-12 h-12 text-gray-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" 
            />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">No videos yet</h2>
        <p className="text-gray-500 text-center max-w-md mb-6">
          Upload your first video to get started and see it displayed here.
        </p>
        <button 
          onClick={() => window.location.href = '/video-upload'}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
        >
          Upload Video
        </button>
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            OnDownload={handleDownload}
          />
        ))}
      </div>
    )}
  </div>
</div>
  )
}

export default Home