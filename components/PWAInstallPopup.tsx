"use client"

import { useState, useEffect } from "react"
import { X, Download, Smartphone } from "lucide-react"

const PWAInstallPopup = () => {
  const [showPopup, setShowPopup] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      // Show popup every time page loads
      setShowPopup(true)
    }

    const handleAppInstalled = () => {
      setShowPopup(false)
      setDeferredPrompt(null)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    window.addEventListener("appinstalled", handleAppInstalled)

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
      window.removeEventListener("appinstalled", handleAppInstalled)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      setShowPopup(false)
    }

    setDeferredPrompt(null)
  }

  const handleClose = () => {
    setShowPopup(false)
  }

  if (!showPopup) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] animate-in fade-in duration-300"
        onClick={handleClose}
      />
      
      {/* Popup Modal */}
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-[90%] max-w-md animate-in zoom-in-95 duration-300">
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl shadow-2xl border-2 border-yellow-600 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600 px-6 py-4 relative">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-black hover:bg-black/20 rounded-full p-1 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-white p-3 rounded-full shadow-lg border-2 border-yellow-700">
                <div className="relative w-10 h-10">
                  <img
                    src="/logo.png"
                    alt="Intrastrata Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black">Install Our App</h3>
                <p className="text-yellow-900 text-sm">Get quick access anytime</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <p className="text-gray-300 leading-relaxed">
              Install <span className="font-semibold text-yellow-500">Intrastrata Assurance</span> app 
              for faster access to our insurance services, quotes, and support.
            </p>

            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="bg-yellow-600 rounded-full p-1 mt-0.5">
                  <div className="w-2 h-2 bg-black rounded-full" />
                </div>
                <p className="text-sm text-gray-400">Works offline</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-yellow-600 rounded-full p-1 mt-0.5">
                  <div className="w-2 h-2 bg-black rounded-full" />
                </div>
                <p className="text-sm text-gray-400">Instant notifications</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-yellow-600 rounded-full p-1 mt-0.5">
                  <div className="w-2 h-2 bg-black rounded-full" />
                </div>
                <p className="text-sm text-gray-400">No app store needed</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 pt-4">
              <button
                onClick={handleInstallClick}
                className="w-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600 text-black py-3 px-6 rounded-lg font-semibold hover:from-yellow-500 hover:to-yellow-500 transition-all shadow-md hover:shadow-lg hover:shadow-yellow-500/50 flex items-center justify-center gap-2"
              >
                <Download className="h-5 w-5" />
                Install Now
              </button>
              <button
                onClick={handleClose}
                className="w-full bg-zinc-800 text-gray-300 py-3 px-6 rounded-lg font-medium hover:bg-zinc-700 transition-colors border border-yellow-600/30"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default PWAInstallPopup