"use client"

import { useState, useCallback, useEffect } from 'react'

interface GeolocationData {
  latitude: number
  longitude: number
  accuracy: number
  altitude?: number | null
  altitudeAccuracy?: number | null
  heading?: number | null
  speed?: number | null
  timestamp: number
}

interface UseGeolocationReturn {
  location: GeolocationData | null
  error: string | null
  isLoading: boolean
  permissionState: PermissionState | null
  requestLocationPermission: () => Promise<GeolocationData | null>
  getCurrentLocation: () => Promise<GeolocationData | null>
  getAutomaticLocation: () => Promise<GeolocationData | null>
}

type PermissionState = 'granted' | 'denied' | 'prompt'

export function useGeolocation(): UseGeolocationReturn {
  const [location, setLocation] = useState<GeolocationData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [permissionState, setPermissionState] = useState<PermissionState | null>(null)

  const checkPermission = useCallback(async (): Promise<PermissionState> => {
    if ('permissions' in navigator) {
      try {
        const result = await navigator.permissions.query({ name: 'geolocation' })
        setPermissionState(result.state as PermissionState)
        result.addEventListener('change', () => {
          setPermissionState(result.state as PermissionState)
        })
        return result.state as PermissionState
      } catch (e) {
        console.warn('Permission API not supported')
      }
    }
    return 'prompt'
  }, [])

  const getAutomaticLocation = useCallback(async (): Promise<GeolocationData | null> => {
    if (!navigator.geolocation) {
      return null
    }

    // Try to get location without prompting user (use cached if available)
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const locationData: GeolocationData = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            altitude: position.coords.altitude,
            altitudeAccuracy: position.coords.altitudeAccuracy,
            heading: position.coords.heading,
            speed: position.coords.speed,
            timestamp: position.timestamp
          }
          setLocation(locationData)
          resolve(locationData)
        },
        (error) => {
          // Silent fail - don't show errors for automatic capture
          resolve(null)
        },
        {
          enableHighAccuracy: false,
          timeout: 3000,
          maximumAge: 300000  // Use cached position up to 5 minutes
        }
      )
    })
  }, [])

  const getCurrentLocation = useCallback(async (): Promise<GeolocationData | null> => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser')
      return null
    }

    setIsLoading(true)
    setError(null)

    return new Promise((resolve) => {
      // Try high accuracy first (for mobile devices with GPS)
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const locationData: GeolocationData = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            altitude: position.coords.altitude,
            altitudeAccuracy: position.coords.altitudeAccuracy,
            heading: position.coords.heading,
            speed: position.coords.speed,
            timestamp: position.timestamp
          }
          setLocation(locationData)
          setIsLoading(false)
          console.log('High accuracy GPS location:', locationData)
          resolve(locationData)
        },
        (error) => {
          console.log('High accuracy failed, trying standard accuracy...')
          // If high accuracy fails, try standard accuracy
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const locationData: GeolocationData = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                altitude: position.coords.altitude,
                altitudeAccuracy: position.coords.altitudeAccuracy,
                heading: position.coords.heading,
                speed: position.coords.speed,
                timestamp: position.timestamp
              }
              setLocation(locationData)
              setIsLoading(false)
              console.log('Standard accuracy GPS location:', locationData)
              resolve(locationData)
            },
            (fallbackError) => {
              let errorMessage = 'Unknown error occurred'
              switch (fallbackError.code) {
                case fallbackError.PERMISSION_DENIED:
                  errorMessage = 'Location permission denied. Please enable location access.'
                  break
                case fallbackError.POSITION_UNAVAILABLE:
                  errorMessage = 'Location information is unavailable.'
                  break
                case fallbackError.TIMEOUT:
                  errorMessage = 'Location request timed out.'
                  break
              }
              setError(errorMessage)
              setIsLoading(false)
              resolve(null)
            },
            {
              enableHighAccuracy: false,  // Standard accuracy
              timeout: 20000,             // Longer timeout
              maximumAge: 0               // Fresh position
            }
          )
        },
        {
          enableHighAccuracy: true,      // Try high accuracy first
          timeout: 15000,                // 15 seconds for high accuracy
          maximumAge: 0                  // Fresh position
        }
      )
    })
  }, [])

  const requestLocationPermission = useCallback(async (): Promise<GeolocationData | null> => {
    const permission = await checkPermission()
    
    if (permission === 'denied') {
      setError('Location permission was denied. Please enable location in your browser settings.')
      return null
    }

    if (permission === 'granted') {
      return await getCurrentLocation()
    }

    // If prompt, request permission
    return await getCurrentLocation()
  }, [checkPermission, getCurrentLocation])

  // Check permission on mount
  useEffect(() => {
    checkPermission()
  }, [checkPermission])

  return {
    location,
    error,
    isLoading,
    permissionState,
    requestLocationPermission,
    getCurrentLocation,
    getAutomaticLocation
  }
}
