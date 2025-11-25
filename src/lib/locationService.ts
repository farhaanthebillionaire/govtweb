interface LocationData {
  ip: string
  location: {
    country: string
    region: string
    city: string
    latitude: number
    longitude: number
    isp: string
    timezone: string
  }
  timestamp: string
  user_agent: string
}

interface LocationResponse {
  success: boolean
  data?: LocationData
  error?: string
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

export const locationService = {
  async captureLocation(): Promise<LocationResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/location`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({})  // Send empty JSON object
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error capturing location:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  },

  async getLocationAnalytics(): Promise<{
    success: boolean
    data?: LocationData[]
    total_visits?: number
    error?: string
  }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/analytics/locations`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error fetching location analytics:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  },

  async checkBackendHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`)
      return response.ok
    } catch (error) {
      console.error('Backend health check failed:', error)
      return false
    }
  }
}

export type { LocationData, LocationResponse }
