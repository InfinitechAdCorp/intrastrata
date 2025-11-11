"use client"
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { CheckCircle, Mail, Phone, MapPin, ArrowLeft, Loader2 } from 'lucide-react';

interface InquiryData {
  slug: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  created_at: string;
  status: string;
}

export default function ContactSuccessPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [inquiry, setInquiry] = useState<InquiryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (slug) {
      fetchInquiry(slug);
    }
  }, [slug]);

  const fetchInquiry = async (inquirySlug: string) => {
    try {
      const response = await fetch(`/api/contact?slug=${inquirySlug}`);
      const data = await response.json();

      if (data.success) {
        setInquiry(data.data);
      } else {
        setError('Inquiry not found');
      }
    } catch (err) {
      setError('Failed to load inquiry details');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-orange-500 animate-spin mx-auto mb-4" />
          <p className="text-white text-xl">Loading your inquiry...</p>
        </div>
      </div>
    );
  }

  if (error || !inquiry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="bg-white rounded-lg shadow-2xl p-8 text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Inquiry Not Found</h1>
            <p className="text-gray-600 mb-6">{error || 'The inquiry you are looking for does not exist.'}</p>
            <button
              onClick={() => router.push('/contact')}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center space-x-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Contact Form</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <CheckCircle className="w-16 h-16 text-green-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Thank You!</h1>
          <p className="text-lg text-gray-300 text-center">Your inquiry has been successfully submitted</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Reference Number Card */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg shadow-2xl p-8 mb-8 text-white text-center">
          <p className="text-lg opacity-90 mb-2">Your Reference Number</p>
          <p className="text-4xl md:text-5xl font-bold tracking-wider">{inquiry.slug}</p>
          <p className="text-sm opacity-90 mt-4">Please save this number for future reference</p>
        </div>

        {/* Confirmation Message */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-t-4 border-orange-500">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">What Happens Next?</h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex items-start space-x-3">
              <div className="bg-orange-100 rounded-full p-2 mt-1">
                <Mail className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Confirmation Email Sent</p>
                <p className="text-sm">We've sent a confirmation email to <strong>{inquiry.email}</strong> with your inquiry details and reference number.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-orange-100 rounded-full p-2 mt-1">
                <CheckCircle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Our Team Will Review</p>
                <p className="text-sm">Our insurance specialists will review your inquiry and contact you within 1-2 business days.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-orange-100 rounded-full p-2 mt-1">
                <Phone className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">We'll Get in Touch</p>
                <p className="text-sm">We'll contact you via email or phone to discuss your insurance needs in detail.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inquiry Summary */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-t-4 border-orange-500">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Inquiry Summary</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-orange-500 pl-4">
              <p className="text-sm text-gray-600 font-semibold">Date Submitted</p>
              <p className="text-gray-900">{formatDate(inquiry.created_at)}</p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <p className="text-sm text-gray-600 font-semibold">Full Name</p>
              <p className="text-gray-900">{inquiry.name}</p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <p className="text-sm text-gray-600 font-semibold">Email Address</p>
              <p className="text-gray-900">{inquiry.email}</p>
            </div>
            {inquiry.phone && (
              <div className="border-l-4 border-orange-500 pl-4">
                <p className="text-sm text-gray-600 font-semibold">Phone Number</p>
                <p className="text-gray-900">{inquiry.phone}</p>
              </div>
            )}
            <div className="border-l-4 border-orange-500 pl-4">
              <p className="text-sm text-gray-600 font-semibold">Subject</p>
              <p className="text-gray-900">{inquiry.subject}</p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <p className="text-sm text-gray-600 font-semibold">Message</p>
              <p className="text-gray-900 whitespace-pre-wrap">{inquiry.message}</p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-orange-500">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Need Immediate Assistance?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <Phone className="w-8 h-8 text-orange-600" />
              </div>
              <p className="font-semibold text-slate-900 mb-1">Call Us</p>
              <p className="text-sm text-gray-600">8-817 3031 - 34 & 45</p>
              <p className="text-xs text-gray-500 mt-1">Mon-Sat, 8AM-5PM</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <Mail className="w-8 h-8 text-orange-600" />
              </div>
              <p className="font-semibold text-slate-900 mb-1">Email Us</p>
              <p className="text-sm text-gray-600">intrastrata@gmail.com</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <p className="font-semibold text-slate-900 mb-1">Visit Us</p>
              <p className="text-sm text-gray-600">8F/88 Corporate Center</p>
              <p className="text-xs text-gray-500">Makati City</p>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => router.push('/')}
            className="bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center space-x-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
}