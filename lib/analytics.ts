// Analytics stub for tracking user interactions

export interface AnalyticsEvent {
  event: string
  properties?: Record<string, any>
}

export function trackEvent(event: string, properties?: Record<string, any>) {
  // Mock analytics tracking
  console.log("[Analytics]", event, properties)

  // In production, this would integrate with analytics providers
  // like Google Analytics, Mixpanel, or Amplitude
}

export function trackPageView(page: string) {
  trackEvent("page_view", { page })
}

export function trackCTAClick(cta: string, location: string) {
  trackEvent("cta_click", { cta, location })
}

export function trackApplicationStep(step: string, data?: Record<string, any>) {
  trackEvent("application_step", { step, ...data })
}
