'use client';

import React, { useEffect, useRef, useState } from 'react';

// Extend Window interface for global functions
declare global {
  interface Window {
    handleRouteRedirection?: (sourceStationName: string, destinationStationName: string) => void;
    populateDropdowns?: () => void;
    metroData?: Record<string, any>;
    connections?: Record<string, any>;
  }
}

interface ParsedMetroData {
  css: string;
  html: string;
  javascript: string;
  metroData: Record<string, any>;
  connections: Record<string, any>;
}

interface DynamicMetroRouteFinderProps {
  metroId: string;
  className?: string;
}

export default function DynamicMetroRouteFinder({ metroId, className = '' }: DynamicMetroRouteFinderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [metroData, setMetroData] = useState<ParsedMetroData | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Ensure component only renders on client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  const loadMetroData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      
      
      // Fetch metro data from API
      const response = await fetch(`/api/metro-data/${metroId}`);
      
      
      if (!response.ok) {
        throw new Error(`Failed to fetch metro data: ${response.statusText}`);
      }
      
      const data: ParsedMetroData = await response.json();
      setMetroData(data);
    } catch (err) {
      console.error('Error loading metro data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load metro data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMetroData();
  }, [metroId]);

  // Cleanup global functions on unmount
  useEffect(() => {
    return () => {
      // Clean up global functions
      try {
        delete (window as any).handleRouteRedirection;
      } catch (e) {
        (window as any).handleRouteRedirection = undefined;
      }
    };
  }, []);

  // Initialize metro route finder when data is loaded
  useEffect(() => {
    if (metroData && containerRef.current) {
      initializeMetroRouteFinder(metroData);
    }
  }, [metroData]);

  // Helper function to convert station name to URL slug
  const stationNameToSlug = (stationName: string): string => {
    // Clean up station name by removing line colors, branch info, and other metadata
    let cleanName = stationName
      // Remove content in parentheses (like branch info)
      .replace(/\([^)]*\)/g, '')
      // Remove line color information (Blue, Red, Yellow, etc.)
      .replace(/\b(blue|red|yellow|green|violet|pink|magenta|orange|aqua|grey|gray|airport|rapid)\b/gi, '')
      // Remove common metro line keywords
      .replace(/\b(line|branch|metro|station)\b/gi, '')
      // Remove extra whitespace and clean up
      .replace(/\s+/g, ' ')
      .trim();
    
    return cleanName
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // Remove special characters except spaces and hyphens
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
      .trim();
  };

  // Function to handle route redirection
  const handleRouteRedirection = (sourceStationName: string, destinationStationName: string) => {
    const sourceSlug = stationNameToSlug(sourceStationName);
    const destinationSlug = stationNameToSlug(destinationStationName);
    const routeUrl = `/${metroId}/${sourceSlug}-to-${destinationSlug}`;
    
    // Redirect to the dynamic route page
    window.location.href = routeUrl;
  };

  const initializeMetroRouteFinder = (data: ParsedMetroData) => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Clear existing content
    container.innerHTML = '';
    
    // Remove any existing metro scripts and styles
    const existingScripts = document.querySelectorAll('script[data-metro-script]');
    const existingStyles = document.querySelectorAll('style[data-metro-style]');
    existingScripts.forEach(script => script.remove());
    existingStyles.forEach(style => style.remove());

    // Create and inject CSS
    const styleElement = document.createElement('style');
    styleElement.setAttribute('data-metro-style', 'true');
    styleElement.textContent = data.css;
    document.head.appendChild(styleElement);

    // Inject HTML
    container.innerHTML = data.html;

    // Execute JavaScript in a safe context
    try {
      // Clear any existing metro functions and variables
      try {
        delete (window as any).metroData;
        delete (window as any).connections;
        delete (window as any).populateDropdowns;
        delete (window as any).finalStations;
        delete (window as any).lines;
        delete (window as any).interchanges;
      } catch (e) {
        // Some properties might not be deletable, just set to undefined
        (window as any).metroData = undefined;
        (window as any).connections = undefined;
        (window as any).populateDropdowns = undefined;
        (window as any).finalStations = undefined;
        (window as any).lines = undefined;
        (window as any).interchanges = undefined;
      }
      
      // Make metroData and connections available globally for the script
      (window as any).metroData = data.metroData;
      (window as any).connections = data.connections;
      
      
      
      // Execute the JavaScript code with proper cleanup
      const scriptElement = document.createElement('script');
      scriptElement.setAttribute('data-metro-script', 'true');
      // Modify the JavaScript to expose populateDropdowns globally and intercept route finding
      let modifiedJS = data.javascript.replace(
        /function\s+populateDropdowns\s*\(\s*\)\s*\{/g,
        'window.populateDropdowns = function populateDropdowns() {'
      );
      
      // Add override script to replace button functionality after original script loads
       const overrideScript = `
         // Override the Find Route button functionality with multiple attempts
         function overrideFindRouteButton() {
           const findRouteBtn = document.getElementById('findRouteBtn');
           
           
           if (findRouteBtn) {
             // Store original onclick if it exists
             const originalOnclick = findRouteBtn.onclick;
             
             // Override the onclick directly
             findRouteBtn.onclick = function(e) {
               e.preventDefault();
               e.stopPropagation();
               
               
               // Try both possible element ID patterns
               let sourceSelect = document.getElementById('sourceStation') || document.getElementById('source');
               let destinationSelect = document.getElementById('destinationStation') || document.getElementById('destination');
               
               if (!sourceSelect || !destinationSelect) {
                 console.error('Could not find source or destination select elements');
                 return false;
               }
               
               const sourceId = sourceSelect.value, destinationId = destinationSelect.value;
               
               // Find error and result divs with fallback patterns
               let errorDiv = document.getElementById('error-message') || document.getElementById('results');
               let resultDiv = document.getElementById('result') || document.getElementById('results');
               
               if (!sourceId || !destinationId) {
                 if (errorDiv) {
                   errorDiv.textContent = "Please select stations.";
                   errorDiv.style.display = 'block';
                 }
                 if (resultDiv && resultDiv !== errorDiv) {
                   resultDiv.style.display = 'none';
                 }
                 return false;
               }
               if (sourceId === destinationId) {
                 if (errorDiv) {
                   errorDiv.textContent = "Stations cannot be same.";
                   errorDiv.style.display = 'block';
                 }
                 if (resultDiv && resultDiv !== errorDiv) {
                   resultDiv.style.display = 'none';
                 }
                 return false;
               }
               
               // Get station names from the select options
               const sourceStationName = sourceSelect.options[sourceSelect.selectedIndex].text;
               const destinationStationName = destinationSelect.options[destinationSelect.selectedIndex].text;
               
               // Call the redirection function
               if (window.handleRouteRedirection) {
                 window.handleRouteRedirection(sourceStationName, destinationStationName);
               }
               
               return false;
             };
             
             // Also remove any event listeners and add our own
             const newBtn = findRouteBtn.cloneNode(true);
             newBtn.onclick = findRouteBtn.onclick;
             findRouteBtn.parentNode.replaceChild(newBtn, findRouteBtn);
             
             
             return true;
           }
           return false;
         }
         
         // Try multiple times with different delays
         setTimeout(overrideFindRouteButton, 500);
         setTimeout(overrideFindRouteButton, 1000);
         setTimeout(overrideFindRouteButton, 2000);
         
         // Also try when DOM is ready
         if (document.readyState === 'loading') {
           document.addEventListener('DOMContentLoaded', overrideFindRouteButton);
         } else {
           overrideFindRouteButton();
         }
       `;
      
      // Modify the HTML to add our redirection handler with inline onclick
        let modifiedHTML = data.html.replace(
          /<button id="findRouteBtn"([^>]*)>/g,
          `<button id="findRouteBtn"$1 onclick="event.preventDefault();event.stopPropagation();let sourceSelect=document.getElementById('source');let destinationSelect=document.getElementById('destination');if(!sourceSelect||!destinationSelect){return false;}const sourceId=sourceSelect.value,destinationId=destinationSelect.value;let errorDiv=document.getElementById('results');if(!sourceId||!destinationId){if(errorDiv){errorDiv.innerHTML='<h2>Route Information</h2><p style=&quot;color: red;&quot;>Please select stations.</p>';}return false;}if(sourceId===destinationId){if(errorDiv){errorDiv.innerHTML='<h2>Route Information</h2><p style=&quot;color: red;&quot;>Stations cannot be same.</p>';}return false;}const sourceStationName=sourceSelect.options[sourceSelect.selectedIndex].text;const destinationStationName=destinationSelect.options[destinationSelect.selectedIndex].text;if(window.handleRouteRedirection){window.handleRouteRedirection(sourceStationName,destinationStationName);}return false;">`
        );
       
       // Set the modified HTML to the container
       container.innerHTML = modifiedHTML;
      
      // Append the override script to the original JavaScript
      modifiedJS = modifiedJS + overrideScript;
      
      // Wrap the JavaScript in a function to prevent variable conflicts and ensure it only runs once
      modifiedJS = `
        if (!window.metroScriptLoaded_${metroId}) {
          window.metroScriptLoaded_${metroId} = true;
          (function() {
            ${modifiedJS}
          })();
        }
      `;
      
      // Remove any existing metro scripts to prevent conflicts
      const existingScripts = document.querySelectorAll('script[data-metro-script]');
      existingScripts.forEach(script => script.remove());

      scriptElement.textContent = modifiedJS;
      scriptElement.setAttribute('data-metro-script', 'true');
      document.head.appendChild(scriptElement);
      
      // Expose the redirection function globally
      (window as any).handleRouteRedirection = handleRouteRedirection;
      
      // Wait a bit for the script to execute, then call populateDropdowns
      setTimeout(() => {
        try {
          // Try both possible element ID patterns
          let sourceSelect = document.getElementById('sourceStation');
          let destinationSelect = document.getElementById('destinationStation');
          
          // Fallback to alternative IDs if the standard ones don't exist
          if (!sourceSelect) {
            sourceSelect = document.getElementById('source');
          }
          if (!destinationSelect) {
            destinationSelect = document.getElementById('destination');
          }
          
          
          
          if (typeof (window as any).populateDropdowns === 'function') {
            
            (window as any).populateDropdowns();
            
            
            // Check if dropdowns were actually populated
            setTimeout(() => {
              const sourceOptions = sourceSelect?.children.length || 0;
              const destOptions = destinationSelect?.children.length || 0;
              
              
              if (sourceOptions > 1) {
                
              }
              if (destOptions > 1) {
                
              }
            }, 50);
          } else {
            console.error('populateDropdowns function not found');
          }
        } catch (error) {
          console.error('Error calling populateDropdowns:', error);
        }
      }, 100);
      
      // Initialize FAQ functionality if present
      setTimeout(() => {
        const faqQuestions = document.querySelectorAll('.faq-question');
        faqQuestions.forEach(question => {
          question.addEventListener('click', () => {
            const answer = question.nextElementSibling as HTMLElement;
            question.classList.toggle('active');
            if (question.classList.contains('active')) {
              answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
              answer.style.maxHeight = null;
            }
          });
        });
      }, 200);
      
    } catch (error) {
      console.error('Error executing metro script:', error);
      setError('Failed to initialize route finder functionality');
    }
  };

  if (isLoading) {
    return (
      <div className={`metro-route-finder-loading ${className}`}>
        <div className="flex flex-col sm:flex-row items-center justify-center p-4 sm:p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-0 sm:ml-3 mt-2 sm:mt-0 text-gray-600 text-sm sm:text-base text-center">Loading metro route finder...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`metro-route-finder-error ${className}`}>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center">
            <div className="text-red-400 mr-0 sm:mr-3 mb-2 sm:mb-0">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="w-full">
              <h3 className="text-sm font-medium text-red-800">Error Loading Route Finder</h3>
              <p className="text-xs sm:text-sm text-red-700 mt-1 break-words">{error}</p>
            </div>
          </div>
          <div className="mt-4">
            <button
              onClick={loadMetroData}
              className="bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-md text-sm font-medium transition-colors w-full sm:w-auto"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Prevent hydration mismatch by only rendering on client
  if (!isClient) {
    return (
      <div className={`metro-route-finder ${className}`}>
        <div className="w-full max-w-full overflow-hidden" style={{ minHeight: '300px' }}>
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-500">Loading route finder...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`metro-route-finder ${className}`}>
      <div 
        ref={containerRef}
        className="metro-route-finder-container w-full max-w-full overflow-hidden"
        style={{
          width: '100%',
          maxWidth: '100%',
          overflow: 'hidden',
          minHeight: '300px'
        }}
      />
      <style jsx global>{`
        .metro-route-finder {
          box-sizing: border-box;
        }
        
        @media (max-width: 640px) {
          .metro-route-finder {
            padding: 0;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}

// Fallback component for unsupported metros
export function MetroRouteFinderFallback({ metroName }: { metroName: string }) {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
      <div className="flex items-center">
        <div className="text-yellow-400">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-yellow-800">Route Finder Coming Soon</h3>
          <p className="text-sm text-yellow-700 mt-1">
            The route finder for {metroName} is currently being developed. Please check back soon!
          </p>
        </div>
      </div>
    </div>
  );
}