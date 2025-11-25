"use client"

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog"
import { Button } from "@/components/ui/button"
import { MapPin, Shield, Info } from 'lucide-react'

interface LocationPermissionDialogProps {
  isOpen: boolean
  onAccept: () => void
  onDeny: () => void
}

export function LocationPermissionDialog({ 
  isOpen, 
  onAccept, 
  onDeny 
}: LocationPermissionDialogProps) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && onDeny()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-100 rounded-full">
              <MapPin className="h-5 w-5 text-blue-600" />
            </div>
            <DialogTitle className="text-lg">Location Access</DialogTitle>
          </div>
          <DialogDescription className="text-base">
            We'd like to access your location to provide you with personalized analytics and improve your experience.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="flex items-start gap-2">
              <Shield className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-900 mb-1">Privacy First</p>
                <p>Your location data is used only for analytics purposes and is never shared with third parties.</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDetails(!showDetails)}
              className="text-blue-600 hover:text-blue-700 p-0 h-auto font-normal"
            >
              <Info className="h-4 w-4 mr-1" />
              {showDetails ? 'Hide' : 'Show'} what we collect
            </Button>

            {showDetails && (
              <div className="bg-blue-50 p-3 rounded-lg text-sm">
                <ul className="space-y-1 text-gray-600">
                  <li>• IP address (automatically detected)</li>
                  <li>• Approximate location (city, region, country)</li>
                  <li>• Browser information</li>
                  <li>• Access timestamp</li>
                </ul>
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button 
            variant="outline" 
            onClick={onDeny}
            className="w-full sm:w-auto"
          >
            Not Now
          </Button>
          <Button 
            onClick={onAccept}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
          >
            Allow Location Access
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
