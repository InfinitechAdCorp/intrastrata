"use client"

import type { ReactNode } from "react"
import { VideoBackground } from "@/components/video-background"

interface DisasterSectionWrapperProps {
  videoUrl?: string
  imageUrl?: string
  animationComponent?: any
  children: ReactNode
  darkOverlay?: boolean
}

export default function DisasterSectionWrapper({
  videoUrl,
  imageUrl,
  animationComponent: AnimationComponent,
  children,
  darkOverlay = true,
}: DisasterSectionWrapperProps) {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute inset-0 h-full">
        {imageUrl ? (
          <VideoBackground imageUrl={imageUrl} />
        ) : videoUrl ? (
          <VideoBackground videoUrl={videoUrl} />
        ) : (
          AnimationComponent && <AnimationComponent />
        )}
      </div>

      {darkOverlay && <div className="absolute inset-0 bg-black/40" />}

      <div className="relative z-10">{children}</div>
    </div>
  )
}
