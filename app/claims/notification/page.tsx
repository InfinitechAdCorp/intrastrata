"use client"
import { useState } from "react"
import { FileText, Send, AlertCircle } from "lucide-react"

export default function ClaimsNotification() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    coverageType: "",
    servicingBranch: "",
    claimFilingDate: "",
    dateLoss: "",
    policyNumber: "",
    emailAddress: "",
    contactNumber: "",
    remarks: ""
  })

  const [submitted, setSubmitted] = useState(false)

  const coverageTypes = [
    "Motor",
    "Fire",
    "Personal Accident",
    "Marine",
    "Bond",
    "Miscellaneous"
  ]

  const branches = [
    "Head Office",
    "Bacolod",
    "Cebu",
    "Davao",
    "IloIlo",
    "Dumaguete"
  ]

  const handleChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault()
    const requiredFields = ['firstName', 'lastName', 'coverageType', 'servicingBranch', 'claimFilingDate', 'dateLoss', 'policyNumber', 'emailAddress', 'contactNumber'] as const
    const isValid = requiredFields.every(field => formData[field as keyof typeof formData])
    
    if (isValid) {
      setSubmitted(true)
      console.log("Form submitted:", formData)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          firstName: "",
          lastName: "",
          coverageType: "",
          servicingBranch: "",
          claimFilingDate: "",
          dateLoss: "",
          policyNumber: "",
          emailAddress: "",
          contactNumber: "",
          remarks: ""
        })
      }, 3000)
    }
  }

  return (
    <main className="min-h-screen bg-stone-50">
      <section className="bg-gradient-to-r from-black via-slate-900 to-amber-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Claims Notification</h1>
          <p className="text-lg text-amber-200/80">Notify us about your insurance claim</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-amber-50 p-4 border-l-4 border-amber-500 mb-6">
            <div className="flex gap-2">
              <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-slate-700">
                  Please submit this form as soon as possible after the incident. For emergency assistance, call: <span className="font-bold text-amber-600">1-800-INTRASTRATA</span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 border-l-4 border-amber-500 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="h-7 w-7 text-amber-600" />
              <h2 className="text-2xl font-bold text-slate-950">Submit Claim Notification</h2>
            </div>

            {submitted ? (
              <div className="bg-green-50 border-l-4 border-green-500 p-6 text-center">
                <div className="text-green-600 mb-3">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-950 mb-2">Claim Notification Submitted Successfully!</h3>
                <p className="text-slate-700">We will contact you shortly regarding your claim.</p>
              </div>
            ) : (
              <div>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900 placeholder:text-slate-400"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-950 mb-1">Select Type of Coverage</label>
                    <select
                      name="coverageType"
                      value={formData.coverageType}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900"
                    >
                      <option value="">Select One</option>
                      {coverageTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-950 mb-1">Servicing Branch</label>
                    <select
                      name="servicingBranch"
                      value={formData.servicingBranch}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900"
                    >
                      <option value="">Select Branch</option>
                      {branches.map((branch) => (
                        <option key={branch} value={branch}>{branch}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-950 mb-1">Claim Filing Date</label>
                    <input
                      type="date"
                      name="claimFilingDate"
                      value={formData.claimFilingDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-950 mb-1">Date Loss</label>
                    <input
                      type="date"
                      name="dateLoss"
                      value={formData.dateLoss}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="policyNumber"
                    placeholder="Policy Number"
                    value={formData.policyNumber}
                    onChange={handleChange}
                    className="px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900 placeholder:text-slate-400"
                  />
                  <input
                    type="email"
                    name="emailAddress"
                    placeholder="Email Address"
                    value={formData.emailAddress}
                    onChange={handleChange}
                    className="px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div className="mb-4">
                  <input
                    type="tel"
                    name="contactNumber"
                    placeholder="Contact Number"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div className="mb-4">
                  <textarea
                    name="remarks"
                    placeholder="Remarks"
                    value={formData.remarks}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2.5 border-2 border-stone-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors bg-white text-slate-900 placeholder:text-slate-400 resize-none"
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <Send className="h-5 w-5" />
                  SEND MESSAGE
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 border-l-4 border-amber-500">
              <h3 className="font-bold text-slate-950 mb-2 text-sm">What Happens Next?</h3>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li className="flex gap-2">
                  <span className="text-amber-500 font-bold">1.</span>
                  <span>Receipt acknowledgment within 24 hours</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-500 font-bold">2.</span>
                  <span>Claims adjuster assignment</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-500 font-bold">3.</span>
                  <span>Document submission instructions</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-500 font-bold">4.</span>
                  <span>Inspection scheduling if needed</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-4 border-l-4 border-amber-500">
              <h3 className="font-bold text-slate-950 mb-2 text-sm">Emergency Hotline</h3>
              <p className="text-amber-600 font-bold text-lg mb-3">1-800-INTRASTRATA</p>
              <p className="text-xs text-slate-600">Available 24/7 for urgent assistance</p>
            </div>

            <div className="bg-white p-4 border-l-4 border-amber-500">
              <h3 className="font-bold text-slate-950 mb-2 text-sm">Contact Information</h3>
              <div className="space-y-2 text-xs text-slate-700">
                <div>
                  <p className="font-semibold text-slate-950">Email</p>
                  <p>claims@intrastrata.com</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-950">Office Hours</p>
                  <p>Mon-Fri: 8:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}