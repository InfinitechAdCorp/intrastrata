import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, HardHat, Wrench, Zap, Building2, Factory, Shield, AlertCircle, Cog, TrendingUp, ArrowRight } from "lucide-react"

export default function Engineering() {
  return (
    <main className="min-h-screen bg-slate-900">
      {/* Hero Section with Background Image */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat text-white py-32 md:py-40"
        style={{ backgroundImage: "url(/engineer.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-800/65 to-amber-900/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-500 rounded-full mb-6">
              <span className="text-amber-400 font-semibold">Comprehensive Project Protection</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Engineering <span className="text-amber-400">Insurance</span>
            </h1>
            <p className="text-xl md:text-2xl text-amber-100 mb-8">
              Specialized coverage for construction projects, machinery, and engineering risks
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

      {/* Contractor's All Risk */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Contractor's <span className="text-amber-400">All Risk (CAR)</span>
            </h2>
            <p className="text-amber-200 text-lg">Complete protection for construction projects from start to finish</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="max-w-5xl mx-auto mb-12">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10">
              <div className="flex items-start gap-6 mb-8">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <HardHat className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <p className="text-lg text-amber-50 leading-relaxed mb-4">
                    The Contractor shall assume <span className="text-amber-400 font-semibold">full responsibility for the Works from the time project construction commenced up to final acceptance</span> by the Procuring Entity and shall be held responsible for any damage or destruction of the Works except those occasioned by force majeure.
                  </p>
                  <p className="text-lg text-amber-100/80 leading-relaxed">
                    The Contractor shall be fully responsible for the safety, protection, security, and convenience of his personnel, third parties, and the public at large, as well as the Works, Equipment, installation, and the like to be affected by his construction work.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Section I - Material Damage */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-amber-500/20 rounded-lg">
                  <Building2 className="h-10 w-10 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-amber-400">Section I: Material Damage</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <Check className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-amber-100 font-semibold">Material damage to work under construction</p>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <Check className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-amber-100 font-semibold">Damage and loss to contractor's plant, machinery and equipment</p>
                  </div>
                </li>
              </ul>
            </Card>

            {/* Section II - Third Party Liability */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-amber-500/20 rounded-lg">
                  <Shield className="h-10 w-10 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-amber-400">Section II: Third Party Liability</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <Check className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-amber-100 font-semibold">Accidental loss or damage to third party property and/or bodily injury arising in connection with the contract work</p>
                  </div>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-amber-500/20 border border-amber-400 rounded-lg">
                <p className="text-sm text-amber-300">
                  <AlertCircle className="inline h-4 w-4 mr-2" />
                  The policy also provides coverage for the maintenance period
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Erection All Risk */}
      <section className="py-20 bg-gradient-to-br from-amber-900/20 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Erection <span className="text-amber-400">All Risk (EAR)</span>
            </h2>
            <p className="text-amber-200 text-lg">Specialized coverage for installation and erection of machinery and equipment</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="max-w-5xl mx-auto mb-12">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Wrench className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <p className="text-lg text-amber-50 leading-relaxed mb-4">
                    The Erection All Risk policy is specially designed to cover loss or damage to projects that involves <span className="text-amber-400 font-semibold">erection/installation of plant, machinery and equipment</span> ranging from erection of a single machine to a large power plant.
                  </p>
                  <p className="text-lg text-amber-100/80 leading-relaxed mb-4">
                    This is an "All Risk" policy covering various activities of erection/installation, testing and commissioning of plant and equipments (except specific exclusions as mentioned in the policy). It protects a contractor or employer against physical loss or damage to the contract works, construction plant and equipment or machinery.
                  </p>
                  <div className="p-4 bg-amber-500/10 border border-amber-400/50 rounded-lg">
                    <p className="text-amber-100">
                      The policy can be taken out in the <span className="text-amber-400 font-semibold">joint names of the contractor and the employer</span>. This policy enables the Contractor or Employer to comply with the insurance requirements of the Contract.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Section I - Material Damage */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-amber-500/20 rounded-lg">
                  <Cog className="h-10 w-10 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-amber-400">Section I: Material Damage</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <Check className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-amber-100 font-semibold">Material damage to erection work</p>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <Check className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-amber-100 font-semibold">Damage and loss to plant, machinery and equipment</p>
                  </div>
                </li>
              </ul>
            </Card>

            {/* Section II - Third Party Liability */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-amber-500/20 rounded-lg">
                  <Shield className="h-10 w-10 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-amber-400">Section II: Third Party Liability</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <Check className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-amber-100 font-semibold">Accidental loss or damage to third party property and/or bodily injury arising in connection with the erection work</p>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Machinery Breakdown & MBLOP */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Machinery <span className="text-amber-400">Breakdown Coverage</span>
            </h2>
            <p className="text-amber-200 text-lg">Protection for automated production plants and machinery</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Machinery Breakdown */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Cog className="h-12 w-12 text-amber-400" />
                </div>
                <h3 className="text-3xl font-bold text-amber-400">Machinery Breakdown</h3>
              </div>
              <p className="text-amber-100 mb-6 leading-relaxed">
                This policy is important for Insured who operates <span className="text-amber-400 font-semibold">fully automated production plants</span>. This cover is important as a single machine failure at a crucial time may have serious financial and economic consequences.
              </p>
              <div className="p-6 bg-amber-500/10 border border-amber-400/50 rounded-lg mb-6">
                <p className="text-amber-100 text-sm leading-relaxed">
                  This insurance provides cover for <span className="text-amber-400 font-semibold">sudden and unforeseen physical loss or damage</span> to the insured machinery whilst in operation from causes not specifically excluded.
                </p>
              </div>
              <div className="px-4 py-3 bg-amber-500/20 border border-amber-400 rounded-lg">
                <p className="text-sm text-amber-300">
                  <AlertCircle className="inline h-4 w-4 mr-2" />
                  Machinery will only be insured after successful completion of its performance acceptance test
                </p>
              </div>
            </Card>

            {/* MBLOP */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <TrendingUp className="h-12 w-12 text-amber-400" />
                </div>
                <h3 className="text-3xl font-bold text-amber-400">MBLOP</h3>
                <p className="text-amber-300 text-sm">(Machinery Breakdown Loss of Profit)</p>
              </div>
              <p className="text-amber-100 mb-6 leading-relaxed">
                The policy covers <span className="text-amber-400 font-semibold">loss of Gross Profit following an indemnifiable accident</span> (the cover usually follows that of the machinery breakdown policy) and is measured on the reduction in turnover compared to the same period in the last twelve months and applying the Rate of Gross Profit.
              </p>
              <div className="p-6 bg-amber-500/10 border border-amber-400/50 rounded-lg">
                <p className="text-amber-100 text-sm leading-relaxed">
                  Cover also extends to include <span className="text-amber-400 font-semibold">Additional Expenditure</span> reasonably incurred to minimise the loss of Gross Profit.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Boilers & Pressure Vessels */}
      <section className="py-20 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Boilers & <span className="text-amber-400">Pressure Vessels</span>
            </h2>
            <p className="text-amber-200 text-lg">Protection against explosion and collapse risks</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="max-w-5xl mx-auto mb-12">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Factory className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <p className="text-lg text-amber-50 leading-relaxed">
                    It is designed to cover <span className="text-amber-400 font-semibold">loss or damage as a result of explosion or collapse of boilers and other pressure vessels</span> caused by the force of internal steam or fluid pressure. Apart from damage to the boilers and pressure vessels, the policy also covers for damage to surrounding property and legal liability of the Insured for any death, bodily injury or damage to third party properties.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Section I */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500/20 rounded-full mb-4">
                  <span className="text-3xl font-bold text-amber-400">I</span>
                </div>
                <h3 className="text-xl font-bold text-amber-400">Property Damage</h3>
              </div>
              <p className="text-amber-100 text-center leading-relaxed">
                Damage (other than by fire) to the boiler or pressure vessel and to other property of the Insured.
              </p>
            </Card>

            {/* Section II */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500/20 rounded-full mb-4">
                  <span className="text-3xl font-bold text-amber-400">II</span>
                </div>
                <h3 className="text-xl font-bold text-amber-400">Third Party Property</h3>
              </div>
              <p className="text-amber-100 text-center leading-relaxed">
                Liability of the Insured at law for damage to property not belonging to the Insured.
              </p>
            </Card>

            {/* Section III */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500/20 rounded-full mb-4">
                  <span className="text-3xl font-bold text-amber-400">III</span>
                </div>
                <h3 className="text-xl font-bold text-amber-400">Bodily Injury Liability</h3>
              </div>
              <p className="text-amber-100 text-center leading-relaxed text-sm">
                Liability of the Insured at law on account of fatal or non-fatal injuries to a person other than the Insured's own employees or workmen or members of the Insured's family caused by and solely due to explosion or collapse.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to <span className="text-black">Protect Your Projects?</span>
          </h2>
          <p className="text-xl text-amber-50 mb-10 max-w-2xl mx-auto">
            Get comprehensive engineering insurance coverage today and safeguard your construction projects, machinery, and equipment.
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