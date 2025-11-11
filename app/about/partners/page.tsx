import { Award, Building2, Globe, Briefcase } from "lucide-react"

export default function Partners() {
  const reinsurancePartners = [
    "Reinsurance Corp. Of The Philippines",
    "Reinsurance Corp.",
    "Toa Fire and Marine Reinsurance Company, Limited"
  ]

  const corporatePartners = [
    "International Elevator and Equipment, Inc.",
    "Primetown Property Group Inc.",
    "Atlanta Land Corporation",
    "D.M. Consunji Corporation",
    "Alpha Land Makati Place Inc. Tower 1 & 2",
    "Gotuaco Del Rosario Insurance Broker",
    "Smart Communication",
    "Maynilad Services",
    "PLDT",
    "Southfood Groups, Inc.",
    "Starcross Construction, Inc.",
    "Triple One Management Development, Corp.",
    "A.M Oreta & Co. Inc.",
    "Taisei Corporation",
    "Alca Group, Inc."
  ]

  const governmentInstitutions = [
    "DPWH",
    "Department of Energy",
    "PNOC",
    "HLURB",
    "NLRC",
    "LGU/Municipal Government",
    "National Power Corporation",
    "GSIS",
    "HDMF/Pag-IBIG Non Life Insurance Pool",
    "DOLE",
    "DOTC",
    "BIR",
    "DepEd",
    "SBMA",
    "AFP",
    "City Government of Muntinlupa",
    "DBP Insurance Brokerage, Inc.",
    "LBP Insurance Brokerage, Inc.",
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section with Background */}
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white py-20 md:py-32"
        style={{ backgroundImage: "url(/back.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Partners & Accreditations</h1>
          <p className="text-xl text-amber-200/90">
            Strategic partnerships driving excellence in insurance services
          </p>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-6">Our Vision</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            In the conduct of the new Millennium, the Company has committed itself to pursue significant growth in all areas. 
            By enhancing its marketing operations, securing additional reinsurance facilities from well-known reinsurers locally 
            and abroad, and further uplifting the standards of customer service it provides, <span className="font-semibold text-amber-700">INTRASTRATA ASSURANCE</span> envisions 
            to be a premium and preferred provider of all non-life and surety services in the country.
          </p>
        </div>
      </section>

      {/* Business Partners Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Globe className="h-16 w-16 text-amber-600 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-3">Reinsurance Partners</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Partnering with leading reinsurers to ensure robust coverage and financial strength
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {reinsurancePartners.map((partner, index) => (
              <div
                key={index}
                className="bg-white p-6 border-l-4 border-amber-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <p className="font-semibold text-slate-800 text-center">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Partners */}g
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Building2 className="h-16 w-16 text-amber-600 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-3">Corporate Partners</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Trusted by leading corporations across diverse industries
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {corporatePartners.map((partner, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-amber-50 p-5 border border-amber-200 hover:border-amber-400 hover:shadow-lg transition-all duration-300"
              >
                <p className="text-slate-700 text-sm font-medium">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Government Institutions */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Award className="h-16 w-16 text-amber-400 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Government Institutions</h2>
            <p className="text-amber-200/90 max-w-2xl mx-auto">
              Recognized and trusted by key government agencies and institutions
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {governmentInstitutions.map((institution, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-amber-500/30 p-4 hover:bg-slate-700/50 hover:border-amber-400 transition-all duration-300"
              >
                <p className="text-amber-100 text-sm font-medium text-center">{institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-16 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Briefcase className="h-14 w-14 text-black mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Building Lasting Partnerships
          </h2>
          <p className="text-lg text-slate-900">
            Our extensive network of partners reflects our commitment to delivering exceptional insurance solutions 
            backed by financial stability and industry expertise.
          </p>
        </div>
      </section>
    </main>
  )
}