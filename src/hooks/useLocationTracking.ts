"use client"

import { useState, useEffect, useCallback } from 'react'
import { locationService, LocationData } from '@/lib/locationService'

interface UseLocationTrackingReturn {
  isTracking: boolean
  hasPermission: boolean | null
  locationData: LocationData | null
  isLoading: boolean
  error: string | null
  requestPermission: () => void
  denyPermission: () => void
  captureLocation: () => Promise<void>
}

export function useLocationTracking(): UseLocationTrackingReturn {
  const [isTracking, setIsTracking] = useState(false)
  const [hasPermission, setHasPermission] = useState<boolean | null>(null)
  const [locationData, setLocationData] = useState<LocationData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check if permission was already granted
  useEffect(() => {
    const storedPermission = localStorage.getItem('location-permission')
    if (storedPermission !== null) {
      const permission = storedPermission === 'granted'
      setHasPermission(permission)
      
      if (permission) {
        // Auto-capture location if permission was previously granted
        captureLocation()
      }
    }
  }, [])

  const captureLocation = useCallback(async () => {
    if (!hasPermission && hasPermission !== null) {
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await locationService.captureLocation()
      
      if (response.success && response.data) {
        setLocationData(response.data)
        setIsTracking(true)
        // Store successful capture timestamp
        localStorage.setItem('location-captured-at', new Date().toISOString())
      } else {
        setError(response.error || 'Failed to capture location')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [hasPermission])

  const requestPermission = useCallback(() => {
    setHasPermission(true)
    localStorage.setItem('location-permission', 'granted')
    captureLocation()
  }, [captureLocation])

  const denyPermission = useCallback(() => {
    setHasPermission(false)
    localStorage.setItem('location-permission', 'denied')
    setIsTracking(false)
  }, [])

  return {
    isTracking,
    hasPermission,
    locationData,
    isLoading,
    error,
    requestPermission,
    denyPermission,
    captureLocation
  }
}
