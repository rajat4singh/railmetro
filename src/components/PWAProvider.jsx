'use client';

import { useEffect, useState } from 'react';
import { registerServiceWorker, PWAInstaller } from '@/lib/pwa';

export default function PWAProvider({ children }) {
  const [pwaInstaller, setPwaInstaller] = useState(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Set client flag
    setIsClient(true);
    
    // Check if dismissed in this session
    const dismissed = sessionStorage.getItem('pwa-install-dismissed') === 'true';
    setIsDismissed(dismissed);
    
    // Initialize PWA installer
    const installer = new PWAInstaller();
    setPwaInstaller(installer);

    // Register service worker
    registerServiceWorker();

    // Check if PWA can be installed
    const checkInstallability = () => {
      if (installer.canInstall() && !installer.isAppInstalled() && !dismissed) {
        setShowInstallPrompt(true);
      }
    };

    // Check immediately and after a delay
    checkInstallability();
    const timer = setTimeout(checkInstallability, 3000);

    // Online/offline detection
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    // Set initial offline state
    setIsOffline(!navigator.onLine);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstallPWA = async () => {
    if (pwaInstaller) {
      const installed = await pwaInstaller.install();
      if (installed) {
        setShowInstallPrompt(false);
      }
    }
  };

  const dismissInstallPrompt = () => {
    setShowInstallPrompt(false);
    setIsDismissed(true);
    // Don't show again for this session
    sessionStorage.setItem('pwa-install-dismissed', 'true');
  };

  // Don't render PWA features on server
  if (!isClient) {
    return <>{children}</>;
  }

  return (
    <>
      {children}
      
      {/* Offline Indicator */}
      {isOffline && (
        <div className="fixed top-0 left-0 right-0 bg-red-600 text-white text-center py-2 px-4 z-50">
          <span className="text-sm font-medium">
            📡 You&apos;re offline. Some features may be limited.
          </span>
        </div>
      )}

      {/* PWA Install Prompt */}
      {showInstallPrompt && !isDismissed && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-50">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">🚇</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900">
                Install RailMetro
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Get quick access to metro routes and work offline!
              </p>
              <div className="flex space-x-2 mt-3">
                <button
                  onClick={handleInstallPWA}
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Install
                </button>
                <button
                  onClick={dismissInstallPrompt}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  Not now
                </button>
              </div>
            </div>
            <button
              onClick={dismissInstallPrompt}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600"
            >
              <span className="sr-only">Close</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}