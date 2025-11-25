'use client'

interface SessionData {
  sessionId: string
  startTime: string
  userAgent: string
  language: string
  screenResolution: string
  timezone: string
  referrer: string
  pageViews: PageView[]
  events: AnalyticsEvent[]
  endTime?: string
  duration?: number
}

interface PageView {
  timestamp: string
  path: string
  title: string
  duration: number
}

interface AnalyticsEvent {
  timestamp: string
  type: 'click' | 'scroll' | 'engagement' | 'navigation'
  element?: string
  data?: Record<string, any>
}

class AnalyticsManager {
  private session: SessionData | null = null
  private consent: boolean = false
  private startTime: number = 0
  private currentPageStartTime: number = 0
  private pageViewTimeout: NodeJS.Timeout | null = null
  private isClient: boolean = false

  constructor() {
    this.isClient = typeof window !== 'undefined' && typeof localStorage !== 'undefined'
    this.loadConsent()
  }

  private loadConsent() {
    if (!this.isClient) return
    
    try {
      const consentData = localStorage.getItem('cookie-consent')
      if (consentData) {
        const consent = JSON.parse(consentData)
        this.consent = consent.analytics
        if (this.consent) {
          this.initializeSession()
        }
      }
    } catch (error) {
      console.warn('Error loading consent:', error)
    }
  }

  private initializeSession() {
    if (!this.isClient) return
    
    this.session = {
      sessionId: this.generateSessionId(),
      startTime: new Date().toISOString(),
      userAgent: navigator.userAgent,
      language: navigator.language,
      screenResolution: `${screen.width}x${screen.height}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      referrer: document.referrer,
      pageViews: [],
      events: []
    }
    this.startTime = Date.now()
    this.currentPageStartTime = Date.now()
    this.trackPageView()
    this.setupEventListeners()
  }

  private generateSessionId(): string {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  }

  private setupEventListeners() {
    if (!this.consent || !this.isClient) return

    // Track clicks
    document.addEventListener('click', (e) => {
      this.trackEvent('click', {
        element: (e.target as HTMLElement).tagName,
        id: (e.target as HTMLElement).id,
        className: (e.target as HTMLElement).className
      })
    })

    // Track scroll depth
    let maxScroll = 0
    window.addEventListener('scroll', () => {
      const scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent
        if (maxScroll % 25 === 0) { // Track at 25%, 50%, 75%, 100%
          this.trackEvent('scroll', { depth: maxScroll })
        }
      }
    })

    // Track engagement time
    setInterval(() => {
      this.trackEvent('engagement', {
        timeOnPage: Math.round((Date.now() - this.currentPageStartTime) / 1000)
      })
    }, 30000) // Every 30 seconds
  }

  trackPageView() {
    if (!this.consent || !this.session) return

    // End previous page view
    if (this.pageViewTimeout) {
      clearTimeout(this.pageViewTimeout)
    }

    const now = Date.now()
    const pageView: PageView = {
      timestamp: new Date().toISOString(),
      path: window.location.pathname,
      title: document.title,
      duration: 0 // Will be updated when page view ends
    }

    // Update previous page view duration
    if (this.session.pageViews.length > 0) {
      const lastPageView = this.session.pageViews[this.session.pageViews.length - 1]
      lastPageView.duration = Math.round((now - this.currentPageStartTime) / 1000)
    }

    this.session.pageViews.push(pageView)
    this.currentPageStartTime = now
    this.saveSession()
  }

  trackEvent(type: AnalyticsEvent['type'], data?: Record<string, any>) {
    if (!this.consent || !this.session) return

    const event: AnalyticsEvent = {
      timestamp: new Date().toISOString(),
      type,
      data
    }

    this.session.events.push(event)
    this.saveSession()
  }

  private saveSession() {
    if (!this.session || !this.isClient) return
    localStorage.setItem('analytics-session', JSON.stringify(this.session))
  }

  endSession() {
    if (!this.session) return

    const endTime = Date.now()
    this.session.endTime = new Date().toISOString()
    this.session.duration = Math.round((endTime - this.startTime) / 1000)

    // Update final page view duration
    if (this.session.pageViews.length > 0) {
      const lastPageView = this.session.pageViews[this.session.pageViews.length - 1]
      lastPageView.duration = Math.round((endTime - this.currentPageStartTime) / 1000)
    }

    // Save final session data
    this.saveSession()
    this.exportSessionData()
  }

  private exportSessionData() {
    if (!this.session) return

    // Create analytics data file
    const analyticsData = {
      session: this.session,
      exportTime: new Date().toISOString(),
      privacy: 'User consent obtained',
      compliance: 'GDPR/CCPA compliant'
    }

    // Save to localStorage for development
    const existingData = JSON.parse(localStorage.getItem('analytics-data') || '[]')
    existingData.push(this.session)
    localStorage.setItem('analytics-data', JSON.stringify(existingData))

    // In production, send to analytics server
    console.log('Session data saved:', analyticsData)
  }

  getSessionData(): SessionData | null {
    return this.session
  }

  getAnalyticsData(): any[] {
    return JSON.parse(localStorage.getItem('analytics-data') || '[]')
  }

  clearAnalyticsData() {
    localStorage.removeItem('analytics-session')
    localStorage.removeItem('analytics-data')
  }
}

// Singleton instance
export const analytics = new AnalyticsManager()

// React hook for analytics
export const useAnalytics = () => {
  return analytics
}

// Export session data as JSON file (for development)
export const exportAnalyticsAsJSON = () => {
  const data = analytics.getAnalyticsData()
  const jsonString = JSON.stringify(data, null, 2)
  const blob = new Blob([jsonString], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `analytics-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
