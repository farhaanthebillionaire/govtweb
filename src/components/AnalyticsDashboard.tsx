'use client'

import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { analytics, exportAnalyticsAsJSON } from '@/lib/analytics'
import { locationService } from '@/lib/locationService'
import { Button } from './ui/button'
import { Download, Eye, MousePointer, Clock, MapPin, Globe, Database } from 'lucide-react'

// Inline Card components to avoid import issues
const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-lg border bg-white text-gray-900 shadow-sm ${className || ''}`}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={`flex flex-col space-y-1.5 p-6 ${className || ''}`} {...props} />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={`text-2xl font-semibold leading-none tracking-tight ${className || ''}`} {...props} />
))
CardTitle.displayName = "CardTitle"

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-0 ${className || ''}`} {...props} />
))
CardContent.displayName = "CardContent"

export default function AnalyticsDashboard() {
  const [sessionData, setSessionData] = useState<any[]>([])
  const [currentSession, setCurrentSession] = useState<any>(null)
  const [locationData, setLocationData] = useState<any[]>([])
  const [isLoadingLocation, setIsLoadingLocation] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    const data = analytics.getAnalyticsData()
    setSessionData(data)
    setCurrentSession(analytics.getSessionData())
    
    // Fetch location data
    fetchLocationData()
  }, [])
  
  const downloadLocationData = async () => {
    setIsDownloading(true)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/download/data`)
      const result = await response.json()
      
      if (result.success) {
        // Also trigger a download of the JSON file
        const jsonResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/data/json`)
        const jsonData = await jsonResponse.json()
        
        if (jsonData.success) {
          // Create and download JSON file
          const blob = new Blob([JSON.stringify(jsonData.data, null, 2)], { type: 'application/json' })
          const url = window.URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = `location_data_${new Date().toISOString().split('T')[0]}.json`
          document.body.appendChild(a)
          a.click()
          window.URL.revokeObjectURL(url)
          document.body.removeChild(a)
        }
      }
    } catch (error) {
      console.error('Error downloading data:', error)
    } finally {
      setIsDownloading(false)
    }
  }

  const fetchLocationData = async () => {
    setIsLoadingLocation(true)
    try {
      const response = await locationService.getLocationAnalytics()
      if (response.success && response.data) {
        setLocationData(response.data)
      }
    } catch (error) {
      console.error('Error fetching location data:', error)
    } finally {
      setIsLoadingLocation(false)
    }
  }

  const calculateStats = () => {
    if (sessionData.length === 0) return null

    const totalSessions = sessionData.length
    const totalPageViews = sessionData.reduce((acc: number, session: any) => acc + session.pageViews.length, 0)
    const avgSessionDuration = sessionData.reduce((acc: number, session: any) => acc + (session.duration || 0), 0) / totalSessions
    const uniquePages = new Set(sessionData.flatMap((session: any) => session.pageViews.map((pv: any) => pv.path))).size

    // Page view frequency
    const pageViewsByPath = sessionData.flatMap((session: any) => session.pageViews)
    const pageViewCounts = pageViewsByPath.reduce((acc: Record<string, number>, pv: any) => {
      acc[pv.path] = (acc[pv.path] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Event types
    const eventTypes = sessionData.flatMap((session: any) => session.events)
    const eventCounts = eventTypes.reduce((acc: Record<string, number>, event: any) => {
      acc[event.type] = (acc[event.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      totalSessions,
      totalPageViews,
      avgSessionDuration: Math.round(avgSessionDuration),
      uniquePages,
      pageViewCounts: Object.entries(pageViewCounts).map(([path, count]) => ({ path, count })),
      eventCounts: Object.entries(eventCounts).map(([type, count]) => ({ type, count }))
    }
  }

  const calculateLocationStats = () => {
    if (locationData.length === 0) return null

    const countries = locationData.reduce((acc: Record<string, number>, location: any) => {
      const country = location.location.country || 'Unknown'
      acc[country] = (acc[country] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const cities = locationData.reduce((acc: Record<string, number>, location: any) => {
      const city = location.location.city || 'Unknown'
      acc[city] = (acc[city] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const recentLocations = locationData.slice(-5).reverse()

    return {
      totalVisitors: locationData.length,
      countries: Object.entries(countries).map(([name, count]) => ({ name, count })),
      cities: Object.entries(cities).map(([name, count]) => ({ name, count })),
      recentLocations
    }
  }

  const locationStats = calculateLocationStats()
  const stats = calculateStats()

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

  if (!stats) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Analytics Dashboard</h2>
        <p>No analytics data available yet. Users need to visit the site and consent to analytics.</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
        <Button onClick={exportAnalyticsAsJSON} className="flex items-center space-x-2">
          <Download className="h-4 w-4" />
          <span>Export Data</span>
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSessions}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Page Views</CardTitle>
            <MousePointer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPageViews}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Session Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.floor(stats.avgSessionDuration / 60)}m {stats.avgSessionDuration % 60}s</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unique Pages</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.uniquePages}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Location Tracking</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{locationStats?.totalVisitors || 0}</div>
            <p className="text-xs text-muted-foreground">Visitors with location</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Page Views Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Page Views by Path</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.pageViewCounts}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="path" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Event Types Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Event Types</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.eventCounts}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry: any) => `${entry.type}: ${entry.count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {stats.eventCounts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Location Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Visitors by Country
            </CardTitle>
          </CardHeader>
          <CardContent>
            {locationStats && locationStats.countries.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={locationStats.countries}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: any) => entry.name}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {locationStats.countries.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-500">
                {isLoadingLocation ? 'Loading location data...' : 'No location data available'}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Current Session */}
      {currentSession && (
        <Card>
          <CardHeader>
            <CardTitle>Current Session</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="font-medium">Session ID:</span>
                <p className="text-gray-600">{currentSession.sessionId}</p>
              </div>
              <div>
                <span className="font-medium">Start Time:</span>
                <p className="text-gray-600">{new Date(currentSession.startTime).toLocaleTimeString()}</p>
              </div>
              <div>
                <span className="font-medium">Current Page:</span>
                <p className="text-gray-600">{currentSession.pageViews[currentSession.pageViews.length - 1]?.path}</p>
              </div>
              <div>
                <span className="font-medium">Duration:</span>
                <p className="text-gray-600">{Math.floor((Date.now() - new Date(currentSession.startTime).getTime()) / 1000)}s</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Locations */}
      {locationStats && locationStats.recentLocations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Recent Visitor Locations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {locationStats.recentLocations.map((location, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{location.location.city}, {location.location.country}</p>
                    <p className="text-sm text-gray-600">
                      IP: {location.ip} • {new Date(location.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{location.location.isp}</p>
                    <p className="text-sm text-gray-600">{location.location.region}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {sessionData.slice(-5).reverse().map((session, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium">{session.sessionId}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(session.startTime).toLocaleString()} - {session.duration}s
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{session.pageViews.length} page views</p>
                  <p className="text-sm text-gray-600">{session.events.length} events</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
