"use client"

import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter, X } from "lucide-react"
import { useState } from "react"

const Footer = () => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false)

  return (
    <>
      <footer className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 mb-6">
            {/* Company Info */}
            <div className="col-span-2 md:col-span-1">
              <h3 className="text-xl font-bold text-yellow-500 mb-2">Intrastrata</h3>
              <p className="text-sm text-gray-300 mb-3">Your trusted partner</p>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                  <a href="tel:+63288173031" className="hover:text-yellow-500 transition-colors">
                    8-817 3031 - 34 & 45
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                  <a href="mailto:intrastrata@gmail.com" className="hover:text-yellow-500 transition-colors">
                    intrastrata@gmail.com
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=F/88+Corporate+Center+Building+Sedeno+Cor.+Valero+Sts+Salcedo+Village+Makati+City" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-yellow-500 transition-colors"
                  >
                   INTRASTRATA
                  </a>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Monday to Saturday, 8AM to 5PM
                </div>
              </div>
            </div>

            {/* About Links */}
            <div>
              <h4 className="font-semibold text-white mb-2 text-base border-b border-yellow-500 pb-1">About</h4>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>
                  <Link href="/about/company-profile" className="hover:text-yellow-500 transition-colors">
                    Profile
                  </Link>
                </li>
                <li>
                  <Link href="/about/branches" className="hover:text-yellow-500 transition-colors">
                    Branches
                  </Link>
                </li>
                <li>
                  <Link href="/about/partners" className="hover:text-yellow-500 transition-colors">
                    Partners
                  </Link>
                </li>
              </ul>
            </div>

            {/* Products Links */}
            <div>
              <h4 className="font-semibold text-white mb-2 text-base border-b border-yellow-500 pb-1">Products</h4>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>
                  <Link href="/products/motorcar" className="hover:text-yellow-500 transition-colors">
                    Motorcar
                  </Link>
                </li>
                <li>
                  <Link href="/products/fire" className="hover:text-yellow-500 transition-colors">
                    Fire
                  </Link>
                </li>
                <li>
                  <Link href="/products/marine" className="hover:text-yellow-500 transition-colors">
                    Marine
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="font-semibold text-white mb-2 text-base border-b border-yellow-500 pb-1">Support</h4>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>
                  <Link href="/claims/requirements" className="hover:text-yellow-500 transition-colors">
                    Claims
                  </Link>
                </li>
                <li>
                  <Link href="/inquiries/product" className="hover:text-yellow-500 transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/inquiries/disaster-preparedness" className="hover:text-yellow-500 transition-colors">
                    Disaster Prep
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold text-white mb-2 text-base border-b border-yellow-500 pb-1">Legal</h4>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>
                  <button 
                    onClick={() => setShowPrivacyModal(true)}
                    className="hover:text-yellow-500 transition-colors text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
               
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-4 mt-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              {/* Social Icons */}
              <div className="flex gap-3">
                <a
                  href="#"
                  className="h-8 w-8 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center transition-colors"
                >
                  <Facebook className="h-4 w-4 text-black" />
                </a>
                <a
                  href="#"
                  className="h-8 w-8 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-black" />
                </a>
                <a
                  href="#"
                  className="h-8 w-8 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center transition-colors"
                >
                  <Twitter className="h-4 w-4 text-black" />
                </a>
              </div>

              {/* Copyright */}
              <p className="text-center md:text-right text-sm text-gray-400">Copyright © 2022 Intrastrata Assurance Corp. All rights reserved</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Intrastrata Privacy Notice</h2>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto p-6 text-gray-700">
              <p className="mb-4">
                Thank you for availing our services and for providing your personal data in relation thereto. At <strong>INTRASTRATA ASSURANCE CORPORATION</strong>, we respect and value your rights as a data subject under the Data Privacy Act (DPA). INTRASTRATA ASSURANCE CORPORATION is committed to protecting the personal data you provide in accordance with the requirements under the DPA and IRR.
              </p>

              <p className="mb-4">
                In this regard, INTRASTRATA ASSURANCE CORPORATION implements reasonable and appropriate security measures to maintain the confidentiality, integrity and availability of your personal data. For more details on our detailed Privacy Notice you may visit the following link:{" "}
                <a 
                  href="https://privacy.gov.ph/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-yellow-600 hover:text-yellow-700 underline"
                >
                  https://privacy.gov.ph/
                </a>
              </p>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Your Consent</h3>
                <p className="text-sm">
                  By signing our forms, you are agreeing to the INTRASTRATA ASSURANCE CORPORATION Privacy Notice and giving your full consent to INTRASTRATA ASSURANCE CORPORATION, and its subsidiaries, affiliates, partners, and services providers, if any, to collect, store, access and/or process within the Philippines, whether manually or electronically, for the period allowed under the applicable law and regulations, any personal data you provide for the purposes of the services being availed, and other legitimate business purposes in relation to such services.
                </p>
              </div>

              <p className="mb-4">
                Please be advised that your personal data is necessary for such purposes and for INTRASTRATA ASSURANCE CORPORATION to give you quality services.
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Contact Our Data Protection Officer</h3>
                <p className="text-sm mb-3">
                  For inquiries regarding this Privacy Notice and the process of your personal data, as well as any concerns or complaints regarding data privacy, or the exercise of your rights as a Data Subject under the DPA, you may contact the Data Protection Officer (DPO) of ISAC:
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                    <a href="mailto:dpo@intrastrata.com" className="text-yellow-600 hover:text-yellow-700">
                      dpo@intrastrata.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                    <span>(+632) 8-817-3031 loc. 121</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-gray-200 p-4 flex justify-end">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Footer