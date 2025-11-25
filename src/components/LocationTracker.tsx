"use client"

import { useEffect, useState } from 'react'
import { locationService } from '@/lib/locationService'
import { useGeolocation } from '@/hooks/useGeolocation'

export function LocationTracker() {
  const [hasCapturedIP, setHasCapturedIP] = useState(false)
  const { getAutomaticLocation } = useGeolocation()

  useEffect(() => {
    // Capture both IP and GPS data automatically when user opens website
    captureAllLocationData()
  }, [])

  const captureAllLocationData = async () => {
    try {
      // 1. Capture IP-only location data immediately
      const ipResponse = await locationService.captureLocation()
      if (ipResponse.success) {
        setHasCapturedIP(true)
        console.log('IP data captured:', ipResponse.data)
      }

      // 2. Try to get GPS location automatically (without prompting user)
      const gpsData = await getAutomaticLocation()
      if (gpsData) {
        console.log('GPS data captured automatically:', gpsData)
        
        // Send both IP and GPS data to backend
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/location`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            gps_location: gpsData
          })
        })

        if (response.ok) {
          const result = await response.json()
          console.log('GPS + IP data saved to JSON:', result.data)
        }
      } else {
        console.log('GPS not available automatically, IP data saved only')
      }
    } catch (error) {
      console.error('Error capturing location data:', error)
    }
  }

  // No UI component - completely automatic
  return null
}
