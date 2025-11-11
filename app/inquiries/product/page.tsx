"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, User, MessageSquare, Shield, Loader2 } from 'lucide-react'

export default function ProductInquiry() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    product: '',
    message: ''
  })
  
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [apiError, setApiError] = useState('')

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string) => {
    const digitsOnly = phone.replace(/\D/g, '')
    return digitsOnly.length === 11
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (apiError) setApiError('')
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length > 11) value = value.slice(0, 11)
    setFormData(prev => ({ ...prev, phone: value }))
    
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: '' }))
    }
    if (apiError) setApiError('')
  }

  const handleSubmit = async () => {
    setApiError('')
    const newErrors: Record<string, string> = {}

    // Validate all fields
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Phone number must be exactly 11 digits'
    }
    
    if (!formData.product) newErrors.product = 'Please select a product'
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Submit to API
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit inquiry')
      }

      // Redirect to the slug URL
      if (data.data && data.data.slug) {
        router.push(`/inquiries/${data.data.slug}`)
      } else {
        throw new Error('No slug received from server')
      }
      
    } catch (error) {
      console.error('Submission error:', error)
      setApiError(error instanceof Error ? error.message : 'An error occurred. Please try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-600/20 px-3 py-1 rounded-full mb-3 border border-amber-600/30">
              <Shield className="w-3 h-3 text-amber-400" />
              <span className="text-xs text-amber-200">Get Protected Today</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight">
              Request Your Free <span className="text-amber-400">Insurance Quote</span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Connect with our insurance experts and find the perfect coverage for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-6 shadow-2xl border-0 bg-white/80 backdrop-blur">
            <div className="mb-4">
              <h2 className="text-2xl font-bold mb-2 text-slate-900">Tell Us About Your Needs</h2>
              <p className="text-sm text-slate-600">Fill out the form below and we'll get back to you shortly</p>
            </div>

            {apiError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{apiError}</p>
              </div>
            )}

            <div className="space-y-4">
              {/* Name Fields */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold mb-1 text-slate-700">
                    <User className="w-3 h-3 text-amber-600" />
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                      errors.firstName 
                        ? 'border-red-300 focus:ring-red-500' 
                        : 'border-slate-200 focus:ring-amber-500'
                    }`}
                    placeholder="John"
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                  )}
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold mb-1 text-slate-700">
                    <User className="w-3 h-3 text-amber-600" />
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                      errors.lastName 
                        ? 'border-red-300 focus:ring-red-500' 
                        : 'border-slate-200 focus:ring-amber-500'
                    }`}
                    placeholder="Doe"
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold mb-1 text-slate-700">
                  <Mail className="w-3 h-3 text-amber-600" />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                    errors.email 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-slate-200 focus:ring-amber-500'
                  }`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold mb-1 text-slate-700">
                  <Phone className="w-3 h-3 text-amber-600" />
                  Phone Number (11 digits) *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                    errors.phone 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-slate-200 focus:ring-amber-500'
                  }`}
                  placeholder="09123456789"
                />
                <p className="text-xs text-slate-500 mt-1">
                  {formData.phone.length}/11 digits
                </p>
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Product Selection */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold mb-1 text-slate-700">
                  <Shield className="w-3 h-3 text-amber-600" />
                  Product Interest *
                </label>
                <select 
                  name="product"
                  value={formData.product}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                    errors.product 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-slate-200 focus:ring-amber-500'
                  }`}
                >
                  <option value="">Select a product</option>
                  <option value="motorcar">Motorcar Insurance</option>
                  <option value="fire">Fire Insurance</option>
                  <option value="marine">Marine Insurance</option>
                  <option value="engineering">Engineering Insurance</option>
                  <option value="casualty">Casualty Insurance</option>
                  <option value="bonds">Bonds</option>
                </select>
                {errors.product && (
                  <p className="text-red-500 text-xs mt-1">{errors.product}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold mb-1 text-slate-700">
                  <MessageSquare className="w-3 h-3 text-amber-600" />
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all resize-none text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                    errors.message 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-slate-200 focus:ring-amber-500'
                  }`}
                  placeholder="Tell us about your insurance needs..."
                  rows={3}
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white py-4 text-base font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Inquiry'
                )}
              </Button>

              <p className="text-xs text-slate-500 text-center">
                By submitting this form, you agree to be contacted by our team regarding your inquiry.
              </p>
            </div>
          </Card>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Shield className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-1 text-xs">Secure</h3>
              <p className="text-xs text-slate-600">Protected info</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-1 text-xs">Quick Reply</h3>
              <p className="text-xs text-slate-600">Within 24 hours</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <User className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-1 text-xs">Expert Advice</h3>
              <p className="text-xs text-slate-600">Personalized</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}