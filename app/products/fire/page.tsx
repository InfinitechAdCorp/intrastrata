import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Flame, Shield, Home, Building2, Zap, CloudRain, Wind, AlertTriangle, ArrowRight, Factory, Eye, UserCheck } from "lucide-react"

export default function Fire() {
  return (
    <main className="min-h-screen bg-slate-900">
      {/* Hero Section with Background Image */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat text-white py-32 md:py-40"
        style={{ backgroundImage: "url(/fire.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-950/70 via-red-900/65 to-slate-900/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full mb-6">
              <span className="text-orange-400 font-semibold">Complete Property Protection</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Fire <span className="text-orange-400">Insurance</span>
            </h1>
            <p className="text-xl md:text-2xl text-orange-100 mb-8">
              Comprehensive protection against fire, lightning, and allied perils for your valuable property
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-orange-500 text-white hover:bg-orange-400 font-semibold">
                Get a Quote Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-orange-400 text-orange-400 hover:bg-orange-400/10 bg-transparent">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is Fire Insurance */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                What is <span className="text-orange-400">Fire Insurance?</span>
              </h2>
              <div className="h-1 w-24 bg-orange-500 mx-auto mb-8"></div>
            </div>
            <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500/30 shadow-xl shadow-orange-500/10">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-orange-500/20 rounded-xl">
                  <Flame className="h-12 w-12 text-orange-400" />
                </div>
                <div>
                  <p className="text-lg md:text-xl text-orange-50 leading-relaxed mb-4">
                    Fire Insurance protects primarily against <span className="text-orange-400 font-semibold">losses or damages proximately caused by the perils of Fire and Lightning</span>, as well as other allied perils customarily included by way of extension.
                  </p>
                  <p className="text-lg text-orange-100/80 leading-relaxed">
                    Additional coverage for allied perils is available subject to the payment of additional premium.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* What Can Be Insured */}
      <section className="py-20 bg-gradient-to-br from-orange-900/20 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What Can Be <span className="text-orange-400">Insured?</span>
            </h2>
            <p className="text-orange-200 text-lg">Comprehensive protection for all your property assets</p>
            <div className="h-1 w-24 bg-orange-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Buildings */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500 hover:border-orange-400 transition-all hover:shadow-2xl hover:shadow-orange-500/20 group">
              <div className="p-4 bg-orange-500/10 rounded-xl inline-block mb-6 group-hover:bg-orange-500/20 transition-all">
                <Building2 className="h-12 w-12 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Buildings</h3>
              <p className="text-orange-100 leading-relaxed">
                Complete structural coverage for commercial and residential buildings, including the physical structure and permanent fixtures.
              </p>
            </Card>

            {/* Contents */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500 hover:border-orange-400 transition-all hover:shadow-2xl hover:shadow-orange-500/20 group">
              <div className="p-4 bg-orange-500/10 rounded-xl inline-block mb-6 group-hover:bg-orange-500/20 transition-all">
                <Home className="h-12 w-12 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Contents</h3>
              <ul className="space-y-3 text-orange-100">
                <li className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Stocks in trade</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Machinery, equipment, spare parts, accessories and tools</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Business or household furniture, fixtures and fittings</span>
                </li>
              </ul>
            </Card>

            {/* Business Interruption */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500 hover:border-orange-400 transition-all hover:shadow-2xl hover:shadow-orange-500/20 group">
              <div className="p-4 bg-orange-500/10 rounded-xl inline-block mb-6 group-hover:bg-orange-500/20 transition-all">
                <Factory className="h-12 w-12 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Business Interruption</h3>
              <p className="text-orange-100 leading-relaxed">
                Protection against consequential losses from business interruption due to fire damage, ensuring continuity of operations.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Standard Coverage */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Standard <span className="text-orange-400">Coverage</span>
            </h2>
            <p className="text-orange-200 text-lg">Core perils covered under the standard fire insurance policy</p>
            <div className="h-1 w-24 bg-orange-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 bg-gradient-to-br from-orange-950/50 to-slate-900 border-2 border-orange-500 shadow-xl shadow-orange-500/10">
              <Flame className="h-14 w-14 text-orange-400 mb-6" />
              <h3 className="text-2xl font-bold mb-3 text-orange-400">Fire</h3>
              <p className="text-orange-100">Primary coverage against all fire-related damages and losses</p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-orange-950/50 to-slate-900 border-2 border-orange-500 shadow-xl shadow-orange-500/10">
              <Zap className="h-14 w-14 text-orange-400 mb-6" />
              <h3 className="text-2xl font-bold mb-3 text-orange-400">Lightning</h3>
              <p className="text-orange-100">Protection against damage caused by lightning strikes</p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-orange-950/50 to-slate-900 border-2 border-orange-500 shadow-xl shadow-orange-500/10">
              <AlertTriangle className="h-14 w-14 text-orange-400 mb-6" />
              <h3 className="text-2xl font-bold mb-3 text-orange-400">Gas Explosion</h3>
              <p className="text-orange-100 text-sm mb-4">Domestic gas explosion coverage, provided:</p>
              <ul className="space-y-2 text-sm text-orange-100/80">
                <li>• Gas used for illuminating or domestic purposes</li>
                <li>• Explosion occurs in a building</li>
                <li>• Gas not from generator or gas works</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Allied Perils */}
      <section className="py-20 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Allied <span className="text-orange-400">Perils</span>
            </h2>
            <p className="text-orange-200 text-lg">Extended coverage available with additional premium</p>
            <div className="h-1 w-24 bg-orange-500 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Earthquake */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500/50 hover:border-orange-400 transition-all group">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-orange-500/10 rounded-xl group-hover:bg-orange-500/20 transition-all flex-shrink-0">
                  <svg className="h-10 w-10 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-orange-400">Earthquake</h3>
                  <p className="text-orange-100 mb-4">Coverage includes both:</p>
                  <ul className="space-y-2 text-orange-100/90">
                    <li className="flex gap-2">
                      <span className="text-orange-400">•</span>
                      <span><strong>Earthquake Fire:</strong> Loss or damage due to fire in consequence of earthquake</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-orange-400">•</span>
                      <span><strong>Earthquake Shock:</strong> Loss or damage caused by earthquake shock</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Typhoon */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500/50 hover:border-orange-400 transition-all group">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-orange-500/10 rounded-xl group-hover:bg-orange-500/20 transition-all flex-shrink-0">
                  <Wind className="h-10 w-10 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-orange-400">Typhoon</h3>
                  <p className="text-orange-100 mb-3">Loss or damage caused by typhoon.</p>
                  <div className="px-4 py-2 bg-orange-500/20 border border-orange-400 rounded-lg">
                    <p className="text-sm text-orange-300">
                      ℹ Storm must be recorded and confirmed by PAGASA (Weather Bureau)
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Flood */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500/50 hover:border-orange-400 transition-all group">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-orange-500/10 rounded-xl group-hover:bg-orange-500/20 transition-all flex-shrink-0">
                  <CloudRain className="h-10 w-10 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-orange-400">Flood</h3>
                  <p className="text-orange-100 mb-3">Entry of water in the insured premises due to flooding of land not usually covered by water by reason of:</p>
                  <ul className="space-y-2 text-orange-100/90 mb-4">
                    <li className="flex gap-2">
                      <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span>Extraordinary high tide</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span>Flooding following typhoon, cyclone and/or windstorm</span>
                    </li>
                  </ul>
                  <div className="px-4 py-3 bg-red-500/20 border border-red-500/50 rounded-lg">
                    <p className="text-sm text-red-300 font-semibold mb-2">Exclusions:</p>
                    <ul className="space-y-1 text-xs text-red-300/90">
                      <li>✗ Overflowing/bursting of water tanks or pipes</li>
                      <li>✗ Overflowing of gutters or public water mains</li>
                      <li>✗ Leakage from basements</li>
                      <li>✗ High water (unless by floods as defined)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            {/* Extended Cover */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500/50 hover:border-orange-400 transition-all group">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-orange-500/10 rounded-xl group-hover:bg-orange-500/20 transition-all flex-shrink-0">
                  <Shield className="h-10 w-10 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-orange-400">Extended Cover</h3>
                  <p className="text-orange-100 mb-4">Comprehensive additional perils coverage:</p>
                  <ul className="space-y-2 text-orange-100/90">
                    <li className="flex gap-2">
                      <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span>Explosion</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span>Falling aircraft or anything falling therefrom</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span>Vehicle impact</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span>Smoke damage</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Evaluation Factors */}
      <section className="py-20 bg-gradient-to-b from-black to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Risk <span className="text-orange-400">Evaluation</span>
            </h2>
            <p className="text-orange-200 text-lg">Factors in evaluating and formulating terms and conditions</p>
            <div className="h-1 w-24 bg-orange-500 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Physical Hazard */}
            <Card className="p-10 bg-gradient-to-br from-orange-950/30 to-slate-900 border-2 border-orange-500 shadow-xl shadow-orange-500/10">
              <div className="flex items-center gap-4 mb-6">
                <Eye className="h-12 w-12 text-orange-400" />
                <h3 className="text-3xl font-bold text-orange-400">Physical Hazard</h3>
              </div>
              <p className="text-orange-100 mb-6 text-lg">
                Refers to the physical outlook or features of the subject matter of insurance (buildings and contents).
              </p>
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-orange-300 mb-3">Key Considerations:</h4>
                {[
                  { label: "Construction", desc: "Building materials and structural integrity" },
                  { label: "Occupancy", desc: "Type of business or use of premises" },
                  { label: "Location", desc: "Geographic and environmental factors" },
                  { label: "Boundaries/Exposures", desc: "Surrounding properties and risks" },
                  { label: "Susceptibility", desc: "Vulnerability to fire and other perils" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-orange-300 font-semibold">{item.label}</p>
                      <p className="text-orange-100/70 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Moral Hazard */}
            <Card className="p-10 bg-gradient-to-br from-orange-950/30 to-slate-900 border-2 border-orange-500 shadow-xl shadow-orange-500/10">
              <div className="flex items-center gap-4 mb-6">
                <UserCheck className="h-12 w-12 text-orange-400" />
                <h3 className="text-3xl font-bold text-orange-400">Moral Hazard</h3>
              </div>
              <p className="text-orange-100 mb-6 text-lg">
                Refers to the intention or good faith of the proposer.
              </p>
              <div className="p-6 bg-orange-500/10 border border-orange-400/50 rounded-xl">
                <p className="text-orange-100 leading-relaxed">
                  Assessment of the insured's character, financial stability, claims history, and overall reliability. This evaluation ensures the proposer has genuine interest in protecting the property and no intention of fraudulent claims.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 via-orange-700 to-red-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to <span className="text-black">Protect Your Property?</span>
          </h2>
          <p className="text-xl text-orange-50 mb-10 max-w-2xl mx-auto">
            Get comprehensive fire insurance coverage today and safeguard your valuable assets against unexpected perils.
          </p>
          <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50 px-10 py-7 text-lg font-bold shadow-xl">
            Get a Quote Now
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
        </div>
      </section>
    </main>
  )
}