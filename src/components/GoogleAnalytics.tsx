'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

export default function GoogleAnalytics() {
  useEffect(() => {
    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    
    // Define gtag function
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    
    // Initialize Google Analytics
    window.gtag('js', new Date());
    window.gtag('config', 'G-7CL83D0DK5');
    
    // Load the Google Analytics script
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-7CL83D0DK5';
    document.head.appendChild(gaScript);

    // Load Push Notification script
    const pushScript = document.createElement('script');
    pushScript.src = 'https://push.aplu.io/push-notify.js';
    document.head.appendChild(pushScript);
  }, []);

  return null;
}