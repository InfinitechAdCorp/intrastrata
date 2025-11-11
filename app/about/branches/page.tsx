import { MapPin, Phone, Printer } from "lucide-react"

export default function Branches() {
  const branches = [
    {
      name: "Head Office",
      address: "8/F 88 Corporate Center, Sedeno cor. Valero Sts., Salcedo Village, Makati City",
      phone: "8817-3031 to 34",
      fax: "8817-2193",
    },
    {
      name: "Cebu Branch",
      address: "301 Colon Devt. Corp. Osmena Blvd., Cebu City",
      phone: "(032) 255-8748 / (032) 255-8985",
      fax: "(032) 412-1815",
    },
    {
      name: "Dumaguete Branch",
      address: "89 Airport Road Piapi, Dumaguete City",
      phone: "(035) 522-4680",
      fax: "",
    },
    {
      name: "Iloilo Branch",
      address: "13 A Tanza Timawa, Zone II, Iloilo City",
      phone: "0998-551-9389",
      fax: "",
    },
    {
      name: "Cagayan de Oro Branch",
      address: "Blk. 18 Lot 6 Xavier Heights Subd. Upper Balulang, Cagayan de Oro City",
      phone: "0935-205-2120",
      fax: "",
    },
  ]

  return (
    <main className="min-h-screen">
      <section className="bg-gradient-to-r from-black via-slate-900 to-amber-900 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Branches</h1>
          <p className="text-xl text-amber-200/80">Conveniently located across the nation</p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-stone-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/background.jpg" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            {branches.map((branch, index) => (
              <div
                key={index}
                className="group relative bg-white p-8 md:p-10 border-l-4 border-amber-500 hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-0 h-1 bg-amber-500 group-hover:w-1/4 transition-all duration-300"></div>

                <h3 className="text-2xl md:text-3xl font-bold text-slate-950 mb-8">{branch.name}</h3>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <MapPin className="h-6 w-6 text-amber-600 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Address</p>
                      <p className="text-slate-700 mt-1">{branch.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Phone className="h-6 w-6 text-amber-600 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Phone</p>
                      <p className="text-slate-700 mt-1">{branch.phone}</p>
                    </div>
                  </div>

                  {branch.fax && (
                    <div className="flex gap-4">
                      <Printer className="h-6 w-6 text-amber-600 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Fax</p>
                        <p className="text-slate-700 mt-1">{branch.fax}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}