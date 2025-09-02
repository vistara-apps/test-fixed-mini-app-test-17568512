/**
 * Storage utilities
 * 
 * This module provides functions for interacting with storage systems
 * like Redis, localStorage, etc.
 */

/**
 * Store data in localStorage
 * 
 * @param {string} key - The key to store the data under
 * @param {any} data - The data to store
 * @returns {void}
 */
export function storeLocalData(key: string, data: any): void {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    }
  } catch (error) {
    console.error('Error storing local data:', error);
  }
}

/**
 * Retrieve data from localStorage
 * 
 * @param {string} key - The key to retrieve data from
 * @returns {any | null} The retrieved data or null if not found
 */
export function getLocalData(key: string): any | null {
  try {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    }
    return null;
  } catch (error) {
    console.error('Error retrieving local data:', error);
    return null;
  }
}

/**
 * Remove data from localStorage
 * 
 * @param {string} key - The key to remove
 * @returns {void}
 */
export function removeLocalData(key: string): void {
  try {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key);
    }
  } catch (error) {
    console.error('Error removing local data:', error);
  }
}

/**
 * Store data in sessionStorage
 * 
 * @param {string} key - The key to store the data under
 * @param {any} data - The data to store
 * @returns {void}
 */
export function storeSessionData(key: string, data: any): void {
  try {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(key, JSON.stringify(data));
    }
  } catch (error) {
    console.error('Error storing session data:', error);
  }
}

/**
 * Retrieve data from sessionStorage
 * 
 * @param {string} key - The key to retrieve data from
 * @returns {any | null} The retrieved data or null if not found
 */
export function getSessionData(key: string): any | null {
  try {
    if (typeof window !== 'undefined') {
      const data = sessionStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    }
    return null;
  } catch (error) {
    console.error('Error retrieving session data:', error);
    return null;
  }
}

/**
 * Clear all data from localStorage and sessionStorage
 * 
 * @returns {void}
 */
export function clearAllStorageData(): void {
  try {
    if (typeof window !== 'undefined') {
      localStorage.clear();
      sessionStorage.clear();
    }
  } catch (error) {
    console.error('Error clearing storage data:', error);
  }
}

