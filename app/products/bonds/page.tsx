import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, FileText, Gavel, Scale, ShieldCheck, Building2, Landmark, ArrowRight } from "lucide-react"

export default function Bonds() {
  return (
    <main className="min-h-screen bg-slate-900">
      {/* Hero Section with Background Image */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat text-white py-32 md:py-40"
        style={{ backgroundImage: "url(/bonds.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-800/65 to-amber-900/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-500 rounded-full mb-6">
              <span className="text-amber-400 font-semibold">Financial Security & Guarantees</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Surety <span className="text-amber-400">Bonds</span>
            </h1>
            <p className="text-xl md:text-2xl text-amber-100 mb-8">
              All kinds of bond undertakings for contractual, license, judicial, and custom requirements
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

      {/* What Are Bonds */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                All Kinds of <span className="text-amber-400">Bond Undertakings</span>
              </h2>
              <div className="h-1 w-24 bg-amber-500 mx-auto mb-8"></div>
            </div>
            <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <ShieldCheck className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <p className="text-lg md:text-xl text-amber-50 leading-relaxed">
                    Surety bonds provide <span className="text-amber-400 font-semibold">financial guarantees</span> that contractual and legal obligations will be fulfilled. We offer comprehensive bond services covering contractual requirements, license permits, judicial proceedings, and custom bonds tailored to your specific needs.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contractual Bonds */}
      <section className="py-20 bg-gradient-to-br from-amber-900/20 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Contractual <span className="text-amber-400">Bonds</span>
            </h2>
            <p className="text-amber-200 text-lg">Essential bonds for construction and project contracts</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Bid Bonds */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="p-4 bg-amber-500/10 rounded-xl inline-block mb-6 group-hover:bg-amber-500/20 transition-all">
                <FileText className="h-12 w-12 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Bid Bonds</h3>
              <p className="text-amber-100 leading-relaxed text-sm">
                Standing on the bid only. Guarantees that the bidder will enter into the contract if awarded and provide required performance bonds.
              </p>
            </Card>

            {/* Performance Bond */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="p-4 bg-amber-500/10 rounded-xl inline-block mb-6 group-hover:bg-amber-500/20 transition-all">
                <Building2 className="h-12 w-12 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Performance Bond</h3>
              <p className="text-amber-100 leading-relaxed text-sm">
                Guarantees that the contractor will complete the project according to the terms of the contract.
              </p>
            </Card>

            {/* Surety (Advance Payment) Bond */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="p-4 bg-amber-500/10 rounded-xl inline-block mb-6 group-hover:bg-amber-500/20 transition-all">
                <ShieldCheck className="h-12 w-12 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Surety (Advance Payment) Bond</h3>
              <p className="text-amber-100 leading-relaxed text-sm">
                Secures advance payments made to contractors before work commences or materials are delivered.
              </p>
            </Card>

            {/* Reconstituted Title Bond */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="p-4 bg-amber-500/10 rounded-xl inline-block mb-6 group-hover:bg-amber-500/20 transition-all">
                <Landmark className="h-12 w-12 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Reconstituted Title Bond</h3>
              <p className="text-amber-100 leading-relaxed text-sm">
                Required for the reconstitution of lost or destroyed land titles.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* License & Permits Bonds */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              License & Permits <span className="text-amber-400">Bonds</span>
            </h2>
            <p className="text-amber-200 text-lg">Professional and business license requirements</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Broker's Bond - Merchandise", icon: Building2 },
              { title: "Broker's Bond - Pawnshop", icon: Building2 },
              { title: "Broker's Bond - Real Estate", icon: Building2 },
              { title: "Broker's Bond - Ship", icon: Building2 },
              { title: "Broker's Bond - Stock", icon: Building2 },
              { title: "Fishpond Bond", icon: Landmark },
              { title: "Forestry Bond", icon: Landmark },
              { title: "Indemnity Bond", icon: ShieldCheck },
            ].map((bond, i) => {
              const Icon = bond.icon
              return (
                <Card key={i} className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-amber-500/10 rounded-lg group-hover:bg-amber-500/20 transition-all">
                      <Icon className="h-8 w-8 text-amber-400" />
                    </div>
                    <h3 className="text-lg font-bold text-amber-400">{bond.title}</h3>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Judicial - Civil Bonds */}
      <section className="py-20 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Judicial - Civil <span className="text-amber-400">Bonds</span>
            </h2>
            <p className="text-amber-200 text-lg">Court-required bonds for legal proceedings</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              "Administrative Bond",
              "Appeal Bond",
              "Attachment Bond",
              "Attachment Bond to Lift",
              "Guardian's Bond",
              "Heir's Bond",
              "Injunction Bond",
              "Injunction Bond to Lift",
              "Receiver's Bond",
              "Replevin Bond",
              "Replevin Bond - Counter",
              "Supersedeas Bond",
            ].map((bond, i) => (
              <Card key={i} className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 transition-all group">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-500/10 rounded-lg group-hover:bg-amber-500/20 transition-all flex-shrink-0">
                    <Gavel className="h-8 w-8 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-amber-400 mb-2">{bond}</h3>
                    <p className="text-sm text-amber-100/70">Court-required bond for legal proceedings</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="p-8 md:p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Scale className="h-10 w-10 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-amber-400">Comprehensive Judicial Bond Coverage</h3>
                  <p className="text-amber-100 leading-relaxed">
                    We provide all types of judicial bonds required by courts for various legal proceedings, ensuring compliance with court orders and protecting all parties involved in civil cases.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Custom Bonds */}
      <section className="py-20 bg-gradient-to-b from-black to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Custom <span className="text-amber-400">Bonds</span>
            </h2>
            <p className="text-amber-200 text-lg">Tailored bond solutions for unique requirements</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-10 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="text-center">
                <div className="inline-block p-4 bg-amber-500/20 rounded-xl mb-6">
                  <FileText className="h-16 w-16 text-amber-400" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-amber-400">Case to Case Custom Bonds</h3>
                <p className="text-lg text-amber-100 leading-relaxed mb-8">
                  We understand that every situation is unique. Our custom bond services are evaluated and tailored <span className="text-amber-400 font-semibold">case to case</span> to meet your specific requirements and circumstances.
                </p>
                <div className="grid md:grid-cols-3 gap-6 text-left">
                  {[
                    { title: "Flexible Terms", desc: "Customized to your needs" },
                    { title: "Expert Evaluation", desc: "Professional assessment" },
                    { title: "Quick Processing", desc: "Efficient issuance" },
                  ].map((item, i) => (
                    <div key={i} className="p-4 bg-amber-500/10 border border-amber-400/50 rounded-lg">
                      <Check className="h-6 w-6 text-amber-400 mb-2" />
                      <h4 className="text-amber-400 font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-amber-100/80">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Our Bonds */}
      <section className="py-20 bg-gradient-to-br from-amber-900/20 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose <span className="text-amber-400">Our Bond Services?</span>
            </h2>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Comprehensive Coverage", desc: "All types of bonds under one roof" },
              { icon: FileText, title: "Quick Issuance", desc: "Fast processing and approval" },
              { icon: Scale, title: "Legal Compliance", desc: "Meet all regulatory requirements" },
              { icon: Landmark, title: "Expert Support", desc: "Professional guidance throughout" },
            ].map((benefit, i) => {
              const Icon = benefit.icon
              return (
                <Card key={i} className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 text-center">
                  <Icon className="h-14 w-14 text-amber-400 mx-auto mb-6" />
                  <h3 className="text-xl font-bold mb-3 text-amber-400">{benefit.title}</h3>
                  <p className="text-amber-100">{benefit.desc}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Need a <span className="text-black">Surety Bond?</span>
          </h2>
          <p className="text-xl text-amber-50 mb-10 max-w-2xl mx-auto">
            Get your bond issued quickly with competitive rates and expert support. Contact us today for all your surety bond requirements.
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