"use client"

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { MapPin, Crosshair, Shield, AlertTriangle } from 'lucide-react'
import { useGeolocation } from '@/hooks/useGeolocation'

interface GPSLocationDialogProps {
  isOpen: boolean
  onClose: () => void
  onLocationCaptured: (location: any) => void
}

export function GPSLocationDialog({ 
  isOpen, 
  onClose, 
  onLocationCaptured 
}: GPSLocationDialogProps) {
  const { 
    location, 
    error, 
    isLoading, 
    permissionState, 
    requestLocationPermission 
  } = useGeolocation()

  const handleRequestLocation = async () => {
    const locationData = await requestLocationPermission()
    if (locationData) {
      onLocationCaptured(locationData)
      onClose()
    }
  }

  const getDialogContent = () => {
    if (permissionState === 'denied') {
      return (
        <div className="space-y-4">
          <div className="bg-red-50 p-3 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-red-700">
                <p className="font-medium">Location Access Blocked</p>
                <p>You've previously denied location access. Please enable it in your browser settings to use this feature.</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
            <p className="font-medium mb-1">How to enable location:</p>
            <ul className="space-y-1 text-xs">
              <li>• Click the location icon 📍 in your browser address bar</li>
              <li>• Select "Allow" for location access</li>
              <li>• Refresh this page</li>
            </ul>
          </div>
        </div>
      )
    }

    if (error) {
      return (
        <div className="space-y-4">
          <div className="bg-yellow-50 p-3 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-yellow-700">
                <p className="font-medium">Location Error</p>
                <p>{error}</p>
              </div>
            </div>
          </div>
        </div>
      )
    }

    if (isLoading) {
      return (
        <div className="space-y-4">
          <div className="flex flex-col items-center py-8">
            <div className="animate-pulse">
              <Crosshair className="h-12 w-12 text-blue-500" />
            </div>
            <p className="text-sm text-gray-600 mt-2">Getting your exact location...</p>
            <p className="text-xs text-gray-500">This may take a few seconds</p>
          </div>
        </div>
      )
    }

    if (location) {
      const accuracyText = location.accuracy < 50 ? "Very Accurate" : 
                           location.accuracy < 100 ? "Accurate" : 
                           location.accuracy < 500 ? "Moderately Accurate" : "Less Accurate"
      
      const accuracyColor = location.accuracy < 50 ? "text-green-600" :
                           location.accuracy < 100 ? "text-blue-600" :
                           location.accuracy < 500 ? "text-yellow-600" : "text-orange-600"

      return (
        <div className="space-y-4">
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-green-700">
                <p className="font-medium">Location Captured!</p>
                <p>Latitude: {location.latitude.toFixed(6)}</p>
                <p>Longitude: {location.longitude.toFixed(6)}</p>
                <p className={`font-medium ${accuracyColor}`}>Accuracy: ±{location.accuracy.toFixed(0)} meters ({accuracyText})</p>
                {location.accuracy > 100 && (
                  <p className="text-xs text-orange-600 mt-1">
                    💡 Desktop devices typically have lower accuracy. Mobile devices with GPS are much more precise.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex items-start gap-2">
            <Crosshair className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-700">
              <p className="font-medium">Precise Location Access</p>
              <p>We need access to your device's GPS to provide you with accurate location-based features.</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
          <p className="font-medium mb-1">What we collect:</p>
          <ul className="space-y-1 text-xs">
            <li>• Precise GPS coordinates (latitude, longitude)</li>
            <li>• Location accuracy</li>
            <li>• Altitude (if available)</li>
            <li>• IP address (automatically detected)</li>
          </ul>
        </div>
      </div>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-100 rounded-full">
              <MapPin className="h-5 w-5 text-blue-600" />
            </div>
            <DialogTitle className="text-lg">Enable Location Services</DialogTitle>
          </div>
          <DialogDescription className="text-base">
            Allow us to access your device's location for better user experience.
          </DialogDescription>
        </DialogHeader>

        {getDialogContent()}

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Not Now
          </Button>
          
          {!location && !isLoading && permissionState !== 'denied' && (
            <Button 
              onClick={handleRequestLocation}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
            >
              <Crosshair className="h-4 w-4 mr-2" />
              Get My Location
            </Button>
          )}
          
          {location && (
            <Button 
              onClick={() => {
                onLocationCaptured(location)
                onClose()
              }}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700"
            >
              Continue
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
