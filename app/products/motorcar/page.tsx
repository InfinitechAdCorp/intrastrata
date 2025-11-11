import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Car, Shield, Users, Truck, AlertCircle, FileText, ArrowRight, Award, Zap } from "lucide-react"
import Link from "next/link"
export default function Motorcar() {
  return (
    <main className="min-h-screen bg-slate-900">
      {/* Hero Section with Background Image */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat text-white py-32 md:py-40"
        style={{ backgroundImage: "url(/motorcar.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-800/90 to-amber-900/85"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-500 rounded-full mb-6">
              <span className="text-amber-400 font-semibold">Complete Vehicle Protection</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Motorcar <span className="text-amber-400">Insurance</span>
            </h1>
            <p className="text-xl md:text-2xl text-amber-100 mb-8">
              Comprehensive protection against loss, damage, and liability for your motor vehicle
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

      {/* What is Motorcar Insurance - Dark Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                What is <span className="text-amber-400">Motorcar Insurance?</span>
              </h2>
              <div className="h-1 w-24 bg-amber-500 mx-auto mb-8"></div>
            </div>
            <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10">
              <p className="text-lg md:text-xl text-amber-50 leading-relaxed mb-6">
                Motorcar insurance is an insurance against <span className="text-amber-400 font-semibold">loss, damage and/or liability</span> incurred by the Insured resulting from accidents arising from the ownership and operation of motor vehicles.
              </p>
              <p className="text-lg text-amber-100/80 leading-relaxed">
                A Motor Vehicle is any vehicle propelled by any power other than muscular power, using the public highways, used mainly for the purpose of transporting people and cargo from one place to another.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Vehicle Classifications - Amber Accent Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900/20 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Vehicle <span className="text-amber-400">Classifications</span>
            </h2>
            <p className="text-amber-200 text-lg">We cover all types of motor vehicles</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Private Car */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-amber-500/10 rounded-xl group-hover:bg-amber-500/20 transition-all">
                  <Car className="h-10 w-10 text-amber-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-amber-400">Private Car</h3>
                  <p className="text-amber-100 leading-relaxed">
                    Vehicles of "private type" (sedan, coupe, liftback, etc.) used for social, domestic and pleasure purposes, as well as business or professional purposes including carriage of goods. Includes vehicles used by employees for such purposes.
                  </p>
                  <div className="mt-4 px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg inline-block">
                    <p className="text-sm text-red-300">
                      <AlertCircle className="inline h-4 w-4 mr-1" />
                      Excludes cars hired out to other parties for a fee
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Commercial Vehicle */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-amber-500/10 rounded-xl group-hover:bg-amber-500/20 transition-all">
                  <Truck className="h-10 w-10 text-amber-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-amber-400">Commercial Vehicle</h3>
                  <p className="text-amber-100 leading-relaxed">
                    Vehicles used mainly for commercial (business) purposes such as those transporting goods or products from one place to another. Examples include cargo trucks, pick-ups, and vans.
                  </p>
                  <div className="mt-4 px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg inline-block">
                    <p className="text-sm text-red-300">
                      <AlertCircle className="inline h-4 w-4 mr-1" />
                      Does not include passenger transport for compensation
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Motorcycle */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-amber-500/10 rounded-xl group-hover:bg-amber-500/20 transition-all">
                  <svg className="h-10 w-10 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-amber-400">Motorcycle</h3>
                  <p className="text-amber-100 leading-relaxed">
                    A two-wheeled automobile vehicle having one or two saddles. Provides essential coverage for personal motorcycle owners.
                  </p>
                  <div className="mt-4 px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg inline-block">
                    <p className="text-sm text-red-300">
                      <AlertCircle className="inline h-4 w-4 mr-1" />
                      Excludes those transporting passengers for compensation
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* LTO Vehicle */}
            <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500 hover:border-amber-400 transition-all hover:shadow-2xl hover:shadow-amber-500/20 group">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-amber-500/10 rounded-xl group-hover:bg-amber-500/20 transition-all">
                  <Users className="h-10 w-10 text-amber-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-amber-400">LTO Vehicle</h3>
                  <p className="text-amber-100 leading-relaxed">
                    Motor vehicles used to transport passengers for a fee or compensation. Includes public buses, taxis, tricycles, rent-a-cars, school buses, and tourist buses.
                  </p>
                  <div className="mt-4 px-4 py-2 bg-amber-500/20 border border-amber-500/50 rounded-lg inline-block">
                    <p className="text-sm text-amber-300">
                      <FileText className="inline h-4 w-4 mr-1" />
                      Requires additional CPLL Insurance
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Coverage Types - Split Dark Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Coverage <span className="text-amber-400">Available</span>
            </h2>
            <p className="text-amber-200 text-lg">Choose from compulsory and voluntary coverage options</p>
            <div className="h-1 w-24 bg-amber-500 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Compulsory Coverage */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Shield className="h-8 w-8 text-red-400" />
                <h3 className="text-3xl font-bold text-red-400">Compulsory Coverage</h3>
              </div>
              <p className="text-amber-100 mb-6 text-lg">
                Required by law for vehicle registration. You cannot register your vehicle without these coverages.
              </p>
              
              <Card className="p-8 mb-6 bg-gradient-to-br from-red-950/50 to-slate-900 border-2 border-red-500 shadow-xl shadow-red-500/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-500/20 rounded-lg">
                    <Shield className="h-8 w-8 text-red-400" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold mb-2 text-red-400">CTPL Insurance</h4>
                    <p className="text-lg text-amber-100 mb-2">Compulsory Third Party Liability Insurance</p>
                    <div className="px-4 py-2 bg-red-500/20 border border-red-400 rounded-lg inline-block">
                      <p className="text-sm text-red-300 font-semibold">
                        ✓ Required for ALL vehicles
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-red-950/50 to-slate-900 border-2 border-red-500 shadow-xl shadow-red-500/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-500/20 rounded-lg">
                    <Users className="h-8 w-8 text-red-400" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold mb-2 text-red-400">CPLL Insurance</h4>
                    <p className="text-lg text-amber-100 mb-2">Compulsory Passenger Legal Liability Insurance</p>
                    <div className="px-4 py-2 bg-red-500/20 border border-red-400 rounded-lg inline-block">
                      <p className="text-sm text-red-300 font-semibold">
                        ✓ Required for LTO vehicles ONLY
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Voluntary Coverage */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Check className="h-8 w-8 text-amber-400" />
                <h3 className="text-3xl font-bold text-amber-400">Voluntary Coverage</h3>
              </div>
              <p className="text-amber-100 mb-6 text-lg">
                Additional protection options to enhance your coverage beyond the legal requirements.
              </p>
              
              <Card className="p-8 bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500 shadow-xl shadow-amber-500/10">
                <ul className="space-y-5">
                  {[
                    { name: "Own Damage Coverage (OD)", desc: "Protection for your vehicle's physical damage" },
                    { name: "Third-Party Liability (TPL)", desc: "Extended liability coverage beyond CTPL" },
                    { name: "Personal Accident Coverage (PAC)", desc: "Coverage for driver and passenger injuries" },
                    { name: "Theft Coverage", desc: "Protection against vehicle theft and robbery" },
                    { name: "Natural Calamity Coverage", desc: "Protection from floods, typhoons, earthquakes" },
                    { name: "24/7 Roadside Assistance", desc: "Emergency support whenever you need it" },
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start group">
                      <Check className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-amber-300 font-semibold text-lg">{item.name}</p>
                        <p className="text-amber-100/70 text-sm">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

    

      {/* CTA Section - Dark with Contrast */}
     <section className="py-20 bg-gradient-to-br from-black via-slate-900 to-slate-800">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
      Ready to <span className="text-amber-400">Protect Your Vehicle?</span>
    </h2>
    <p className="text-xl text-amber-200 mb-10 max-w-2xl mx-auto">
      Get a personalized quote today and drive with confidence knowing you're fully protected by industry experts.
    </p>

    <Link href="/inquiries/product">
      <Button size="lg" className="bg-gradient-to-r from-amber-500 to-amber-600 text-black hover:from-amber-400 hover:to-amber-500 px-10 py-7 text-lg font-bold shadow-xl shadow-amber-500/30">
        Get a Quote Now
        <ArrowRight className="ml-2 h-6 w-6" />
      </Button>
    </Link>
  </div>
</section>

    </main>
  )
}

