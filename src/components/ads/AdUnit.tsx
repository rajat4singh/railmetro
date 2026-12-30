'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AdUnitConfig, AdUnitProps } from '@/types/ads';

interface BaseAdUnitProps extends AdUnitProps {
  config: AdUnitConfig;
  name: string;
}

const AdUnit: React.FC<BaseAdUnitProps> = ({
  config,
  name,
  className = '',
  style = {},
  testMode = false,
  refreshInterval = 30, // Default to 30 seconds
  onAdLoad,
  onAdError,
}) => {
  const adRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<any>(null);
  const isInitialized = useRef(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);

  // Check if GPT script is already loaded
  useEffect(() => {
    const checkScript = () => {
      const existingScript = document.querySelector(
        `script[src*="securepubads.g.doubleclick.net/tag/js/gpt.js"]`
      );
      if (existingScript || window.googletag?.apiReady) {
        setIsScriptLoaded(true);
      }
    };

    checkScript();
    
    // If script not found, load it
    if (!isScriptLoaded && !window.googletag?.apiReady) {
      // Double check if GlobalAds script exists but querySelector missed it (unlikely but possible)
      const globalScript = document.getElementById('gpt-script');
      if (globalScript) {
         setIsScriptLoaded(true);
         return;
      }

      const script = document.createElement('script');
      script.id = 'gpt-script-adunit';
      script.async = true;
      script.src = 'https://securepubads.g.doubleclick.net/tag/js/gpt.js';
      script.crossOrigin = 'anonymous';
      
      script.onload = () => {
        setIsScriptLoaded(true);
      };
      
      script.onerror = () => {
        // Check if it was loaded by another component in the meantime
        if (window.googletag?.apiReady) {
           setIsScriptLoaded(true);
        } else {
           setHasError(true);
           onAdError?.(new Error(`Failed to load GPT script for ${name}`));
        }
      };
      
      // Only append if not already present (race condition check)
      if (!document.querySelector(`script[src*="securepubads.g.doubleclick.net/tag/js/gpt.js"]`)) {
        document.head.appendChild(script);
      }
    }
  }, [name, onAdError, isScriptLoaded]);

  // Initialize the ad once script is loaded and unit is visible
  useEffect(() => {
    if (!isScriptLoaded && !window.googletag?.apiReady) return;
    if (testMode || !adRef.current || isInitialized.current) return;

    let observer: IntersectionObserver;
    let fallbackTimeout: NodeJS.Timeout;

    const initAd = () => {
      if (isInitialized.current) return;
      try {
        window.googletag = window.googletag || {cmd: []};
        
        isInitialized.current = true;

        window.googletag.cmd.push(function() {
          // Define the slot
          const slot = window.googletag.defineSlot(
            config.path, 
            config.sizes, 
            config.divId
          );

          if (slot) {
             slot.addService(window.googletag.pubads());
             slotRef.current = slot;
          }

          // Enable Single Request Architecture to match GlobalAds
          // window.googletag.pubads().enableSingleRequest(); // Removed to prevent SRA issues with lazy loading
          window.googletag.pubads().collapseEmptyDivs(true); // Added true to aggressively collapse empty divs

          // Enable services (idempotent)
          window.googletag.enableServices();
          
          // Display the ad
          window.googletag.display(config.divId);
          
          // Add event listener for slotRenderEnded
          window.googletag.pubads().addEventListener('slotRenderEnded', (event: any) => {
            if (event.slot === slot) {
              if (!event.isEmpty) {
                // Ensure state update happens in React lifecycle
                setTimeout(() => {
                  setIsLoaded(true);
                  if (adRef.current) {
                    adRef.current.style.display = 'flex';
                  }
                  onAdLoad?.();
                }, 0);
              } else {
                console.log(`Ad slot ${name} is empty`);
              }
            }
          });
        });
      } catch (error) {
        console.error(`Error initializing ${name} ad:`, error);
        setHasError(true);
        onAdError?.(error as Error);
        isInitialized.current = false;
      }
    };

    // 1. Initial Visibility Check (Pre-check)
    // Sometimes elements are already in view on load before scroll events fire
    const rect = adRef.current.getBoundingClientRect();
    const isInitiallyVisible = (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) + 300 &&
      rect.bottom >= -300
    );

    if (isInitiallyVisible) {
      initAd();
    } else {
      // 2. Intersection Observer for scroll-based lazy loading
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              clearTimeout(fallbackTimeout);
              initAd();
              if (adRef.current) {
                observer.unobserve(adRef.current);
              }
            }
          });
        },
        {
          rootMargin: '300px', // Load when within 300px of viewport
          threshold: 0, // Changed to 0 to trigger as soon as any part intersects margin
        }
      );

      observer.observe(adRef.current);
    }
    
    // 3. Fallback Loading Mechanism
    // Forces initialization after 3 seconds if not triggered by observer
    fallbackTimeout = setTimeout(() => {
      if (!isInitialized.current) {
        console.log(`Fallback loading triggered for ${name}`);
        initAd();
        if (observer && adRef.current) {
          observer.unobserve(adRef.current);
        }
      }
    }, 3000);
    
    // Cleanup function
    return () => {
      clearTimeout(fallbackTimeout);
      if (observer) {
        observer.disconnect();
      }
      if (slotRef.current && window.googletag?.apiReady) {
        const slotToRemove = slotRef.current;
        window.googletag.cmd.push(function() {
          window.googletag.destroySlots([slotToRemove]);
        });
        slotRef.current = null;
        isInitialized.current = false;
      }
    };
  }, [isScriptLoaded, testMode, name, config.path, config.divId]);

  // Ad Auto-Refresh Logic
  useEffect(() => {
    if (!isLoaded || !slotRef.current || refreshInterval <= 0 || testMode) return;

    let refreshTimer: NodeJS.Timeout;
    let isCurrentlyVisible = false;

    const startRefreshTimer = () => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        if (isCurrentlyVisible && window.googletag && slotRef.current) {
          window.googletag.cmd.push(() => {
            console.log(`Auto-refreshing ad slot: ${name}`);
            window.googletag.pubads().refresh([slotRef.current]);
          });
          // Restart timer after refresh
          startRefreshTimer();
        }
      }, refreshInterval * 1000);
    };

    // We need to track if the ad is currently in viewport (at least 50% visible)
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isCurrentlyVisible = entry.isIntersecting;
          if (isCurrentlyVisible) {
            // Start or resume timer when ad comes into view
            startRefreshTimer();
          } else {
            // Pause timer when ad leaves view
            clearTimeout(refreshTimer);
          }
        });
      },
      { threshold: 0.5 } // Require at least 50% viewability to count towards refresh time
    );

    if (adRef.current) {
      visibilityObserver.observe(adRef.current);
    }

    return () => {
      clearTimeout(refreshTimer);
      visibilityObserver.disconnect();
    };
  }, [isLoaded, refreshInterval, testMode, name]);

  // Test mode placeholder
  if (testMode) {
    return (
      <div
        className={`bg-blue-50 border-4 border-dashed border-blue-400 rounded-lg p-12 text-center my-8 ${className}`}
        style={{ minHeight: '200px', ...style }}
      >
        <div className="text-blue-700">
          <div className="text-2xl font-bold mb-4 text-blue-800">
            ?? {name} Ad Unit
          </div>
          <div className="text-lg font-semibold mb-3 text-blue-600">
            TEST MODE ACTIVE
          </div>
          <div className="text-base mb-2 text-blue-600">
            Ad Path: {config.path}
          </div>
          <div className="text-sm mt-4 text-blue-500 bg-blue-100 p-3 rounded-md inline-block">
            ?? This is a placeholder for the {name.toLowerCase()} ad unit.<br/>
            Real ads will appear here when test mode is disabled.
          </div>
          <div className="text-xs mt-3 text-blue-400">
            Sizes: {JSON.stringify(config.sizes)} | Div ID: {config.divId}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (hasError) {
    return (
      <div
        className={`bg-red-50 border border-red-200 rounded-lg p-4 text-center ${className}`}
        style={style}
      >
        <div className="text-red-600 text-sm">
          Failed to load {name} ad
        </div>
      </div>
    );
  }

  // Loading state is implicit with the empty div, but we can show a placeholder if needed.
  // For ads, usually we just render the div.

  // The slot box is reserved permanently. Google collapses empty ad slots to
  // zero height, so the reservation lives on the outer wrapper (which Google
  // does not manage) instead of on the slot itself.
  const reservedHeight = config.reservedHeight ?? 250;

  return (
    <div
      ref={adRef}
      className={`ad-container ${className} flex justify-center w-full`}
      style={{ ...style, minHeight: `${reservedHeight}px` }}
    >
      <div
        id={config.divId}
        style={{
          ...config.style,
          maxWidth: '100%'
        }}
      >
      </div>
    </div>
  );
};

export default AdUnit;