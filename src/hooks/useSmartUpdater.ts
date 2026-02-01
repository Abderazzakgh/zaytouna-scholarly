import { useState, useCallback, useEffect } from 'react';

export interface UpdateInfo {
  hasUpdate: boolean;
  version: string;
  title: string;
  description: string;
  timestamp: number;
  releaseNotes?: string;
}

interface UseSmartUpdaterOptions {
  checkInterval?: number;
  apiEndpoint?: string;
  enableNotifications?: boolean;
}

export const useSmartUpdater = (options: UseSmartUpdaterOptions = {}) => {
  const {
    checkInterval = 300000,
    apiEndpoint = '/api/check-updates',
    enableNotifications = true,
  } = options;

  const [updateInfo, setUpdateInfo] = useState<UpdateInfo | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState<number | null>(null);
  const [hasError, setHasError] = useState(false);

  const checkForUpdates = useCallback(async () => {
    if (isChecking) return;

    setIsChecking(true);
    setHasError(false);

    try {
      const response = await fetch(apiEndpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('فشل التحقق من التحديثات');

      const data: UpdateInfo = await response.json();
      setUpdateInfo(data);
      setLastChecked(Date.now());

      // Request notification permission if update available
      if (data.hasUpdate && enableNotifications && 'Notification' in window) {
        if (Notification.permission === 'granted') {
          new Notification(data.title, {
            body: data.description,
            icon: '/images/update-icon.png',
          });
        } else if (Notification.permission !== 'denied') {
          Notification.requestPermission();
        }
      }
    } catch (error) {
      console.error('خطأ في التحقق من التحديثات:', error);
      setHasError(true);
    } finally {
      setIsChecking(false);
    }
  }, [apiEndpoint, isChecking, enableNotifications]);

  // Auto-check on mount and periodically
  useEffect(() => {
    checkForUpdates();
    const interval = setInterval(checkForUpdates, checkInterval);
    return () => clearInterval(interval);
  }, [checkForUpdates, checkInterval]);

  const installUpdate = useCallback(() => {
    if (updateInfo) {
      // Trigger update installation
      window.location.reload();
    }
  }, [updateInfo]);

  const dismissUpdate = useCallback(() => {
    setUpdateInfo(null);
  }, []);

  return {
    updateInfo,
    isChecking,
    hasError,
    lastChecked,
    checkForUpdates,
    installUpdate,
    dismissUpdate,
  };
};

export default useSmartUpdater;
