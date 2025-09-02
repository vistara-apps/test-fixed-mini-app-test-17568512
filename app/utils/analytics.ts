/**
 * Analytics utilities
 * 
 * This module provides functions for tracking user events and analytics
 */

/**
 * Event types for analytics tracking
 */
export enum EventType {
  PAGE_VIEW = 'page_view',
  CAST_CREATED = 'cast_created',
  CAST_LIKED = 'cast_liked',
  CAST_RECASTED = 'cast_recasted',
  USER_FOLLOWED = 'user_followed',
  APP_INSTALLED = 'app_installed',
  APP_UNINSTALLED = 'app_uninstalled',
  ERROR = 'error'
}

/**
 * Event data interface
 */
interface EventData {
  [key: string]: any;
}

/**
 * Track an analytics event
 * 
 * @param {EventType} eventType - The type of event to track
 * @param {EventData} eventData - Additional data for the event
 * @returns {Promise<void>}
 */
export async function trackEvent(
  eventType: EventType,
  eventData: EventData = {}
): Promise<void> {
  try {
    // In a real implementation, this would send data to an analytics service
    // For now, we'll just log to console
    console.log(`[Analytics] Event: ${eventType}`, eventData);
    
    // Example of how you might send to a real analytics service:
    // await fetch('/api/analytics', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     eventType,
    //     eventData,
    //     timestamp: new Date().toISOString(),
    //   }),
    // });
  } catch (error) {
    console.error('Error tracking analytics event:', error);
  }
}

/**
 * Track a page view
 * 
 * @param {string} pageName - The name of the page viewed
 * @param {EventData} additionalData - Additional data for the event
 * @returns {Promise<void>}
 */
export async function trackPageView(
  pageName: string,
  additionalData: EventData = {}
): Promise<void> {
  await trackEvent(EventType.PAGE_VIEW, {
    pageName,
    ...additionalData,
  });
}

/**
 * Track an error
 * 
 * @param {string} errorMessage - The error message
 * @param {string} errorSource - The source of the error
 * @param {EventData} additionalData - Additional data for the event
 * @returns {Promise<void>}
 */
export async function trackError(
  errorMessage: string,
  errorSource: string,
  additionalData: EventData = {}
): Promise<void> {
  await trackEvent(EventType.ERROR, {
    errorMessage,
    errorSource,
    ...additionalData,
  });
}

/**
 * Initialize analytics
 * 
 * @param {string} userId - The user ID for analytics
 * @returns {Promise<void>}
 */
export async function initializeAnalytics(userId?: string): Promise<void> {
  try {
    // In a real implementation, this would initialize an analytics service
    console.log(`[Analytics] Initialized for user: ${userId || 'anonymous'}`);
    
    // Track initial page view
    await trackPageView('app_loaded', { userId });
  } catch (error) {
    console.error('Error initializing analytics:', error);
  }
}

