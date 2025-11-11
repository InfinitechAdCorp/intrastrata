import { TrendingUp } from "lucide-react"

export default function ClaimsPaid() {
  return (
    <main className="min-h-screen">
      <section className="bg-gradient-to-r from-black via-slate-900 to-amber-900 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Claims Paid</h1>
          <p className="text-xl text-amber-200/80">Our track record of customer satisfaction</p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              { value: "₱25B+", label: "Total Claims Paid" },
              { value: "98%", label: "Claims Satisfaction Rate" },
              { value: "5K+", label: "Claims Processed Monthly" },
              { value: "24hrs", label: "Avg. First Response Time" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group relative bg-white p-8 text-center border-l-4 border-amber-500 hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>

                <div className="text-4xl font-bold text-amber-600 mb-2">{stat.value}</div>
                <p className="font-semibold text-slate-950">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="group relative bg-white p-8 border-l-4 border-amber-500 mb-12">
            <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>

            <h2 className="text-2xl font-bold mb-6 flex gap-3 items-center text-slate-950">
              <TrendingUp className="h-8 w-8 text-amber-600" />
              Claim Settlement
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              It is because of this policy of liquidity that the company was able to respond and pay claims promptly, not only traditional claims but also those arising from unforeseen natural disasters. The earthquake loss of ₱18.8 million arising from the collapse of the Baguio Terraces Hyatt Hotel was immediately paid. The sinking of two (2) inter-island vessels of George & Peter Lines brought about by typhoon "Ruping" which resulted in a claim amounting to almost ₱20 million was also promptly paid. Last January 10, 2011 the company paid Thirty Seven Million (₱37 million) to Cargill, Inc. as a result of claim in the Performance Bond the company issued.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-amber-500 text-white">
                    <th className="px-4 py-3 text-left font-semibold">#</th>
                    <th className="px-4 py-3 text-left font-semibold">LINE</th>
                    <th className="px-4 py-3 text-left font-semibold">ASSURED</th>
                    <th className="px-4 py-3 text-left font-semibold">LOSS RESERVED</th>
                    <th className="px-4 py-3 text-left font-semibold">DATE OF LOSS</th>
                    <th className="px-4 py-3 text-left font-semibold">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-stone-200 hover:bg-stone-50">
                    <td className="px-4 py-4">1</td>
                    <td className="px-4 py-4">Fire</td>
                    <td className="px-4 py-4">Marea Venture</td>
                    <td className="px-4 py-4 font-semibold">PHP 1,991,402.79</td>
                    <td className="px-4 py-4">December 23, 2011</td>
                    <td className="px-4 py-4"><span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Paid</span></td>
                  </tr>
                  <tr className="border-b border-stone-200 hover:bg-stone-50">
                    <td className="px-4 py-4">2</td>
                    <td className="px-4 py-4">Fire</td>
                    <td className="px-4 py-4">Raul & Lila Sison</td>
                    <td className="px-4 py-4 font-semibold">PHP 1,420,030.21</td>
                    <td className="px-4 py-4">September 27, 2011</td>
                    <td className="px-4 py-4"><span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Paid</span></td>
                  </tr>
                  <tr className="border-b border-stone-200 hover:bg-stone-50">
                    <td className="px-4 py-4">3</td>
                    <td className="px-4 py-4">Fire</td>
                    <td className="px-4 py-4">Bubunawan Power Co.</td>
                    <td className="px-4 py-4 font-semibold">PHP 26,000,000.00</td>
                    <td className="px-4 py-4">December 17, 2011</td>
                    <td className="px-4 py-4"><span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">Partially Paid - Awaiting Adjuster's Final Report</span></td>
                  </tr>
                  
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Fast Settlement",
                desc: "Average claim settlement time of 15-30 days, depending on claim complexity",
              },
              {
                title: "Transparent Process",
                desc: "Regular updates on claim status with detailed breakdowns of settlements",
              },
              {
                title: "Expert Adjusters",
                desc: "Experienced claim adjusters with specialized knowledge in various policy types",
              },
              {
                title: "Fair Assessment",
                desc: "Independent evaluations to ensure accurate and equitable claim settlements",
              },
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-white border-l-4 border-amber-500 hover:shadow-md transition-shadow duration-300">
                <h3 className="font-semibold text-slate-950 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}