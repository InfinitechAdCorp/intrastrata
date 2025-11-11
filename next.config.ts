import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // TypeScript configuration
  typescript: { 
    ignoreBuildErrors: true 
  },
  
  // Image optimization
  images: { 
    unoptimized: true 
  },
  
  //  Explicitly use webpack (or add turbopack: {} to silence warning)
  turbopack: {},
  
  //  Hide readable source maps (prevents exposed .map files)
  productionBrowserSourceMaps: false,
  
  //  Additional webpack config to prevent source maps
  webpack: (config, { dev }) => {
    if (!dev) {
      // Disable all source maps in production
      config.devtool = false;
    }
    return config;
  },
  
  // 🔐 Add extra security headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          //  HSTS - Force HTTPS
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains"
          },
          
          //  Clickjacking protection
          { 
            key: "X-Frame-Options", 
            value: "SAMEORIGIN" 
          },
          
          //  Prevent MIME sniffing
          { 
            key: "X-Content-Type-Options", 
            value: "nosniff" 
          },
          
          //  Referrer policy
          { 
            key: "Referrer-Policy", 
            value: "strict-origin-when-cross-origin"
          },
          
          //  XSS Protection
          {
            key: "X-XSS-Protection",
            value: "0"
          },
          
          //  Feature restrictions
          { 
            key: "Permissions-Policy", 
            value: "camera=(), microphone=(), geolocation=()"
          },
          
          //  Content Security Policy
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              
              // API connections - Added Vercel analytics domain
              "connect-src 'self' https://infinitask.click http://localhost:8000 https://*.googleapis.com https://*.google.com https://va.vercel-scripts.com https://*.vercel-insights.com",
              
              // Scripts - Added Vercel analytics domain
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.googleapis.com https://*.google.com https://*.gstatic.com https://cdnjs.cloudflare.com https://va.vercel-scripts.com https://*.vercel.com",
              
              // Styles
              "style-src 'self' 'unsafe-inline' https://*.googleapis.com https://*.gstatic.com",
              
              // Fonts
              "font-src 'self' data: https://*.gstatic.com",
              
              // Images - Allow all sources
              "img-src * blob: data:",
              
              // Frames - For Google Translate and Maps
              "frame-src https://*.google.com https://*.googleapis.com",
              
              // Object/Embed restrictions
              "object-src 'none'",
              
              // Base URI restriction
              "base-uri 'self'",
              
              // Form action restriction
              "form-action 'self'",
              
              // Upgrade insecure requests
              "upgrade-insecure-requests"
            ].join("; ")
          },
        ],
      },
    ];
  },
};

export default nextConfig;