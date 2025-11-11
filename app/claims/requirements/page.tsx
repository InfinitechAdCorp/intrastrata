import { Car, Heart, Skull, Ship, Flame, Package, Shield, FileWarning } from "lucide-react"

export default function ClaimsRequirements() {
  return (
    <main className="min-h-screen">
      <section className="bg-gradient-to-r from-black via-slate-900 to-amber-900 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Claim Requirements</h1>
          <p className="text-xl text-amber-200/80">Complete documentation guide for filing insurance claims</p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Car Claim Requirements */}
          <div className="mb-16">
            <div className="bg-white p-8 border-l-4 border-amber-500 mb-6">
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3 text-slate-950">
                <Car className="h-8 w-8 text-amber-600" />
                Car Claim Requirements
              </h2>
            </div>

            <div className="bg-white p-8 border-l-4 border-amber-500 mb-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-slate-950 mb-4">Photo copy the following:</h3>
              <ul className="space-y-2">
                {[
                  "Unexpired Insurance Policy",
                  "Endorsement (if any)",
                  "Official Receipt",
                  "LTO Car Registration and Motor Vehicle Registration Receipt",
                  "Driver's License"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50 p-6 border-l-4 border-amber-500">
              <h4 className="font-bold text-slate-950 mb-3">Claims Reminder:</h4>
              {[
                "Claim may be subject for denial if damaged had been repaired without prior approval from Intrastrata.",
                "As stated in your policy, in case insured unit is wreck or non-operational, you are required to make arrangements for safekeeping of the insured unit to IntraStrata.",
                "For easy and instant filling of claims, we suggest that photocopy of all first five claims requirement stated above should have a copy in your car."
              ].map((note, i) => (
                <p key={i} className="text-sm text-slate-700 mb-2 last:mb-0">- {note}</p>
              ))}
            </div>
          </div>

          {/* Personal Accident Claims */}
          <div className="mb-16">
            <div className="bg-white p-8 border-l-4 border-red-500 mb-6">
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3 text-slate-950">
                <Heart className="h-8 w-8 text-red-600" />
                Personal Accident Claim
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 border-l-4 border-red-500 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-slate-950 mb-4">For Bodily Injury</h3>
                <ul className="space-y-2">
                  {[
                    "Police Report/accident investigation report/affidavit of loss of witness",
                    "Medical Certificate",
                    "Accident Receipts of medicines/hospital bills",
                    "Birth Certificate (if minor/incapacitated)",
                    "Certification from school/company (for Group Insurance)"
                  ].map((item, i) => (
                    <li key={i} className="text-sm flex gap-2 text-slate-700">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 border-l-4 border-red-500 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-slate-950 mb-4">For Medical Reimbursement Claim</h3>
                <ul className="space-y-2">
                  {[
                    "Charge slip/prescriptions/statement of Account",
                    "Official Receipts of medicines purchases related to accident will be reimbursed."
                  ].map((item, i) => (
                    <li key={i} className="text-sm flex gap-2 text-slate-700">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 border-l-4 border-slate-700 hover:shadow-md transition-shadow mb-6">
              <h3 className="text-lg font-bold text-slate-950 mb-4 flex items-center gap-2">
                <Skull className="h-6 w-6 text-slate-700" />
                For Death Claim
              </h3>
              <ul className="space-y-2">
                {[
                  "Police Report/accident investigation report/affidavit of loss of witness",
                  "Death Certificate",
                  "Funeral/Burial Receipts",
                  "Medical Certificate (if minor or single)",
                  "Marriage Certificate (if married)",
                  "Certificate from school/company (for Group Insurance)"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-slate-700 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 p-6 border-l-4 border-blue-500">
              <h4 className="font-bold text-slate-950 mb-3 flex items-center gap-2">
                <Ship className="h-5 w-5 text-blue-600" />
                Additional Requirements in case of Passenger Vessel Claim
              </h4>
              <ul className="space-y-2">
                {[
                  "Passenger Manifest",
                  "Sworn statement/Marine protest of the master of the vessel",
                  "MARINA Certificate of Inspection",
                  "Clearance from Philippine Coastguard (if applicable)",
                  "Other pertinent documents"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-blue-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Fire Claim Requirements */}
          <div className="mb-16">
            <div className="bg-white p-8 border-l-4 border-orange-500 mb-6">
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3 text-slate-950">
                <Flame className="h-8 w-8 text-orange-600" />
                Fire Claim Requirements
              </h2>
              <p className="text-slate-600 mt-2">Submit all claims requirement listed below to Intrastrata for the processing of your claim.</p>
            </div>

            <div className="bg-white p-6 border-l-4 border-orange-500 hover:shadow-md transition-shadow mb-6">
              <h3 className="text-lg font-bold text-slate-950 mb-4">General Requirements</h3>
              <ul className="space-y-2">
                {[
                  "Insurance Policy and its Official Receipt",
                  "Endorsement / attachments (if any)",
                  "Certification from Bureau of Fire Protection",
                  "Photographs",
                  "In the absence of CTC, submit Assured's Affidavit or Statement declaring nature of ownership of the property",
                  "Location of property",
                  "Extent of damage and salvage value",
                  "Value of property damaged or destroyed",
                  "Liens and encumbrances",
                  "Year the building was constructed and original construction cost (for building loss only)",
                  "Provide any information relative to the loss."
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-orange-500 font-bold">{String.fromCharCode(97 + i)}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 border-l-4 border-orange-500 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-slate-950 mb-4">Additional Requirements for Building Loss</h3>
                <ul className="space-y-2">
                  {[
                    "A builder's or architects estimate based on plan and bill of material showing the cost of placing the building or improvements in the same state or repair as before the fire.",
                    "Certified copy of the building permit",
                    "Certified copy of declaration of Real property",
                    "Copy of plan of the building or sketch prepared by an Engineer/Architect",
                    "Lease contract or agreement if the assured is not the lot owner",
                    "Certified lot title",
                    "If purchased, submit Deed of Sale"
                  ].map((item, i) => (
                    <li key={i} className="text-sm flex gap-2 text-slate-700">
                      <span className="text-orange-500 font-bold">{String.fromCharCode(97 + i)}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 border-l-4 border-orange-500 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-slate-950 mb-4">Contents / FFF / Machinery & Equipment Loss</h3>
                <ul className="space-y-2">
                  {[
                    "Contract of Lease or Agreement (if Assured is not the building owner)",
                    "A complete inventory of all the items contained in the insured premises showing the cost price of each and date acquired.",
                    "A detailed inventory or list of the articles damaged or destroyed showing the cost price of each and date acquired.",
                    "Records, purchase invoices, delivery receipts or any other proof of acquisition"
                  ].map((item, i) => (
                    <li key={i} className="text-sm flex gap-2 text-slate-700">
                      <span className="text-orange-500 font-bold">{String.fromCharCode(97 + i)}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-md font-bold text-slate-950 mt-6 mb-3">If property is owned by the company or corporation:</h4>
                <ul className="space-y-2">
                  {[
                    "Mayor's Permit/Business License/Certificate of Registration of Business Name",
                    "Certified copies of Income Tax Returns for the last two (2) years and accompanying Financial Statements filed with BIR, in case of total loss."
                  ].map((item, i) => (
                    <li key={i} className="text-sm flex gap-2 text-slate-700">
                      <span className="text-orange-500 font-bold">{String.fromCharCode(97 + i)}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 border-l-4 border-orange-500 hover:shadow-md transition-shadow mb-6">
              <h3 className="text-lg font-bold text-slate-950 mb-4">Stock-In-Trade</h3>
              <p className="text-sm text-slate-700 mb-3">{String.fromCharCode(97)}. Mayor's Permit/Business License/Certificate of Registration of Business Name</p>
              
              <h4 className="text-md font-bold text-slate-950 mb-3 mt-4">In Case of Total Loss</h4>
              <ul className="space-y-2">
                {[
                  "Certified copies of Income Tax Returns for the last two (2) years with accompanying Financial Statements filed in BIR",
                  "Purchase and sales invoices/Delivery Receipts or vouchers or Official Receipts (Purchase and Sales) / Purchase and sales journal and other business records.",
                  "In the absence of invoices, submit supplier's certificate of itemized sales and deliveries",
                  "Latest inventory of merchandise submitted to BIR prior to the loss",
                  "Other Pertinent documents relative to the business"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-orange-500 font-bold">{String.fromCharCode(97 + i)}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h4 className="text-md font-bold text-slate-950 mb-3 mt-4">In case of Partial Loss</h4>
              <ul className="space-y-2">
                {[
                  "Certified copies of Income Tax Returns for the last two (2) years with accompanying Financial Statements filed in BIR",
                  "Purchase and sales invoices/Delivery Receipts or vouchers or Official Receipts (Purchase and Sales) / Purchase and sales journal and other business records.",
                  "Complete inventory or list of all the damage items contained in the Insured premises showing the cost price of each, extent of loss,and salvage value if any.",
                  "Other pertinent document relative to the business"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-orange-500 font-bold">{String.fromCharCode(97 + i)}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-orange-50 p-6 border-l-4 border-orange-500">
              <h4 className="font-bold text-slate-950 mb-3">*Very Important Reminders</h4>
              {[
                "If you have other insurance from other companies covering the same properties with claim (especially stocks-in-trade, good in process and inventories), immediately notify Intrastra Assurance Corporation.",
                "If there be any alteration, changes or modifications in the occupancy and construction of the insured property, please notify Intrastra Assurance Corporation immediately"
              ].map((note, i) => (
                <p key={i} className="text-sm text-slate-700 mb-2 last:mb-0">{String.fromCharCode(97 + i)}. {note}</p>
              ))}
            </div>
          </div>

          {/* Marine Claim Requirements */}
          <div className="mb-16">
            <div className="bg-white p-8 border-l-4 border-blue-500 mb-6">
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3 text-slate-950">
                <Package className="h-8 w-8 text-blue-600" />
                Marine Claim Requirements
              </h2>
            </div>

            <div className="bg-white p-6 border-l-4 border-blue-500 hover:shadow-md transition-shadow mb-6">
              <h3 className="text-lg font-bold text-slate-950 mb-4">General Requirement for In-land Marine Claim</h3>
              <ul className="space-y-2">
                {[
                  "Insurance Policy",
                  "Official Receipt of Premium Payment",
                  "Endorsements / Attachments (if any)",
                  "Police Report / Accident Investigation Report",
                  "Assured's Affidavit of Loss declaring the following: Nature of Business Assured, Supplier and Consignee of the cargo involved, Circumstances of the loss, Total value of the cargo/shipment, Estimated damage/loss and salvage values, Any other information relative to the loss",
                  "Non-Waiver Agreement - notarized",
                  "Photographs of the involved vehicle and cargo"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-blue-500 font-bold">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h4 className="text-md font-bold text-slate-950 mb-3 mt-6">Additional Requirements</h4>
              <ul className="space-y-2">
                {[
                  "Driver's Affidavit",
                  "Driver's License and Official Receipt",
                  "Certificate of Registration and Official Receipt of the Vehicle",
                  "Stencils of Motor and Chassis Number/Claim Memo/Breakage or Loss or Damage Report/Certificate of Short or Non-Delivery/Receiving Report",
                  "Delivery Receipts/Invoices/Bill of Lading/Shipping Memo/Way Bill",
                  "Other Pertinent Documents"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-blue-500 font-bold">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 border-l-4 border-blue-500 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-slate-950 mb-4">General Requirements for Marine Cargo Claim</h3>
              <ul className="space-y-2 mb-4">
                {[
                  "Insurance Policy",
                  "Endorsement/Attachments (if any)",
                  "Official Receipt of Premium Payment",
                  "Photograph of Cargo"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-blue-500 font-bold">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h4 className="text-md font-bold text-slate-950 mb-3 mt-6">Specific Requirements</h4>
              <ul className="space-y-2">
                {[
                  "Bill of Lading/Coasting Manifests/Shipping Memo",
                  "Packing List",
                  "Proforma Invoice/Commercial Invoice",
                  "List of Bad Order Cargoes on Board Vessel/Tally Sheet/Turn Over and Bad Order Survey Certificates or Reports/Out turn of Discharge from the vessel or Discharge Certificate/ Certificate of Non- Delivery/ Receiving Report",
                  "Broker's/Hauler's Delivery Receipts",
                  "Master's Marine Protest (if possible)",
                  "Formal Claim to Forwarder/Broker/Shipping Company",
                  "Reply of Forwarder/Broker/Shipping Company (if applicable)",
                  "Other pertinent documents"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-blue-500 font-bold">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bond Claim Requirements */}
          <div className="mb-16">
            <div className="bg-white p-8 border-l-4 border-green-500 mb-6">
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3 text-slate-950">
                <Shield className="h-8 w-8 text-green-600" />
                Bond Claim Requirements
              </h2>
            </div>

            <div className="bg-white p-6 border-l-4 border-green-500 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-slate-950 mb-4">General Requirements for Bond Claims</h3>
              <ul className="space-y-2">
                {[
                  "Original and/or Photocopy of the Bond Policy",
                  "Photocopy of Endorsement and other attachments (if any)",
                  "Photocopy of Contract (if necessary)",
                  "Photocopy of Court Order/Formal Complaint",
                  "Proof of Loss"
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-green-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Miscellaneous Claim Requirements */}
          <div className="mb-16">
            <div className="bg-white p-8 border-l-4 border-purple-500 mb-6">
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3 text-slate-950">
                <FileWarning className="h-8 w-8 text-purple-600" />
                Miscellaneous Claim Requirements
              </h2>
            </div>

            <div className="bg-white p-6 border-l-4 border-purple-500 hover:shadow-md transition-shadow">
              <ul className="space-y-2">
                {[
                  "Police report / accident investigation report",
                  "Assured's/Operations Manager's Affidavit of Loss, declaring the following: Nature and ownership of assured's business, Circumstances of loss, Actual value of the money/securities taken/loss, Any other information relative to the loss",
                  "Non-waiver Agreement",
                  "Business permit",
                  "Sworn statement or Affidavit of at least two (2) of Assured's personnel",
                  "Vouchers/deposit slips/cash counts/daily sales record or other documents showing the actual amount lost/taken by the alleged robbers."
                ].map((item, i) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-700">
                    <span className="text-purple-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
   
        </div>
      </section>
    </main>
  )
}