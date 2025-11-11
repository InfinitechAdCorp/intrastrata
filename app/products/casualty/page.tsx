import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Users, GraduationCap, Plane, Shield, Banknote, Lock, AlertCircle, Building2, ArrowRight } from "lucide-react"

export default function Casualty() {
  return (
    <main className="min-h-screen bg-slate-900">
      {/* Hero Section with Background Image */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat text-white py-32 md:py-40"
        style={{ backgroundImage: "url(/casualty.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-800/65 to-amber-900/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-500 rounded-full mb-6">
              <span className="text-amber-400 font-semibold">Comprehensive Liability Protection</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Casualty <span className="text-amber-400">Insurance</span>
            </h1>
            <p className="text-xl md:text-2xl text-amber-100 mb-8">
              Protection against accidents, liabilities, and financial losses for individuals and businesses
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

      {/* Personal Accident Insurance */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Personal <span className="text-amber-400">Accident Insurance</span>
            </h2>
            <p className="text-amber-200 text-lg">Monetary compensation for accidental death or bodily injury</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="max-w-5xl mx-auto mb-12">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Users className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <p className="text-lg text-amber-50 leading-relaxed">
                    This particular type of insurance provides <span className="text-amber-400 font-semibold">monetary compensation</span> in the manner and to the extent so agreed upon the occurrence or in the event of <span className="text-amber-400 font-semibold">death or bodily injury arising from accidental, violent, external and visible means</span>.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Student Personal Accident */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 hover:border-amber-400 transition-all group">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl group-hover:bg-amber-500/30 transition-all flex-shrink-0">
                  <GraduationCap className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-4 text-amber-400">Student Personal Accident</h3>
                  <p className="text-amber-100 mb-4 leading-relaxed">
                    Coverage for all bonafide students of Public, Parochial or Private Schools (Elementary, High School and College levels). Also includes students of vocational and technical schools.
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span className="text-amber-100 text-sm">Elementary, High School, and College students</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span className="text-amber-100 text-sm">Vocational and technical school students</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span className="text-amber-100 text-sm">Faculty members, employees and staff</span>
                    </div>
                  </div>
                  <div className="p-4 bg-amber-500/20 border border-amber-400 rounded-lg">
                    <p className="text-sm text-amber-300">
                      <AlertCircle className="inline h-4 w-4 mr-2" />
                      On a case to case arrangement and depending on the volume, <strong>free insurance coverage</strong> shall be extended to faculty members with the same amount as students
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Travel Accident */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10 hover:border-amber-400 transition-all group">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-xl group-hover:bg-amber-500/30 transition-all flex-shrink-0">
                  <Plane className="h-12 w-12 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-4 text-amber-400">Travel Accident Plan</h3>
                  <p className="text-amber-100 mb-4 leading-relaxed">
                    The policy covers against loss resulting directly and independently of all other causes from bodily injury caused by accident <span className="text-amber-400 font-semibold">24-hours a day, anywhere in the world</span>.
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span className="text-amber-100 text-sm">Coverage while riding as passenger on public or private conveyance</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span className="text-amber-100 text-sm">24/7 protection during travel</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span className="text-amber-100 text-sm">Worldwide coverage</span>
                    </div>
                  </div>
                  <div className="p-4 bg-amber-500/20 border border-amber-400 rounded-lg">
                    <p className="text-sm text-amber-300 leading-relaxed">
                      <strong>Flying Coverage:</strong> Limited to riding solely as a fare-paying passenger, not as operator or crew member, in boarding or alighting from certified aircraft provided by commercial airline on regular, scheduled, non-scheduled, special or chartered flights operated by properly certified pilots between duly established and maintained airports
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Comprehensive General Liability */}
      <section className="py-20 bg-gradient-to-br from-amber-900/20 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Comprehensive General Liability <span className="text-amber-400">(CGL)</span>
            </h2>
            <p className="text-amber-200 text-lg">Essential protection against legal liabilities</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Coverage A */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Users className="h-10 w-10 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-amber-400">Coverage A</h3>
                  <p className="text-amber-300 text-sm">Bodily Injury Liabilities</p>
                </div>
              </div>
              <p className="text-amber-100 leading-relaxed">
                This covers the insured against the <span className="text-amber-400 font-semibold">legal liabilities</span> he incurs for damage (including death) to other persons caused by accident and arising out of any of the hazards insured against.
              </p>
            </Card>

            {/* Coverage B */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Building2 className="h-10 w-10 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-amber-400">Coverage B</h3>
                  <p className="text-amber-300 text-sm">Property Damage Liability</p>
                </div>
              </div>
              <p className="text-amber-100 leading-relaxed">
                This covers the insured against the <span className="text-amber-400 font-semibold">legal liabilities</span> he incurs for damage to other's property including its loss of use caused by accident and arising out of any of the hazards insured against.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Fidelity Guarantee & MSP */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Financial <span className="text-amber-400">Protection</span>
            </h2>
            <p className="text-amber-200 text-lg">Safeguard your business against financial losses</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Fidelity Guarantee */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Lock className="h-12 w-12 text-amber-400" />
                </div>
                <h3 className="text-3xl font-bold text-amber-400">Fidelity Guarantee Insurance</h3>
              </div>
              <p className="text-amber-100 mb-6 leading-relaxed">
                Provides indemnity for <span className="text-amber-400 font-semibold">direct financial losses</span> as a result of fraudulent or dishonest acts of an insured employee whilst acting in his designated capacity during the period covered subject to the limits set forth in the policy.
              </p>
              <div className="p-6 bg-amber-500/10 border border-amber-400/50 rounded-lg">
                <h4 className="text-lg font-semibold text-amber-300 mb-3">Protects Against:</h4>
                <ul className="space-y-2 text-sm text-amber-100">
                  <li className="flex gap-2">
                    <span className="text-amber-400">•</span>
                    <span>Employee fraud and dishonesty</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-amber-400">•</span>
                    <span>Embezzlement and theft</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-amber-400">•</span>
                    <span>Financial misconduct</span>
                  </li>
                </ul>
              </div>
            </Card>

            {/* Money, Securities & Payroll */}
            <Card className="p-10 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-amber-500/20 rounded-xl">
                  <Banknote className="h-12 w-12 text-amber-400" />
                </div>
                <h3 className="text-3xl font-bold text-amber-400">MSP Insurance</h3>
              </div>
              <p className="text-amber-300 text-sm mb-4">(Money, Securities & Payroll)</p>
              <p className="text-amber-100 mb-6 leading-relaxed">
                Provides protection to business establishments against <span className="text-amber-400 font-semibold">loss of their money, securities, and payroll</span> whether these are in or out of the premises. It provides a practical and effective answer to some of the problems of business establishments.
              </p>
              <div className="p-6 bg-amber-500/10 border border-amber-400/50 rounded-lg">
                <h4 className="text-lg font-semibold text-amber-300 mb-3">Coverage Includes:</h4>
                <ul className="space-y-2 text-sm text-amber-100">
                  <li className="flex gap-2">
                    <Shield className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Robberies at business premises</span>
                  </li>
                  <li className="flex gap-2">
                    <Shield className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Messengers, collectors, and carriers held up</span>
                  </li>
                  <li className="flex gap-2">
                    <Shield className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Money and securities destroyed by fire</span>
                  </li>
                  <li className="flex gap-2">
                    <Shield className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Payroll trucks being hijacked</span>
                  </li>
                </ul>
              </div>
              <div className="mt-4 px-4 py-3 bg-amber-500/20 border border-amber-400 rounded-lg">
                <p className="text-sm text-amber-300">
                  <strong>Ideal for:</strong> Banks, offices, department stores, retail establishments, and any business handling cash
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Who Needs This Section */}
      <section className="py-20 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Who Needs <span className="text-amber-400">Casualty Insurance?</span>
            </h2>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Educational Institutions", 
                desc: "Schools, colleges, universities protecting students and faculty",
                items: ["Student coverage", "Faculty protection", "Campus liability"]
              },
              { 
                title: "Business Establishments", 
                desc: "Offices, banks, retail stores handling money and employees",
                items: ["Employee fidelity", "Cash protection", "General liability"]
              },
              { 
                title: "Individuals & Travelers", 
                desc: "Personal accident protection for daily life and travel",
                items: ["Travel coverage", "Daily activities", "Worldwide protection"]
              },
            ].map((item, i) => (
              <Card key={i} className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20">
                <h3 className="text-2xl font-bold mb-3 text-amber-400">{item.title}</h3>
                <p className="text-amber-100 mb-6">{item.desc}</p>
                <ul className="space-y-2">
                  {item.items.map((subitem, j) => (
                    <li key={j} className="flex gap-2 items-center text-sm text-amber-100/80">
                      <Check className="h-4 w-4 text-amber-400 flex-shrink-0" />
                      <span>{subitem}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to <span className="text-black">Protect What Matters?</span>
          </h2>
          <p className="text-xl text-amber-50 mb-10 max-w-2xl mx-auto">
            Get comprehensive casualty insurance coverage today and safeguard against unexpected accidents and liabilities.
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