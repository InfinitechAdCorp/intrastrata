"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown, ChevronRight, Download, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import clsx from "clsx"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstallButton, setShowInstallButton] = useState(false)
  const [isTranslateLoaded, setIsTranslateLoaded] = useState(false)
  const pathname = usePathname()

  // Handle PWA install prompt
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowInstallButton(true)
    }

    const handleAppInstalled = () => {
      setShowInstallButton(false)
      setDeferredPrompt(null)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    window.addEventListener("appinstalled", handleAppInstalled)

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
      window.removeEventListener("appinstalled", handleAppInstalled)
    }
  }, [])

  // Initialize Google Translate
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    script.async = true
    document.head.appendChild(script)

    ;(window as any).googleTranslateElementInit = () => {
      ;new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "af,sq,am,ar,hy,az,eu,be,bn,bs,bg,ca,ceb,ny,zh-CN,zh-TW,co,hr,cs,da,nl,en,eo,et,tl,fi,fr,fy,gl,ka,de,el,gu,ht,ha,haw,iw,hi,hmn,hu,is,ig,id,ga,it,ja,jw,kn,kk,km,ko,ku,ky,lo,la,lv,lt,lb,mk,mg,ms,ml,mt,mi,mr,mn,my,ne,no,ps,fa,pl,pt,pa,ro,ru,sm,gd,sr,st,sn,sd,si,sk,sl,so,es,su,sw,sv,tg,ta,te,th,tr,uk,ur,uz,vi,cy,xh,yi,yo,zu",
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
          multilanguagePage: true,
        },
        "google_translate_element",
      )
      
      setTimeout(() => {
        setIsTranslateLoaded(true)
      }, 500)
    }

    return () => {
      const existingScript = document.querySelector('script[src*="translate.google.com"]')
      if (existingScript) {
        document.head.removeChild(existingScript)
      }
    }
  }, [])

  const handleInstallApp = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      setShowInstallButton(false)
    }

    setDeferredPrompt(null)
  }

  const handleTranslateClick = () => {
    if (!isTranslateLoaded) return;
    
    const selectors = [
      '.goog-te-gadget-simple .goog-te-menu-value',
      '.goog-te-gadget-simple',
      '#google_translate_element .goog-te-gadget-simple',
      '#google_translate_element .goog-te-menu-value'
    ];
    
    for (const selector of selectors) {
      const element = document.querySelector(selector) as HTMLElement;
      if (element) {
        element.click();
        break;
      }
    }
  };

  const aboutDropdown = [
    { title: "Company Profile", href: "/about/company-profile" },
    { title: "Branches and Agencies", href: "/about/branches" },
    { title: "Partners and Accreditations", href: "/about/partners" },
    { title: "Company Files", href: "/about/company-files" },
  ]

  const productDropdown = [
    { title: "Motorcar", href: "/products/motorcar" },
    { title: "Fire", href: "/products/fire" },
    { title: "Marine Lines", href: "/products/marine" },
    { title: "Engineering Lines", href: "/products/engineering" },
    { title: "Casualty Lines", href: "/products/casualty" },
    { title: "Bonds", href: "/products/bonds" },
  ]

  const claimsDropdown = [
    { title: "Claims Requirement", href: "/claims/requirements" },
    { title: "Claims Paid", href: "/claims/paid" },
    { title: "Claims Notification", href: "/claims/notification" },
  ]

  const inquiriesDropdown = [
    { title: "Product Inquiry", href: "/inquiries/product" },
    { title: "Disaster Preparedness Plan", href: "/inquiries/disaster-preparedness" },
  ]

  const isActive = (href: string) => pathname === href
  const isDropdownActive = (items: { href: string }[]) =>
    items.some((item) => pathname.startsWith(item.href))

  const toggleDropdown = (title: string) => {
    setOpenDropdown(openDropdown === title ? null : title)
  }

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="relative w-14 h-14 md:w-14 md:h-14 sm:w-14 sm:h-14">
                <Image
                  src="/logo.png"
                  alt="Intrastrata Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-sm font-bold text-primary">
                Intrastrata Assurance Corporation
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <Link href="/">
                <Button
                  variant="ghost"
                  className={clsx(
                    "text-primary hover:bg-accent/10",
                    isActive("/") && "bg-accent/20 font-semibold"
                  )}
                >
                  Home
                </Button>
              </Link>

              {/* About Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className={clsx(
                      "text-primary hover:bg-accent/10",
                      isDropdownActive(aboutDropdown) && "bg-accent/20 font-semibold"
                    )}
                  >
                    About Us <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {aboutDropdown.map((item) => (
                    <DropdownMenuItem key={item.href}>
                      <Link
                        href={item.href}
                        className={clsx(
                          "w-full",
                          isActive(item.href) && "text-primary font-medium"
                        )}
                      >
                        {item.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Products Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className={clsx(
                      "text-primary hover:bg-accent/10",
                      isDropdownActive(productDropdown) && "bg-accent/20 font-semibold"
                    )}
                  >
                    Products <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {productDropdown.map((item) => (
                    <DropdownMenuItem key={item.href}>
                      <Link
                        href={item.href}
                        className={clsx(
                          "w-full",
                          isActive(item.href) && "text-primary font-medium"
                        )}
                      >
                        {item.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Claims */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className={clsx(
                      "text-primary hover:bg-accent/10",
                      isDropdownActive(claimsDropdown) && "bg-accent/20 font-semibold"
                    )}
                  >
                    Claims <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {claimsDropdown.map((item) => (
                    <DropdownMenuItem key={item.href}>
                      <Link
                        href={item.href}
                        className={clsx(
                          "w-full",
                          isActive(item.href) && "text-primary font-medium"
                        )}
                      >
                        {item.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Inquiries */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className={clsx(
                      "text-primary hover:bg-accent/10",
                      isDropdownActive(inquiriesDropdown) && "bg-accent/20 font-semibold"
                    )}
                  >
                    Inquiries <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {inquiriesDropdown.map((item) => (
                    <DropdownMenuItem key={item.href}>
                      <Link
                        href={item.href}
                        className={clsx(
                          "w-full",
                          isActive(item.href) && "text-primary font-medium"
                        )}
                      >
                        {item.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Google Translate Button - Desktop */}
              <button 
                className="flex items-center space-x-1.5 px-3 py-1.5 h-9 rounded-lg cursor-pointer border border-amber-600/30 text-gray-900 text-sm font-medium shadow-sm transition-all duration-300 hover:bg-gradient-to-r hover:from-amber-50 hover:to-yellow-50 hover:border-amber-600/50 hover:shadow-md bg-gradient-to-r from-amber-50/50 to-yellow-50/50 ml-2"
                onClick={handleTranslateClick}
                disabled={!isTranslateLoaded}
              >
                <Globe className="w-4 h-4 text-amber-600" />
                <span className="bg-gradient-to-r from-gray-900 to-amber-900 bg-clip-text text-transparent font-semibold">Translate</span>
              </button>

              {/* PWA Install Button - Desktop */}
              {showInstallButton && (
                <Button
                  onClick={handleInstallApp}
                  variant="outline"
                  size="sm"
                  className="ml-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Install App
                </Button>
              )}

              <Button
                asChild
                className="ml-4 bg-primary text-primary-foreground hover:bg-primary/90 relative z-[60]"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-primary hover:bg-accent/10"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-background border-b border-border animate-in slide-in-from-top duration-200">
            <div className="px-4 pt-4 pb-6 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
              <Link 
                href="/" 
                onClick={() => setIsOpen(false)}
                className={clsx(
                  "block px-4 py-3 rounded-lg text-base font-medium transition-colors",
                  isActive("/") 
                    ? "bg-primary text-primary-foreground" 
                    : "text-primary hover:bg-accent/10 active:bg-accent/20"
                )}
              >
                Home
              </Link>

              {/* Mobile Dropdown Groups */}
              {[{
                title: "About Us",
                items: aboutDropdown
              }, {
                title: "Products",
                items: productDropdown
              }, {
                title: "Claims",
                items: claimsDropdown
              }, {
                title: "Inquiries",
                items: inquiriesDropdown
              }].map((group) => (
                <div key={group.title} className="space-y-1">
                  <button
                    onClick={() => toggleDropdown(group.title)}
                    className={clsx(
                      "w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-colors",
                      isDropdownActive(group.items)
                        ? "bg-accent/20 text-primary"
                        : "text-primary hover:bg-accent/10 active:bg-accent/20"
                    )}
                  >
                    {group.title}
                    {openDropdown === group.title ? (
                      <ChevronDown className="h-5 w-5" />
                    ) : (
                      <ChevronRight className="h-5 w-5" />
                    )}
                  </button>
                  
                  {openDropdown === group.title && (
                    <div className="space-y-1 pl-4 animate-in slide-in-from-top duration-200">
                      {group.items.map((item) => (
                        <Link 
                          key={item.href} 
                          href={item.href} 
                          onClick={() => setIsOpen(false)}
                          className={clsx(
                            "block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                            isActive(item.href)
                              ? "bg-accent/20 text-primary font-semibold"
                              : "text-muted-foreground hover:bg-accent/10 hover:text-primary active:bg-accent/20"
                          )}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Google Translate Button - Mobile */}
              <button
                onClick={() => {
                  handleTranslateClick()
                }}
                disabled={!isTranslateLoaded}
                className="w-full mt-2 px-4 py-3 rounded-lg text-center text-base font-semibold border-2 border-amber-600/40 bg-gradient-to-r from-amber-50 to-yellow-50 text-gray-900 hover:from-amber-100 hover:to-yellow-100 hover:border-amber-600/60 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Globe className="h-5 w-5 text-amber-600" />
                <span className="bg-gradient-to-r from-gray-900 to-amber-900 bg-clip-text text-transparent">Translate Page</span>
              </button>

              {/* PWA Install Button - Mobile */}
              {showInstallButton && (
                <button
                  onClick={() => {
                    handleInstallApp()
                    setIsOpen(false)
                  }}
                  className="w-full mt-2 px-4 py-3 rounded-lg text-center text-base font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="h-5 w-5" />
                  Install App
                </button>
              )}

              <Link 
                href="/contact" 
                onClick={() => setIsOpen(false)}
                className="block mt-4 px-4 py-3 rounded-lg text-center text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hidden Google Translate Element */}
      <div id="google_translate_element" className="absolute top-0 left-0 opacity-0 pointer-events-none w-0 h-0 -z-10"></div>
      
      {/* Global styles for Google Translate */}
      <style jsx global>{`
        .goog-te-gadget {
          font-family: inherit !important;
          font-size: 0 !important;
          width: 0 !important;
          height: 0 !important;
          overflow: hidden !important;
          position: absolute !important;
          z-index: -1 !important;
        }
        .goog-te-gadget-simple {
          background: transparent !important;
          border: none !important;
          border-radius: 8px !important;
          padding: 0 !important;
          font-size: 0 !important;
          color: transparent !important;
          width: 0 !important;
          height: 0 !important;
          min-height: 0 !important;
          display: none !important;
        }
        .goog-te-gadget-simple .goog-te-menu-value {
          display: none !important;
        }
        .goog-te-gadget-icon {
          display: none !important;
        }
        .goog-te-banner-frame {
          display: none !important;
        }
        body {
          top: 0 !important;
        }
        .goog-te-menu-frame {
          max-height: 400px !important;
          overflow-y: auto !important;
          border-radius: 12px !important;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
          border: 1px solid rgba(217, 119, 6, 0.3) !important;
        }
        .goog-te-menu2 {
          border-radius: 12px !important;
          overflow: hidden !important;
          background: white !important;
        }
        .goog-te-menu2-item {
          padding: 12px 20px !important;
          font-size: 14px !important;
          transition: background-color 0.2s ease !important;
        }
        .goog-te-menu2-item:hover {
          background-color: #fef3c7 !important;
        }
        .goog-te-menu2-item-selected {
          background: linear-gradient(to right, #fef3c7, #fef9e7) !important;
        }
      `}</style>
    </>
  )
}

export default Navbar