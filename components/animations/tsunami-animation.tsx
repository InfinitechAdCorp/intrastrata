"use client"

import { useEffect, useRef } from "react"

export default function TsunamiAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    let animationId: number

    const animate = () => {
      timeRef.current += 0.012

      // Sky
      const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.3)
      skyGradient.addColorStop(0, "#4a90e2")
      skyGradient.addColorStop(1, "#87CEEB")
      ctx.fillStyle = skyGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height * 0.3)

      // Ocean
      ctx.fillStyle = "#0047AB"
      ctx.fillRect(0, canvas.height * 0.3, canvas.width, canvas.height * 0.7)

      // Massive wave
      const waveHeight = 80
      const waveX = (timeRef.current * 60) % (canvas.width + 100)

      ctx.fillStyle = "#1E90FF"
      ctx.beginPath()
      ctx.moveTo(waveX - 100, canvas.height * 0.3)

      // Draw wave curve
      for (let x = waveX - 100; x < waveX + 200; x += 5) {
        const distFromPeak = Math.abs(x - waveX)
        const y = canvas.height * 0.3 - Math.max(0, Math.cos(distFromPeak / 100) * waveHeight)
        ctx.lineTo(x, y)
      }

      ctx.lineTo(waveX + 200, canvas.height)
      ctx.lineTo(waveX - 100, canvas.height)
      ctx.closePath()
      ctx.fill()

      // Wave crest foam
      ctx.fillStyle = "rgba(255, 255, 255, 0.7)"
      ctx.beginPath()
      ctx.arc(waveX, canvas.height * 0.3 - waveHeight, 15, 0, Math.PI * 2)
      ctx.fill()

      // Turbulent water
      ctx.strokeStyle = "rgba(100, 150, 255, 0.5)"
      ctx.lineWidth = 1
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        for (let x = 0; x < canvas.width; x += 30) {
          const y = canvas.height * 0.4 + i * 15 + Math.sin(x * 0.02 + timeRef.current * 2) * 5
          ctx.lineTo(x, y)
        }
        ctx.stroke()
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationId)
  }, [])

  return <canvas ref={canvasRef} className="w-full h-full" />
}
