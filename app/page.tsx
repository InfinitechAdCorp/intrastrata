import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Shield, Zap, Award, Users, ArrowRight, Calendar } from "lucide-react"
import PWAInstallPopup from "@/components/PWAInstallPopup" // Add this import

export default function Home() {
  const products = [
    {
      title: "Motorcar",
      description: "Insurance against loss, damage and/or liability incurred by the Insured resulting from accidents arising from the ownership and operation of motor vehicles.",
      link: "/products/motorcar"
    },
    {
      title: "Fire",
      description: "Insurance which primarily covers losses or damages proximately caused by the perils of Fire and Lightning as well as other allied perils customarily included by way of extension.",
      link: "/products/fire"
    },
    {
      title: "Marine Lines",
      description: "Designed to insure merchandise from the time it leaves the seller's premises until it reaches the buyer, encompassing all modes of conveyances by land, sea or air.",
      link: "/products/marine"
    },
    {
      title: "Engineering Lines",
      description: "Covers all kinds of construction/installation of structures, machinery, equipment, systems and processes against loss, material damage and third party liability.",
      link: "/products/engineering"
    },
    {
      title: "Casualty Lines",
      description: "Provides monetary compensation in the manner and extent agreed upon the occurrence or event of death or bodily injury arising from accidental, violent, external and visible means.",
      link: "/products/casualty"
    },
    {
      title: "Bonds",
      description: "An undisturbed asset that makes up for other losses, providing financial guarantee and security for various transactions.",
      link: "/products/bonds"
    }
  ]

  return (
    <main className="min-h-screen">
      {/* PWA Install Popup - Add this component */}
      <PWAInstallPopup />

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white py-16 md:py-24"
        style={{ backgroundImage: "url(/back.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Comprehensive <span className="text-amber-400">Insurance Solutions</span> for Every Need
            </h1>
            <p className="text-base md:text-lg mb-8 text-gray-200">
              Trusted by thousands of businesses and individuals, Intrastrata provides tailored insurance coverage with
              exceptional service since 1959.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/inquiries/product">
                <Button size="lg" className="w-full sm:w-auto bg-amber-400 text-black hover:bg-amber-500 font-semibold">
                  Inquire
                
                </Button>
              </Link>
              <Link href="/about/company-profile">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-amber-400 text-amber-400 hover:bg-amber-400/10 bg-transparent"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    

      {/* Products Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-black via-slate-900 to-amber-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Products We <span className="text-amber-400">Offer</span>
            </h2>
            <p className="text-amber-100 max-w-2xl mx-auto">Comprehensive insurance coverage across all major lines</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {products.map((product, index) => (
              <Card key={index} className="p-6 border-2 border-amber-500 transition-all bg-gradient-to-br from-slate-800 to-slate-900 hover:shadow-xl hover:shadow-amber-500/20 flex flex-col">
                <h3 className="text-xl font-semibold mb-4 text-amber-400">{product.title}</h3>
                <p className="text-amber-50 text-sm mb-6 flex-grow leading-relaxed">{product.description}</p>
                <Link href={product.link}>
                  <Button
                    variant="outline"
                    className="border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black bg-transparent w-full"
                  >
                    Read More
                  </Button>
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/products/motorcar">
              <Button
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-amber-600 text-black hover:from-amber-600 hover:to-amber-700 border-0 font-semibold transition-all"
              >
                Explore All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
  {/* Features Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-amber-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Why Choose <span className="text-amber-600">Intrastrata</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Leading insurance solutions with over 65 years of expertise and customer commitment
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 hover:shadow-lg transition-all border border-amber-200 hover:border-amber-400 bg-white hover:bg-amber-50/50">
              <Shield className="h-12 w-12 text-amber-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-black">Protected Coverage</h3>
              <p className="text-gray-600">Comprehensive protection tailored to your specific needs</p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all border border-amber-200 hover:border-amber-400 bg-white hover:bg-amber-50/50">
              <Zap className="h-12 w-12 text-amber-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-black">Fast Claims</h3>
              <p className="text-gray-600">Efficient claims processing with proven reliability</p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all border border-amber-200 hover:border-amber-400 bg-white hover:bg-amber-50/50">
              <Award className="h-12 w-12 text-amber-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-black">Trusted Legacy</h3>
              <p className="text-gray-600">One of the oldest non-life insurance companies since 1959</p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all border border-amber-200 hover:border-amber-400 bg-white hover:bg-amber-50/50">
              <Users className="h-12 w-12 text-amber-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-black">Expert Team</h3>
              <p className="text-gray-600">Experienced professionals ready to assist you</p>
            </Card>
          </div>
        </div>
      </section>
      {/* About Us Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="h-8 w-8 text-amber-600" />
                <p className="text-amber-700 font-semibold">September 8, 1959</p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-6">About Us</h2>
              <p className="text-slate-700 text-lg leading-relaxed mb-6">
                <span className="font-semibold text-amber-700">INTRASTRATA ASSURANCE CORPORATION</span> is one of the country's leading and oldest Non-Life Insurance Company. 
                It was established on September 8, 1959 and was formerly known as Overseas Insurance Company.
              </p>
              <Link href="/about/company-profile">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-500 to-amber-600 text-black hover:from-amber-600 hover:to-amber-700 font-semibold"
                >
                  Read More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="group relative bg-white p-8 border-l-4 border-amber-500 hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>
              <h3 className="text-xl font-bold mb-6 text-amber-600">Our Heritage</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <span className="text-slate-700">65+ years of industry excellence</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <span className="text-slate-700">Proven track record in claims processing</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <span className="text-slate-700">Strong reinsurance partnerships</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <span className="text-slate-700">Comprehensive product offerings</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-br from-amber-50 to-slate-100 text-black py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="text-amber-600">Protect</span> What Matters?
          </h2>
          <p className="text-lg mb-8 text-gray-700">
            Contact our team today for a personalized quote and expert guidance
          </p>
          <Link href="/inquiries/product">
            <Button
              size="lg"
              className="bg-gradient-to-r from-black to-slate-800 text-amber-400 hover:from-slate-800 hover:to-black font-semibold transition-all"
            >
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}