export default function CompanyProfile() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Background */}
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white py-20 md:py-32"
        style={{ backgroundImage: "url(/back.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Company Profile</h1>
          <p className="text-xl text-amber-200/90">
            Over six decades of excellence in non-life insurance services
          </p>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-6">Our History</h2>
              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  <span className="font-semibold text-amber-700">INTRASTRATA ASSURANCE CORPORATION</span> is one of the country's leading and oldest non-life insurance companies. 
                  It was established on <span className="font-semibold">September 8, 1959</span> and was formerly known as <span className="italic">Overseas Insurance Company</span>.
                </p>
                <p>
                  In 1987, the company changed its corporate name to what it is now known, while still maintaining the tradition 
                  of providing excellent and quality service to its wide array of clientele.
                </p>
                <p>
                  INTRASTRATA has established an excellent track record in terms of maintaining treaty arrangements with reputable 
                  re-insurers and in writing policy and surety undertakings for major accounts. It has, time and again, proven its 
                  trustworthiness, capacity and efficiency in the processing and payment of claims.
                </p>
              </div>
            </div>

            <div className="group relative bg-white p-8 border-l-4 border-amber-500 hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>
              <h3 className="text-xl font-bold mb-6 text-amber-600">Key Milestones</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <div>
                    <p className="font-semibold text-slate-950">1959</p>
                    <p className="text-slate-600 text-sm">Established as Overseas Insurance Company</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <div>
                    <p className="font-semibold text-slate-950">1987</p>
                    <p className="text-slate-600 text-sm">Rebranded to Intrastrata Assurance Corporation</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <div>
                    <p className="font-semibold text-slate-950">Present</p>
                    <p className="text-slate-600 text-sm">Leading non-life insurance provider</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { value: "65+", label: "Years of Excellence" },
              { value: "1959", label: "Established" },
              { value: "1987", label: "Current Identity" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group relative bg-white p-8 text-center border-l-4 border-amber-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>
                <div className="text-4xl font-bold text-amber-600 mb-2">{stat.value}</div>
                <p className="font-semibold text-slate-950">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">Our Vision</h2>
          <p className="text-lg text-amber-100 leading-relaxed text-center">
            The Company has committed itself to pursue significant growth in all areas. By enhancing its marketing operations, 
            securing additional reinsurance facilities from well-known reinsurers locally and abroad, and further uplifting 
            the standards of customer service it provides, <span className="font-semibold text-amber-400">INTRASTRATA</span> envisions 
            to be a premium and preferred provider of all non-life and surety services in the country.
          </p>
        </div>
      </section>

      {/* Excellence & Commitment */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-4">Our Commitment</h2>
            <p className="text-slate-600 max-w-3xl mx-auto text-lg">
              Excellence in service delivery through proven expertise and industry partnerships
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative bg-white p-8 border-l-4 border-amber-500 hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>
              <h3 className="text-xl font-bold mb-4 text-amber-600">Proven Track Record</h3>
              <p className="text-slate-700">
                Established excellence in maintaining treaty arrangements with reputable re-insurers and writing policy 
                and surety undertakings for major accounts.
              </p>
            </div>

            <div className="group relative bg-white p-8 border-l-4 border-amber-500 hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>
              <h3 className="text-xl font-bold mb-4 text-amber-600">Trustworthy Service</h3>
              <p className="text-slate-700">
                Demonstrated trustworthiness, capacity and efficiency in the processing and payment of claims, 
                time and again proven to our valued clients.
              </p>
            </div>

            <div className="group relative bg-white p-8 border-l-4 border-amber-500 hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>
              <h3 className="text-xl font-bold mb-4 text-amber-600">Quality Coverage</h3>
              <p className="text-slate-700">
                Maintaining the tradition of providing excellent and quality service to a wide array of clientele 
                across various industries and sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

     
    </main>
  )
}