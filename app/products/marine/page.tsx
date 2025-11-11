import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Ship, Package, Plane, Truck, Train, Globe, FileText, Shield, Anchor, ArrowRight } from "lucide-react"

export default function Marine() {
  return (
    <main className="min-h-screen bg-slate-900">
      {/* Hero Section with Background Image */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat text-white py-32 md:py-40"
        style={{ backgroundImage: "url(/marine.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-800/65 to-amber-900/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-500 rounded-full mb-6">
              <span className="text-amber-400 font-semibold">Global Cargo Protection</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Marine Cargo <span className="text-amber-400">Insurance</span>
            </h1>
            <p className="text-xl md:text-2xl text-amber-100 mb-8">
              Comprehensive protection for merchandise from seller's premises to buyer's destination across all modes of transport
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-amber-500 text-black hover:bg-amber-400 font-semibold">
                Get a Quote Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400/10 bg-transparent">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is Marine Cargo Insurance */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                What is <span className="text-amber-400">Marine Cargo Insurance?</span>
              </h2>
              <div className="h-1 w-24 bg-amber-500 mx-auto mb-8"></div>
            </div>
            <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Ship className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <p className="text-lg md:text-xl text-amber-50 leading-relaxed mb-4">
                    Marine Cargo Insurance is designed to <span className="text-amber-400 font-semibold">insure merchandise from the time it leaves the seller's premises until it reaches the buyer</span>.
                  </p>
                  <p className="text-lg text-amber-100/80 leading-relaxed">
                    It encompasses all modes of conveyances, be it by land, sea or air, providing comprehensive protection throughout the entire transit journey.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Classification - By Subject Matter */}
      <section className="py-20 bg-gradient-to-br from-amber-900/20 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Classification by <span className="text-amber-400">Subject Matter</span>
            </h2>
            <p className="text-amber-200 text-lg">Types of marine insurance based on what is being insured</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Cargo */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="p-4 bg-amber-500/10 rounded-xl inline-block mb-6 group-hover:bg-amber-500/20 transition-all">
                <Package className="h-12 w-12 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Cargo</h3>
              <p className="text-amber-100 leading-relaxed">
                Insurance for ordering of goods from foreign countries, protecting merchandise during international transit.
              </p>
            </Card>

            {/* Hull & Machinery */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="p-4 bg-amber-500/10 rounded-xl inline-block mb-6 group-hover:bg-amber-500/20 transition-all">
                <Ship className="h-12 w-12 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Hull & Machinery</h3>
              <p className="text-amber-100 leading-relaxed">
                Comprehensive insurance coverage for ships, including the vessel's structure and mechanical systems.
              </p>
            </Card>

            {/* Freight */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="p-4 bg-amber-500/10 rounded-xl inline-block mb-6 group-hover:bg-amber-500/20 transition-all">
                <Anchor className="h-12 w-12 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Freight</h3>
              <p className="text-amber-100 leading-relaxed">
                Protection for freight charges and shipping costs associated with cargo transportation.
              </p>
            </Card>

            {/* Liability */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="p-4 bg-amber-500/10 rounded-xl inline-block mb-6 group-hover:bg-amber-500/20 transition-all">
                <Shield className="h-12 w-12 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Liability</h3>
              <p className="text-amber-100 leading-relaxed">
                Coverage for legal liabilities arising from maritime operations and cargo handling.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Classification - By Area */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Classification by <span className="text-amber-400">Area</span>
            </h2>
            <p className="text-amber-200 text-lg">Coverage options based on transportation routes and methods</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Ocean Marine */}
            <Card className="p-10 bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 group hover:border-amber-400 transition-all">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl group-hover:bg-amber-500/30 transition-all flex-shrink-0">
                  <Ship className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-3 text-amber-400">Ocean Marine</h3>
                  <p className="text-amber-100 text-lg">
                    International sea cargo coverage for goods transported across oceans and international waters.
                  </p>
                </div>
              </div>
            </Card>

            {/* Inter-Island */}
            <Card className="p-10 bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 group hover:border-amber-400 transition-all">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl group-hover:bg-amber-500/30 transition-all flex-shrink-0">
                  <Globe className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-3 text-amber-400">Inter-Island</h3>
                  <p className="text-amber-100 text-lg">
                    Domestic sea cargo protection for shipments between islands within the Philippines.
                  </p>
                </div>
              </div>
            </Card>

            {/* Inland Marine */}
            <Card className="p-10 bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 group hover:border-amber-400 transition-all">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl group-hover:bg-amber-500/30 transition-all flex-shrink-0">
                  <Truck className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-3 text-amber-400">Inland Marine</h3>
                  <p className="text-amber-100 text-lg mb-4">
                    Land-based cargo insurance for domestic transportation:
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <Truck className="h-5 w-5 text-amber-400" />
                      <span className="text-amber-100">Transportation by truck</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Train className="h-5 w-5 text-amber-400" />
                      <span className="text-amber-100">Transportation by train</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Air */}
            <Card className="p-10 bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 group hover:border-amber-400 transition-all">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl group-hover:bg-amber-500/30 transition-all flex-shrink-0">
                  <Plane className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-3 text-amber-400">Air</h3>
                  <p className="text-amber-100 text-lg">
                    Air cargo insurance for goods transported by air freight, ensuring fast and secure coverage.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Marine Documents */}
      <section className="py-20 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Marine <span className="text-amber-400">Documentation</span>
            </h2>
            <p className="text-amber-200 text-lg">Essential documents for marine cargo insurance</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cover Notes */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 transition-all group">
              <FileText className="h-14 w-14 text-amber-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Marine Cover Notes</h3>
              <p className="text-amber-100 leading-relaxed mb-4">
                Provides <span className="text-amber-400 font-semibold">temporary coverage</span> on the shipment.
              </p>
              <div className="px-4 py-3 bg-amber-500/20 border border-amber-400 rounded-lg">
                <p className="text-sm text-amber-300">
                  Cover notes are replaced by policy when the shipping details are available.
                </p>
              </div>
            </Card>

            {/* Risk Notes */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 transition-all group">
              <FileText className="h-14 w-14 text-amber-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Marine Risk Notes</h3>
              <p className="text-amber-100 leading-relaxed mb-4">
                Considered as a marine insurance contract despite deficiency in material particulars.
              </p>
              <div className="px-4 py-3 bg-amber-500/20 border border-amber-400 rounded-lg">
                <p className="text-sm text-amber-300">
                  Insured is required to have a Marine Open Policy with the Company.
                </p>
              </div>
            </Card>

            {/* Policy */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 transition-all group">
              <FileText className="h-14 w-14 text-amber-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Marine Insurance Policy</h3>
              <p className="text-amber-100 leading-relaxed mb-4">
                The <span className="text-amber-400 font-semibold">evidence of the marine insurance contract</span>.
              </p>
              <div className="px-4 py-3 bg-amber-500/20 border border-amber-400 rounded-lg">
                <p className="text-sm text-amber-300">
                  Official document confirming all terms and conditions of coverage.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Types of Marine Insurance Policy */}
      <section className="py-20 bg-gradient-to-b from-black to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Types of <span className="text-amber-400">Marine Insurance Policy</span>
            </h2>
            <p className="text-amber-200 text-lg">Three main policy structures for marine cargo coverage</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Valued Policy */}
            <Card className="p-10 bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 hover:scale-105 transition-all">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500/20 rounded-full mb-4">
                  <span className="text-3xl font-bold text-amber-400">1</span>
                </div>
                <h3 className="text-2xl font-bold text-amber-400">Valued Policy</h3>
              </div>
              <p className="text-amber-100 text-center leading-relaxed">
                States the value of the goods to be insured under the policy on a <span className="text-amber-400 font-semibold">case to case basis</span>.
              </p>
              <div className="mt-6 p-4 bg-amber-500/10 rounded-lg">
                <p className="text-sm text-amber-300 text-center">
                  Individual valuation for each shipment
                </p>
              </div>
            </Card>

            {/* Open Policy */}
            <Card className="p-10 bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 hover:scale-105 transition-all">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500/20 rounded-full mb-4">
                  <span className="text-3xl font-bold text-amber-400">2</span>
                </div>
                <h3 className="text-2xl font-bold text-amber-400">Open Policy</h3>
              </div>
              <p className="text-amber-100 text-center leading-relaxed">
                A contract effected for a <span className="text-amber-400 font-semibold">period of time, usually twelve months</span>.
              </p>
              <div className="mt-6 p-4 bg-amber-500/10 rounded-lg">
                <p className="text-sm text-amber-300 text-center">
                  Continuous coverage for multiple shipments
                </p>
              </div>
            </Card>

            {/* CIF */}
            <Card className="p-10 bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 hover:scale-105 transition-all">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500/20 rounded-full mb-4">
                  <span className="text-3xl font-bold text-amber-400">3</span>
                </div>
                <h3 className="text-2xl font-bold text-amber-400">CIF Policy</h3>
                <p className="text-amber-300 text-sm mt-1">(Cost Insurance & Freight)</p>
              </div>
              <p className="text-amber-100 text-center leading-relaxed mb-4">
                The seller provides the goods, insurance and transport as a package.
              </p>
              <div className="mt-6 p-4 bg-amber-500/10 rounded-lg">
                <p className="text-sm text-amber-300 text-center">
                  Arranges insurance on a <span className="font-semibold">"warehouse to warehouse"</span> basis
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to <span className="text-black">Protect Your Cargo?</span>
          </h2>
          <p className="text-xl text-amber-50 mb-10 max-w-2xl mx-auto">
            Get comprehensive marine cargo insurance coverage today and ensure safe passage for your merchandise across all transport modes.
          </p>
          <Button size="lg" className="bg-white text-amber-600 hover:bg-amber-50 px-10 py-7 text-lg font-bold shadow-xl">
            Get a Quote Now
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
        </div>
      </section>
    </main>
  )
}