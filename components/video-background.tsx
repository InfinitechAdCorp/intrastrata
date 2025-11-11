"use client"

import { useEffect, useRef } from "react"

interface VideoBackgroundProps {
  videoUrl?: string
  imageUrl?: string
  fallbackColor?: string
}

export function VideoBackground({ videoUrl, imageUrl, fallbackColor = "bg-slate-900" }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current && videoUrl) {
      videoRef.current.play().catch((error) => {
        console.log("[v0] Video autoplay failed:", error)
      })
    }
  }, [videoUrl])

  if (imageUrl) {
    return (
      <div
        className={`absolute inset-0 w-full h-full overflow-hidden ${fallbackColor}`}
        style={{
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
    )
  }

  return (
    <div className={`absolute inset-0 w-full h-full overflow-hidden ${fallbackColor}`}>
      {videoUrl && (
        <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
    </div>
  )
}
