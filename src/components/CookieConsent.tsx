'use client'

import React, { useState, useEffect } from 'react'
import { X, Cookie } from 'lucide-react'
import { Button } from './ui/button'

interface ConsentData {
  analytics: boolean
  marketing: boolean
  functional: boolean
  timestamp: string
}

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [consent, setConsent] = useState<ConsentData>({
    analytics: false,
    marketing: false,
    functional: true,
    timestamp: ''
  })

  useEffect(() => {
    const savedConsent = localStorage.getItem('cookie-consent')
    if (!savedConsent) {
      setShowConsent(true)
    } else {
      setConsent(JSON.parse(savedConsent))
    }
  }, [])

  const handleAcceptAll = () => {
    const newConsent = {
      analytics: true,
      marketing: true,
      functional: true,
      timestamp: new Date().toISOString()
    }
    setConsent(newConsent)
    localStorage.setItem('cookie-consent', JSON.stringify(newConsent))
    setShowConsent(false)
    initializeAnalytics(newConsent)
  }

  const handleAcceptEssential = () => {
    const newConsent = {
      analytics: false,
      marketing: false,
      functional: true,
      timestamp: new Date().toISOString()
    }
    setConsent(newConsent)
    localStorage.setItem('cookie-consent', JSON.stringify(newConsent))
    setShowConsent(false)
    initializeAnalytics(newConsent)
  }

  const handleSavePreferences = () => {
    const newConsent = {
      ...consent,
      timestamp: new Date().toISOString()
    }
    setConsent(newConsent)
    localStorage.setItem('cookie-consent', JSON.stringify(newConsent))
    setShowConsent(false)
    setShowSettings(false)
    initializeAnalytics(newConsent)
  }

  const initializeAnalytics = (consentData: ConsentData) => {
    if (consentData.analytics) {
      // Initialize Google Analytics or other analytics
      console.log('Analytics initialized with user consent')
      // Initialize tracking here
    }
    if (consentData.marketing) {
      // Initialize marketing cookies
      console.log('Marketing cookies initialized with user consent')
    }
  }

  if (!showConsent) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Cookie className="h-5 w-5 text-gray-600" />
              <h3 className="font-semibold text-gray-900">Privacy & Cookies</h3>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              We use cookies to enhance your experience, analyze site traffic, and personalize content. 
              By clicking "Accept All", you consent to our use of cookies.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={handleAcceptAll} className="bg-blue-500 hover:bg-blue-600">
                Accept All
              </Button>
              <Button variant="outline" onClick={() => setShowSettings(!showSettings)}>
                Customize
              </Button>
              <Button variant="ghost" onClick={handleAcceptEssential}>
                Essential Only
              </Button>
            </div>
            
            {showSettings && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-3">Cookie Preferences</h4>
                <div className="space-y-3">
                  <label className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-sm">Essential Cookies</span>
                      <p className="text-xs text-gray-500">Required for basic site functionality</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={consent.functional}
                      disabled
                      className="h-4 w-4 text-blue-600"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-sm">Analytics Cookies</span>
                      <p className="text-xs text-gray-500">Help us improve our website</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={consent.analytics}
                      onChange={(e) => setConsent({...consent, analytics: e.target.checked})}
                      className="h-4 w-4 text-blue-600"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-sm">Marketing Cookies</span>
                      <p className="text-xs text-gray-500">Used for advertising and personalization</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={consent.marketing}
                      onChange={(e) => setConsent({...consent, marketing: e.target.checked})}
                      className="h-4 w-4 text-blue-600"
                    />
                  </label>
                </div>
                <Button onClick={handleSavePreferences} className="mt-4 w-full">
                  Save Preferences
                </Button>
              </div>
            )}
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setShowConsent(false)}
            className="ml-4"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent
