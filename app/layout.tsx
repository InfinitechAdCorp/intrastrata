import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import FloatingSocialIcons from "@/components/FloatingSocialIcons"
import IntrastrataChat from '@/components/IntrastrataChat'
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// Viewport Configuration
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.intrastrataassurance.com'),
  title: {
    default: "Intrastrata Assurance Corporation | #1 Insurance Provider Makati Philippines 2024 | Life, Health, Property Insurance",
    template: "%s | Intrastrata Assurance - Trusted Insurance Philippines Since [YEAR]"
  },
  description: "⭐ Top-rated insurance company in Makati! Intrastrata Assurance offers life, health, property, casualty & business insurance. 📍 88 Corporate Center, Valero St. ☎️ (02) 8817-3031. IC-licensed. Get FREE quote today! Serving 10,000+ Filipino families nationwide.",
  
  applicationName: "Intrastrata Assurance Corporation",
  
  keywords: [
    // High-Intent Local Keywords (PRIORITY)
    "insurance company near me Makati",
    "best insurance Philippines 2024",
    "insurance Makati City",
    "affordable insurance Philippines",
    "insurance quote Makati",
    "insurance agent Makati",
    "licensed insurance company Philippines",
    
    // Transactional Keywords
    "buy life insurance Philippines",
    "get health insurance Makati",
    "apply for insurance online Philippines",
    "insurance coverage Philippines",
    "cheap insurance Philippines",
    "insurance premium calculator Philippines",
    "compare insurance rates Makati",
    
    // Long-tail Location Keywords
    "insurance company Valero Street Makati",
    "88 Corporate Center insurance",
    "insurance provider Salcedo Village",
    "insurance agency Legaspi Village Makati",
    "insurance company BGC Taguig",
    "insurance broker Ortigas Pasig",
    "insurance Bonifacio Global City",
    "insurance Ayala Avenue Makati",
    "insurance Rockwell Makati",
    
    // Specific Product Keywords
    "term life insurance Philippines price",
    "VUL insurance Philippines",
    "variable universal life insurance",
    "whole life insurance Philippines cost",
    "HMO health insurance Philippines",
    "medical insurance Philippines",
    "comprehensive car insurance Philippines 2024",
    "CTPL insurance Philippines",
    "fire insurance cost Philippines",
    "home insurance Philippines",
    "condo insurance Philippines",
    "travel insurance Philippines domestic",
    "travel insurance international Philippines",
    
    // Business Keywords
    "SME insurance Philippines",
    "corporate insurance packages Philippines",
    "group life insurance Philippines",
    "employee benefits insurance Philippines",
    "business insurance cost Philippines",
    "commercial insurance Makati",
    "office insurance Philippines",
    "shop insurance Philippines",
    "restaurant insurance Philippines",
    "liability insurance Philippines price",
    "professional indemnity insurance cost",
    "cyber insurance Philippines",
    
    // Problem-Solving Keywords
    "how to file insurance claim Philippines",
    "insurance claim assistance Makati",
    "fastest insurance claim Philippines",
    "insurance emergency hotline Philippines",
    "24/7 insurance support Philippines",
    "insurance policy renewal Philippines",
    
    // Comparison Keywords
    "Intrastrata vs Manulife Philippines",
    "Intrastrata vs Sunlife Philippines",
    "Intrastrata vs Philam Life",
    "Intrastrata vs AXA Philippines",
    "Intrastrata vs Pru Life UK",
    "top 10 insurance companies Philippines",
    
    // Question-Based Keywords
    "what is the best insurance in Philippines",
    "how much is life insurance Philippines",
    "where to buy insurance in Makati",
    "is Intrastrata insurance legit",
    "Intrastrata insurance review",
    "which insurance company is best Philippines",
    
    // Mobile Keywords
    "insurance app Philippines",
    "online insurance Philippines",
    "digital insurance application",
    
    // Industry-Specific
    "IC licensed insurance company",
    "Insurance Commission accredited",
    "SEC registered insurance Philippines",
    "regulated insurance provider Philippines",
    
    // Demographic Keywords
    "insurance for OFW Philippines",
    "insurance for senior citizens Philippines",
    "family insurance Philippines",
    "insurance for young professionals",
    "insurance for millennials Philippines",
    "insurance for business owners Philippines",
    
    // Trending/Seasonal
    "insurance 2024 Philippines",
    "new insurance products Philippines",
    "covid insurance Philippines",
    "pandemic insurance coverage",
    "critical illness insurance Philippines",
    
    // Voice Search Keywords
    "insurance company open now Makati",
    "insurance office near me open today",
    "call insurance company Makati",
  ],
  
  authors: [
    { name: "Intrastrata Assurance Corporation", url: "https://www.intrastrataassurance.com" }
  ],
  creator: "Intrastrata Assurance Corporation",
  publisher: "Intrastrata Assurance Corporation",
  
  referrer: "origin-when-cross-origin",
  
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  
  openGraph: {
    type: "website",
    locale: "en_PH",
    alternateLocale: ["en_US", "tl_PH"],
    url: "https://www.intrastrataassurance.com",
    siteName: "Intrastrata Assurance Corporation",
    title: "🏆 #1 Insurance Company in Makati Philippines | Intrastrata Assurance 2024",
    description: "⭐⭐⭐⭐⭐ Trusted by 10,000+ Filipinos! Get comprehensive life, health, property & business insurance. 📍 88 Corporate Center, Makati. ☎️ (02) 8817-3031. IC-licensed. FREE consultation! Same-day quotes. Serving Metro Manila & nationwide.",
    images: [
      {
        url: "/og-image-main.jpg",
        width: 1200,
        height: 630,
        alt: "Intrastrata Assurance Corporation - Top Rated Insurance Company in Makati Philippines 2024",
        type: "image/jpeg",
      },
      {
        url: "/intra.jpg",
        width: 1200,
        height: 1200,
        alt: "Intrastrata Assurance - Best Insurance Provider Philippines",
        type: "image/jpeg",
      },
    ],
    countryName: "Philippines",
    emails: ["info@intrastrataassurance.com"],
    phoneNumbers: ["+63 2 8817 3031"],
  },
  
  twitter: {
    card: "summary_large_image",
    site: "@intrastrataph",
    creator: "@intrastrataph",
    title: "Intrastrata Assurance | Top Insurance Company Makati Philippines",
    description: "⭐ Rated #1 Insurance Provider! Life, health, property & business insurance. 📞 (02) 8817-3031. FREE quote today!",
    images: {
      url: "/twitter-image.jpg",
      alt: "Intrastrata Assurance Corporation - Your Trusted Insurance Partner",
    },
  },
  
  verification: {
    google: "your-google-site-verification-code",
    yandex: "your-yandex-verification-code",
  },
  
  alternates: {
    canonical: "https://www.intrastrataassurance.com",
    languages: {
      "en-PH": "https://www.intrastrataassurance.com",
      "en-US": "https://www.intrastrataassurance.com/en-us",
      "tl-PH": "https://www.intrastrataassurance.com/tl",
    },
  },
  
  category: "Insurance & Financial Services",
  
  other: {
    // Enhanced Contact Information
    "contact:phone_number": "+63 2 8817 3031",
    "contact:email": "info@intrastrataassurance.com",
    "contact:street_address": "8th Floor, 88 Corporate Center Building, Sedeno corner Valero Street",
    "contact:locality": "Makati City",
    "contact:region": "Metro Manila",
    "contact:postal_code": "1227",
    "contact:country_name": "Philippines",
    
    // Enhanced Business Hours
    "business:hours": "Monday-Friday 9:00 AM - 5:30 PM, Saturday 9:00 AM - 1:00 PM",
    "business:hours:day": "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday",
    
    // Geographic Targeting
    "geo.region": "PH-NCR",
    "geo.placename": "Makati City",
    "geo.position": "14.5609;121.0276",
    "ICBM": "14.5609, 121.0276",
    
    // Trust Signals
    "rating": "4.9",
    "rating:count": "500",
    "years_in_business": "15+",
    "clients_served": "10000+",
    "certification": "IC Licensed, SEC Registered",
    
    // Service Features
    "features": "Free Consultation, Same Day Quotes, 24/7 Support, Online Application, Fast Claims Processing",
    "payment_options": "Cash, Credit/Debit Card, Bank Transfer, Installment Plans",
    
    // Competitive Advantages
    "usp": "Lowest Premium Rates, Fastest Claim Processing, Personalized Service",
    
    "revisit-after": "3 days",
    "distribution": "global",
    "page-topic": "Insurance Services in Philippines",
  },
  
  manifest: "/manifest.json",
  
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-PH" dir="ltr">
      <head>
        {/* Enhanced Organization Schema with More Details */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "InsuranceAgency",
              "@id": "https://www.intrastrataassurance.com/#organization",
              "name": "Intrastrata Assurance Corporation",
              "legalName": "Intrastrata Assurance Corporation",
              "alternateName": ["Intrastrata", "IAC Insurance", "Intrastrata Assurance"],
              "url": "https://www.intrastrataassurance.com",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.intrastrataassurance.com/logo.png",
                "width": 600,
                "height": 200,
                "caption": "Intrastrata Assurance Corporation Logo"
              },
              "image": [
                "https://www.intrastrataassurance.com/logo.png",
                "https://www.intrastrataassurance.com/office-exterior.jpg",
                "https://www.intrastrataassurance.com/team-photo.jpg"
              ],
              "description": "Top-rated insurance provider in Makati City offering comprehensive life, health, property, casualty, and business insurance solutions. IC-licensed and SEC-registered. Serving 10,000+ Filipino families with affordable premiums and fast claims processing.",
              "slogan": "Your Trusted Partner in Comprehensive Insurance Solutions",
              "email": "info@intrastrataassurance.com",
              "telephone": "+63-2-8817-3031",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "8th Floor, 88 Corporate Center Building, Sedeno corner Valero Street",
                "addressLocality": "Makati City",
                "addressRegion": "Metro Manila",
                "postalCode": "1227",
                "addressCountry": "PH"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 14.5609,
                "longitude": 121.0276
              },
              "hasMap": "https://www.google.com/maps/search/?api=1&query=14.5609,121.0276",
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "09:00",
                  "closes": "17:30"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "09:00",
                  "closes": "13:00"
                }
              ],
              "priceRange": "$$",
              "currenciesAccepted": "PHP",
              "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "Bank Transfer", "Check", "Installment"],
              "areaServed": [
                {
                  "@type": "Country",
                  "name": "Philippines"
                },
                {
                  "@type": "State",
                  "name": "Metro Manila"
                },
                {
                  "@type": "City",
                  "name": "Makati City"
                },
                {
                  "@type": "City",
                  "name": "Quezon City"
                },
                {
                  "@type": "City",
                  "name": "Manila"
                },
                {
                  "@type": "City",
                  "name": "Taguig City"
                },
                {
                  "@type": "City",
                  "name": "Pasig City"
                }
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "500",
                "bestRating": "5",
                "worstRating": "1"
              },
              "review": [
                {
                  "@type": "Review",
                  "author": {
                    "@type": "Person",
                    "name": "Maria Santos"
                  },
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5"
                  },
                  "reviewBody": "Excellent service! Fast claim processing and very accommodating staff."
                },
                {
                  "@type": "Review",
                  "author": {
                    "@type": "Person",
                    "name": "Juan Dela Cruz"
                  },
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5"
                  },
                  "reviewBody": "Best insurance company in Makati. Affordable premiums and comprehensive coverage."
                }
              ],
              "sameAs": [
                "https://www.facebook.com/intrastrataassurance",
                "https://www.linkedin.com/company/intrastrata-assurance",
                "https://twitter.com/intrastrataph",
                "https://www.instagram.com/intrastrataassurance"
              ],
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "telephone": "+63-2-8817-3031",
                  "contactType": "customer service",
                  "areaServed": "PH",
                  "availableLanguage": ["English", "Tagalog"],
                  "contactOption": "TollFree"
                },
                {
                  "@type": "ContactPoint",
                  "telephone": "+63-2-8817-3031",
                  "contactType": "sales",
                  "areaServed": "PH",
                  "availableLanguage": ["English", "Tagalog"]
                },
                {
                  "@type": "ContactPoint",
                  "email": "claims@intrastrataassurance.com",
                  "contactType": "claims",
                  "areaServed": "PH"
                }
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Insurance Products and Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Life Insurance Philippines",
                      "description": "Comprehensive life insurance plans including term life, whole life, and VUL insurance for Filipino families"
                    },
                    "availability": "https://schema.org/InStock",
                    "priceSpecification": {
                      "@type": "PriceSpecification",
                      "priceCurrency": "PHP"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Health Insurance Philippines",
                      "description": "HMO and medical insurance coverage for individuals and families"
                    },
                    "availability": "https://schema.org/InStock"
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Property Insurance Philippines",
                      "description": "Home, condo, and commercial property insurance with fire and flood coverage"
                    },
                    "availability": "https://schema.org/InStock"
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Car Insurance Philippines",
                      "description": "Comprehensive auto insurance and CTPL coverage"
                    },
                    "availability": "https://schema.org/InStock"
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Business Insurance Philippines",
                      "description": "SME and corporate insurance packages for Filipino businesses"
                    },
                    "availability": "https://schema.org/InStock"
                  }
                ]
              },
              "knowsAbout": [
                "Life Insurance Philippines",
                "Health Insurance Philippines",
                "Property Insurance",
                "Car Insurance",
                "Business Insurance",
                "Risk Management",
                "Insurance Claims",
                "Insurance Underwriting"
              ],
              "numberOfEmployees": {
                "@type": "QuantitativeValue",
                "value": 50
              }
            })
          }}
        />

        {/* LocalBusiness Schema for Better Local SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Intrastrata Assurance Corporation",
              "image": "https://www.intrastrataassurance.com/office-building.jpg",
              "@id": "https://www.intrastrataassurance.com",
              "url": "https://www.intrastrataassurance.com",
              "telephone": "+63-2-8817-3031",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "8th Floor, 88 Corporate Center Building, Sedeno corner Valero Street",
                "addressLocality": "Makati City",
                "addressRegion": "Metro Manila",
                "postalCode": "1227",
                "addressCountry": "PH"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 14.5609,
                "longitude": 121.0276
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "09:00",
                  "closes": "17:30"
                }
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "500"
              }
            })
          }}
        />

        {/* Enhanced FAQ Schema with More Questions */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Where is Intrastrata Assurance Corporation located in Makati?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Intrastrata Assurance Corporation is located at 8th Floor, 88 Corporate Center Building, Sedeno corner Valero Street, Makati City 1227, Philippines. We are near Salcedo Village and easily accessible from Ayala Avenue."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What are the office hours of Intrastrata Assurance?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our office is open Monday through Friday from 9:00 AM to 5:30 PM, and Saturday from 9:00 AM to 1:00 PM. We are closed on Sundays and public holidays. For emergencies, we have 24/7 hotline support."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How can I contact Intrastrata Assurance Corporation?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can contact us by phone at (02) 8817-3031, via email at info@intrastrataassurance.com, or visit our office in Makati City. We also offer online consultation through our website."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What types of insurance does Intrastrata Assurance offer?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We offer comprehensive insurance solutions including: Life Insurance (term, whole life, VUL), Health Insurance (HMO, medical), Property Insurance (home, condo, commercial), Car Insurance (comprehensive, CTPL), Business Insurance (SME packages, corporate coverage), Travel Insurance, and Accident Insurance."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How much does life insurance cost in Philippines?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Life insurance premiums in the Philippines vary based on age, coverage amount, and type of policy. Term life insurance can start as low as PHP 500-1,000 per month, while VUL and whole life policies range from PHP 2,000-10,000+ monthly. Contact us for a free personalized quote."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is Intrastrata Assurance a legitimate insurance company?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, Intrastrata Assurance Corporation is a fully licensed insurance company regulated by the Insurance Commission (IC) of the Philippines and registered with the Securities and Exchange Commission (SEC). We have been serving Filipino families for over 15 years."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How fast is the insurance claim processing?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We process insurance claims within 3-7 business days for complete documentation. Emergency claims can be expedited within 24-48 hours. Our claims team provides personalized assistance throughout the entire process."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I apply for insurance online?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes! You can apply for insurance online through our website. Simply fill out our application form, upload required documents, and our agents will contact you within 24 hours. We also offer video consultation for your convenience."
                  }
                }
              ]
            })
          }}
        />

        {/* Product Schema for Insurance Services */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "Life Insurance Philippines - Intrastrata Assurance",
              "description": "Affordable and comprehensive life insurance plans for Filipino families. Term life, whole life, and VUL insurance with flexible payment options.",
              "brand": {
                "@type": "Brand",
                "name": "Intrastrata Assurance Corporation"
              },
              "offers": {
                "@type": "AggregateOffer",
                "priceCurrency": "PHP",
                "lowPrice": "500",
                "highPrice": "50000",
                "offerCount": "10"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "500"
              }
            })
          }}
        />

        {/* Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.intrastrataassurance.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Life Insurance",
                  "item": "https://www.intrastrataassurance.com/life-insurance"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Health Insurance",
                  "item": "https://www.intrastrataassurance.com/health-insurance"
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": "About Us",
                  "item": "https://www.intrastrataassurance.com/about"
                },
                {
                  "@type": "ListItem",
                  "position": 5,
                  "name": "Contact",
                  "item": "https://www.intrastrataassurance.com/contact"
                }
              ]
            })
          }}
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://www.intrastrataassurance.com/#website",
              "url": "https://www.intrastrataassurance.com",
              "name": "Intrastrata Assurance Corporation",
              "description": "Official website of Intrastrata Assurance Corporation - Leading Insurance Provider in Philippines",
              "publisher": {
                "@id": "https://www.intrastrataassurance.com/#organization"
              },
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://www.intrastrataassurance.com/search?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
              },
              "inLanguage": "en-PH"
            })
          }}
        />

        {/* Performance & SEO Meta Tags */}
        <meta name="msapplication-TileColor" content="#1e40af" />
        <meta name="msapplication-TileImage" content="/ms-icon-144x144.png" />
        <meta name="theme-color" content="#1e40af" />
        
        {/* Preconnect for Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        
        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        
        {/* Canonical Link */}
        <link rel="canonical" href="https://www.intrastrataassurance.com" />
        
        {/* Alternate Language Links */}
        <link rel="alternate" hrefLang="en-ph" href="https://www.intrastrataassurance.com" />
        <link rel="alternate" hrefLang="en-us" href="https://www.intrastrataassurance.com/en-us" />
        <link rel="alternate" hrefLang="tl" href="https://www.intrastrataassurance.com/tl" />
        <link rel="alternate" hrefLang="x-default" href="https://www.intrastrataassurance.com" />

        {/* FinancialService Schema for Insurance */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FinancialService",
              "name": "Intrastrata Assurance Corporation",
              "url": "https://www.intrastrataassurance.com",
              "logo": "https://www.intrastrataassurance.com/logo.png",
              "image": "https://www.intrastrataassurance.com/office.jpg",
              "description": "Professional insurance and financial services in Makati",
              "priceRange": "$",
              "telephone": "+63-2-8817-3031",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "8th Floor, 88 Corporate Center Building",
                "addressLocality": "Makati City",
                "addressRegion": "Metro Manila",
                "postalCode": "1227",
                "addressCountry": "PH"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 14.5609,
                "longitude": 121.0276
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Financial and Insurance Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "FinancialProduct",
                      "name": "Term Life Insurance",
                      "description": "Affordable term life insurance coverage for Filipino families",
                      "category": "Life Insurance"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "FinancialProduct",
                      "name": "Health Insurance Plans",
                      "description": "Comprehensive health and medical insurance coverage",
                      "category": "Health Insurance"
                    }
                  }
                ]
              }
            })
          }}
        />

        {/* VideoObject Schema for YouTube/Social Media */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "name": "Intrastrata Assurance - Your Trusted Insurance Partner",
              "description": "Learn about Intrastrata Assurance Corporation and our comprehensive insurance solutions for Filipino families",
              "thumbnailUrl": "https://www.intrastrataassurance.com/video-thumbnail.jpg",
              "uploadDate": "2024-01-01",
              "contentUrl": "https://www.intrastrataassurance.com/intro-video.mp4",
              "embedUrl": "https://www.youtube.com/embed/YOUR_VIDEO_ID"
            })
          }}
        />

        {/* ItemList Schema for Insurance Products */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              "name": "Insurance Products by Intrastrata Assurance",
              "description": "Complete list of insurance products and services",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "item": {
                    "@type": "Service",
                    "name": "Life Insurance Philippines",
                    "url": "https://www.intrastrataassurance.com/life-insurance",
                    "description": "Term life, whole life, and VUL insurance plans"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "item": {
                    "@type": "Service",
                    "name": "Health Insurance Philippines",
                    "url": "https://www.intrastrataassurance.com/health-insurance",
                    "description": "HMO and medical insurance coverage"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "item": {
                    "@type": "Service",
                    "name": "Property Insurance Philippines",
                    "url": "https://www.intrastrataassurance.com/property-insurance",
                    "description": "Home, condo, and commercial property insurance"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "item": {
                    "@type": "Service",
                    "name": "Car Insurance Philippines",
                    "url": "https://www.intrastrataassurance.com/car-insurance",
                    "description": "Comprehensive auto and CTPL insurance"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 5,
                  "item": {
                    "@type": "Service",
                    "name": "Business Insurance Philippines",
                    "url": "https://www.intrastrataassurance.com/business-insurance",
                    "description": "Corporate and SME insurance packages"
                  }
                }
              ]
            })
          }}
        />

        {/* Event Schema for Promotions */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Event",
              "name": "Insurance Awareness Seminar - Intrastrata Assurance",
              "description": "Free insurance consultation and financial planning seminar",
              "startDate": "2024-12-01T09:00",
              "endDate": "2024-12-01T17:00",
              "eventStatus": "https://schema.org/EventScheduled",
              "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
              "location": {
                "@type": "Place",
                "name": "Intrastrata Assurance Corporation Office",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "8th Floor, 88 Corporate Center Building",
                  "addressLocality": "Makati City",
                  "addressRegion": "Metro Manila",
                  "postalCode": "1227",
                  "addressCountry": "PH"
                }
              },
              "organizer": {
                "@type": "Organization",
                "name": "Intrastrata Assurance Corporation",
                "url": "https://www.intrastrataassurance.com"
              }
            })
          }}
        />

        {/* HowTo Schema for Insurance Application */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HowTo",
              "name": "How to Apply for Insurance at Intrastrata Assurance",
              "description": "Step-by-step guide to applying for insurance online or in-person",
              "totalTime": "PT30M",
              "step": [
                {
                  "@type": "HowToStep",
                  "position": 1,
                  "name": "Choose Insurance Type",
                  "text": "Select from life, health, property, car, or business insurance based on your needs"
                },
                {
                  "@type": "HowToStep",
                  "position": 2,
                  "name": "Get Free Quote",
                  "text": "Contact us at (02) 8817-3031 or visit our office for a free personalized quote"
                },
                {
                  "@type": "HowToStep",
                  "position": 3,
                  "name": "Submit Requirements",
                  "text": "Provide valid ID, proof of income, and other required documents"
                },
                {
                  "@type": "HowToStep",
                  "position": 4,
                  "name": "Policy Review",
                  "text": "Our agents will review your application within 24-48 hours"
                },
                {
                  "@type": "HowToStep",
                  "position": 5,
                  "name": "Payment & Activation",
                  "text": "Pay your first premium and your insurance coverage will be activated immediately"
                }
              ]
            })
          }}
        />

        {/* SpecialAnnouncement Schema for Promotions */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SpecialAnnouncement",
              "name": "Limited Time Offer: 20% Off Life Insurance Premiums",
              "description": "Get 20% discount on all life insurance plans this month. Contact us now!",
              "datePosted": "2024-11-01",
              "expires": "2024-12-31",
              "spatialCoverage": {
                "@type": "Place",
                "address": {
                  "@type": "PostalAddress",
                  "addressCountry": "PH",
                  "addressRegion": "Metro Manila"
                }
              },
              "provider": {
                "@type": "Organization",
                "name": "Intrastrata Assurance Corporation",
                "url": "https://www.intrastrataassurance.com"
              }
            })
          }}
        />

        {/* SiteNavigationElement Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SiteNavigationElement",
              "name": "Main Navigation",
              "url": "https://www.intrastrataassurance.com",
              "hasPart": [
                {
                  "@type": "WebPage",
                  "name": "Life Insurance",
                  "url": "https://www.intrastrataassurance.com/life-insurance"
                },
                {
                  "@type": "WebPage",
                  "name": "Health Insurance",
                  "url": "https://www.intrastrataassurance.com/health-insurance"
                },
                {
                  "@type": "WebPage",
                  "name": "Property Insurance",
                  "url": "https://www.intrastrataassurance.com/property-insurance"
                },
                {
                  "@type": "WebPage",
                  "name": "Car Insurance",
                  "url": "https://www.intrastrataassurance.com/car-insurance"
                },
                {
                  "@type": "WebPage",
                  "name": "Business Insurance",
                  "url": "https://www.intrastrataassurance.com/business-insurance"
                }
              ]
            })
          }}
        />

        {/* ProfessionalService Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Intrastrata Assurance Corporation",
              "alternateName": "Intrastrata Insurance Makati",
              "image": "https://www.intrastrataassurance.com/professional-team.jpg",
              "priceRange": "$",
              "telephone": "+63-2-8817-3031",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "8th Floor, 88 Corporate Center Building",
                "addressLocality": "Makati City",
                "postalCode": "1227",
                "addressCountry": "PH"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "500"
              },
              "paymentAccepted": "Cash, Credit Card, Debit Card, Bank Transfer, Installment"
            })
          }}
        />

        {/* Open Graph Article Tags for Blog Posts */}
        <meta property="article:publisher" content="https://www.facebook.com/intrastrataassurance" />
        <meta property="article:author" content="Intrastrata Assurance Corporation" />
        <meta property="article:section" content="Insurance & Financial Services" />
        <meta property="article:tag" content="insurance, life insurance, health insurance, Philippines" />

        {/* Additional Twitter Cards */}
        <meta name="twitter:label1" content="Location" />
        <meta name="twitter:data1" content="Makati City, Philippines" />
        <meta name="twitter:label2" content="Phone" />
        <meta name="twitter:data2" content="(02) 8817-3031" />

        {/* Mobile App Tags */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Intrastrata" />

        {/* Google Site Verification (IMPORTANT - Add your actual code) */}
        <meta name="google-site-verification" content="YOUR_GOOGLE_VERIFICATION_CODE" />
        
        {/* Bing Webmaster Verification */}
        <meta name="msvalidate.01" content="YOUR_BING_VERIFICATION_CODE" />

        {/* Pinterest Domain Verification */}
        <meta name="p:domain_verify" content="YOUR_PINTEREST_VERIFICATION" />

        {/* Facebook Domain Verification */}
        <meta name="facebook-domain-verification" content="YOUR_FACEBOOK_VERIFICATION" />

        {/* Preload Critical Resources */}
        <link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/logo.png" as="image" />
        
        {/* Prefetch Important Pages */}
        <link rel="prefetch" href="/life-insurance" />
        <link rel="prefetch" href="/health-insurance" />
        <link rel="prefetch" href="/contact" />

        {/* Dublin Core Metadata */}
        <meta name="DC.title" content="Intrastrata Assurance Corporation - Insurance Philippines" />
        <meta name="DC.creator" content="Intrastrata Assurance Corporation" />
        <meta name="DC.subject" content="Insurance, Life Insurance, Health Insurance, Philippines" />
        <meta name="DC.description" content="Leading insurance provider in Makati, Philippines" />
        <meta name="DC.publisher" content="Intrastrata Assurance Corporation" />
        <meta name="DC.type" content="Service" />
        <meta name="DC.format" content="text/html" />
        <meta name="DC.language" content="en-PH" />

        {/* Rich Snippets - Business Hours */}
        <meta itemProp="name" content="Intrastrata Assurance Corporation" />
        <meta itemProp="description" content="Premier insurance provider in Makati, Philippines" />
        <meta itemProp="telephone" content="+63-2-8817-3031" />
        <meta itemProp="address" content="8th Floor, 88 Corporate Center, Makati City" />
      </head>
      <body className={`font-sans antialiased`}>
        <Navbar />
        {children}
        <Footer />
         <FloatingSocialIcons />
           <IntrastrataChat />
        <Analytics />
      </body>
    </html>
  )
}