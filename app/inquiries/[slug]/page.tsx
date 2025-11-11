"use client"

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, User, MessageSquare, Shield, Loader2, ArrowLeft, Calendar } from 'lucide-react'

interface Inquiry {
  id: number;
  slug: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  product: string;
  message: string;
  created_at: string;
}

export default function InquiryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string

  const [inquiry, setInquiry] = useState<Inquiry | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchInquiry = async () => {
      if (!slug) {
        setError('No slug provided')
        setLoading(false)
        return
      }

      try {
        console.log('=== Frontend Fetch Debug ===')
        console.log('Slug from params:', slug)
        console.log('Fetching from:', `/api/inquiries/${slug}`)

        const response = await fetch(`/api/inquiries/${slug}`, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
          cache: 'no-store',
        })

        console.log('Response status:', response.status)
        console.log('Response headers:', Object.fromEntries(response.headers.entries()))

        // Get the raw text first
        const text = await response.text()
        console.log('Raw response:', text)

        if (!text) {
          throw new Error('Empty response from server')
        }

        let data
        try {
          data = JSON.parse(text)
        } catch (parseError) {
          console.error('JSON parse error:', parseError)
          throw new Error('Invalid response format from server')
        }

        console.log('Parsed data:', data)

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch inquiry')
        }

        if (data.success && data.data) {
          setInquiry(data.data)
        } else {
          throw new Error('Invalid response format')
        }
      } catch (err) {
        console.error('Error fetching inquiry:', err)
        setError(err instanceof Error ? err.message : 'Failed to load inquiry')
      } finally {
        setLoading(false)
      }
    }

    fetchInquiry()
  }, [slug])

  const getProductLabel = (product: string) => {
    const labels: Record<string, string> = {
      'motorcar': 'Motorcar Insurance',
      'fire': 'Fire Insurance',
      'marine': 'Marine Insurance',
      'engineering': 'Engineering Insurance',
      'casualty': 'Casualty Insurance',
      'bonds': 'Bonds'
    }
    return labels[product] || product
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return dateString
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading inquiry details...</p>
        </div>
      </main>
    )
  }

  if (error || !inquiry) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50">
        <div className="max-w-2xl mx-auto px-4 py-32">
          <Card className="p-12 text-center shadow-xl border-0 bg-white/80 backdrop-blur">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-slate-900">Inquiry Not Found</h2>
            <p className="text-lg text-slate-600 mb-4">
              {error || 'The inquiry you are looking for does not exist.'}
            </p>
            <p className="text-sm text-slate-500 mb-8">
              Reference: {slug}
            </p>
            <Button 
              onClick={() => router.push('/')}
              className="bg-amber-600 hover:bg-amber-700 text-white px-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50">
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button
            onClick={() => router.push('/')}
            variant="ghost"
            className="text-white hover:bg-white/10 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-600/20 px-3 py-1 rounded-full mb-3 border border-amber-600/30">
              <Shield className="w-3 h-3 text-amber-400" />
              <span className="text-xs text-amber-200">Inquiry Details</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight">
              Reference: <span className="text-amber-400">{inquiry.slug}</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 shadow-2xl border-0 bg-white/80 backdrop-blur">
            <div className="mb-6 pb-6 border-b border-slate-200">
              <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
                <Calendar className="w-4 h-4" />
                <span>Submitted on {formatDate(inquiry.created_at)}</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-green-100 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-700 font-medium">Active</span>
              </div>
            </div>

            <div className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-bold mb-4 text-slate-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-600" />
                  Personal Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <label className="text-xs font-semibold text-slate-600 block mb-1">First Name</label>
                    <p className="text-slate-900 font-medium">{inquiry.first_name}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Last Name</label>
                    <p className="text-slate-900 font-medium">{inquiry.last_name}</p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-bold mb-4 text-slate-900 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-amber-600" />
                  Contact Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Email</label>
                    <p className="text-slate-900 font-medium break-all">{inquiry.email}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Phone</label>
                    <p className="text-slate-900 font-medium">{inquiry.phone}</p>
                  </div>
                </div>
              </div>

              {/* Product Interest */}
              <div>
                <h3 className="text-lg font-bold mb-4 text-slate-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-amber-600" />
                  Product Interest
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <p className="text-slate-900 font-medium">{getProductLabel(inquiry.product)}</p>
                </div>
              </div>

              {/* Message */}
              <div>
                <h3 className="text-lg font-bold mb-4 text-slate-900 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-amber-600" />
                  Message
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <p className="text-slate-900 whitespace-pre-wrap">{inquiry.message}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  )
}