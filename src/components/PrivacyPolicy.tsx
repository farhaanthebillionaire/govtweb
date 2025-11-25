'use client'

import React from 'react'
import { X } from 'lucide-react'
import { Button } from './ui/button'

interface PrivacyPolicyProps {
  isOpen: boolean
  onClose: () => void
}

const PrivacyPolicy = ({ isOpen, onClose }: PrivacyPolicyProps) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Privacy Policy</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-3">Information We Collect</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>With Your Consent:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Session duration and page views</li>
                <li>User interactions (clicks, scrolls, navigation)</li>
                <li>Browser type and version</li>
                <li>Screen resolution and viewport size</li>
                <li>Language preferences</li>
                <li>Timezone information</li>
                <li>Referral sources</li>
              </ul>
              <p className="mt-3"><strong>Essential Data (Always Collected):</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Session IDs for functionality</li>
                <li>Preferences and settings</li>
                <li>Authentication state</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">How We Use Your Information</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>To improve our website performance and user experience</li>
                <li>To analyze usage patterns and optimize content</li>
                <li>To ensure security and prevent fraud</li>
                <li>To provide customer support</li>
                <li>To comply with legal obligations</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">Data Storage & Security</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>All data is stored locally in your browser's localStorage and:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Is automatically deleted when you clear browser data</li>
                <li>Is not shared with third parties without consent</li>
                <li>Is encrypted during transmission</li>
                <li>Is retained for a maximum of 30 days</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">Your Rights</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Access your data at any time</li>
                <li>Download your data in JSON format</li>
                <li>Delete your data immediately</li>
                <li>Opt-out of analytics at any time</li>
                <li>Request data portability</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">Cookies</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>We use the following types of cookies:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Essential:</strong> Required for basic site functionality</li>
                <li><strong>Analytics:</strong> Help us understand how you use our site</li>
                <li><strong>Marketing:</strong> Used to personalize content (with consent)</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">Third-Party Services</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>We may use the following services with your consent:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Google Analytics (for website analytics)</li>
                <li>Cloudflare (for security and performance)</li>
                <li>Vercel (for hosting)</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">Legal Compliance</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>This privacy policy complies with:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>GDPR (General Data Protection Regulation)</li>
                <li>CCPA (California Consumer Privacy Act)</li>
                <li>PIPEDA (Personal Information Protection and Electronic Documents Act)</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>If you have questions about this privacy policy or want to exercise your rights:</p>
              <p>Email: privacy@example.com</p>
              <p>Address: 123 Privacy Street, Security City, SC 12345</p>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">Data Export & Deletion</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>You can:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Export your data from the Analytics dashboard</li>
                <li>Clear all data by clearing your browser storage</li>
                <li>Opt-out of future data collection</li>
              </ul>
            </div>
          </section>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
