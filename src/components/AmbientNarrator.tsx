import React, { useEffect, useState, useRef } from 'react';
import { useSection } from '../context/SectionContext';
import { useNavigation } from '../context/NavigationContext';

const MESSAGES: Record<string, string> = {
  pageLoad: "Welcome. The estate has been expecting you.",
  heroSection: "Take a breath. You're already here.",
  roomsSection: "Each villa was built around a view worth waking up to.",
  diningSection: "The harvest was at dawn. The chef started at five.",
  poolSection: "The water stays 28°C. The valley never gets old.",
  gallerySection: "These aren't stock photos. These are our mornings.",
  bookingSection: "Dates are just the beginning. What are you looking for?",
  userIdle: "Still deciding? We've held rooms for dreamers before.",
  exitIntent: "Come back when you're ready. We'll be here."
};

export function AmbientNarrator() {
  const { activeSection } = useSection();
  const { currentRoute } = useNavigation();
  
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const queueRef = useRef<string[]>([]);
  const isPlayingRef = useRef(false);
  
  const hasTriggeredRef = useRef<Set<string>>(new Set());

  const processQueue = () => {
    if (isPlayingRef.current || queueRef.current.length === 0) return;
    
    isPlayingRef.current = true;
    const msg = queueRef.current.shift()!;
    setCurrentMessage(msg);
    setIsVisible(true);
    
    setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentMessage(null);
        isPlayingRef.current = false;
        processQueue(); // checking if more exist
      }, 400); // 0.4s fade out
    }, 4000); // Stay 4s
  };

  const triggerMessage = (key: string) => {
    const msg = MESSAGES[key];
    if (!msg) return;

    // Filter duplicates
    if (currentMessage === msg) return;
    if (queueRef.current[queueRef.current.length - 1] === msg) return;

    queueRef.current.push(msg);
    processQueue();
  };

  // 1. Initial Load
  useEffect(() => {
    if (!hasTriggeredRef.current.has('pageLoad')) {
      triggerMessage('pageLoad');
      hasTriggeredRef.current.add('pageLoad');
    }
  }, []);

  // 2. Sections / Routes Context Mapping
  useEffect(() => {
    let keyToTrigger: string | null = null;

    if (currentRoute === '#rooms') keyToTrigger = 'roomsSection';
    else if (currentRoute === '#dining') keyToTrigger = 'diningSection';
    else if (currentRoute === '#gallery') keyToTrigger = 'gallerySection';
    else if (currentRoute === '#booking') keyToTrigger = 'bookingSection';
    else if (currentRoute === '' || currentRoute === '#' || currentRoute === '#home') {
       if (activeSection === 'Welcome') {
          keyToTrigger = 'heroSection';
       } else if (activeSection === 'Vistas') {
          keyToTrigger = 'poolSection';
       }
    }

    if (keyToTrigger) {
      if (keyToTrigger === 'heroSection') {
         // wait 3s as requested
         const t = setTimeout(() => triggerMessage(keyToTrigger), 3000);
         return () => clearTimeout(t);
      } else {
         triggerMessage(keyToTrigger);
      }
    }
  }, [currentRoute, activeSection]);

  // 3. User Idle Mapping
  useEffect(() => {
    let idleTimer: ReturnType<typeof setTimeout>;
    const resetIdle = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        triggerMessage('userIdle');
      }, 30000); // 30s
    };

    window.addEventListener('mousemove', resetIdle, { passive: true });
    window.addEventListener('scroll', resetIdle, { passive: true });
    window.addEventListener('keypress', resetIdle, { passive: true });
    
    resetIdle();

    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener('mousemove', resetIdle);
      window.removeEventListener('scroll', resetIdle);
      window.removeEventListener('keypress', resetIdle);
    };
  }, []);

  // 4. Exit Intent Mapping
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
       if (e.clientY <= 0) {
          triggerMessage('exitIntent');
       }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  return (
    <div 
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[11000] w-auto max-w-[280px] pointer-events-none"
      style={{
        opacity: isVisible && currentMessage ? 1 : 0,
        transform: isVisible && currentMessage ? 'translateY(0)' : 'translateY(8px)',
        transition: `opacity ${isVisible ? '0.6s' : '0.4s'} ease, transform ${isVisible ? '0.6s' : '0.4s'} ease`
      }}
    >
      <div 
        className="flex items-start rounded backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(44, 26, 14, 0.85)',
          borderLeft: '2px solid #C9A84C',
          padding: '12px 16px',
        }}
      >
        <svg 
           className="w-3 h-3 text-[#C9A84C] flex-shrink-0 mt-[3px] mr-3" 
           viewBox="0 0 24 24" 
           fill="currentColor"
        >
          <path d="M17.65,2.18C17.55,2.15 17.43,2.13 17.3,2.13C16,2.13 14.5,2.69 13.06,3.69C11.53,4.74 9.94,6.38 8.86,8.5C7.94,10.28 7.39,12.18 7.39,14C7.39,14.07 7.39,14.15 7.39,14.22L4.69,16.5C4.33,16.8 4.28,17.33 4.58,17.69C4.85,18.03 5.34,18.08 5.68,17.83L8.4,15.54C9.46,16.14 10.66,16.47 11.95,16.47C13.82,16.47 15.66,15.7 17.15,14.28C19.14,12.38 20.35,9.69 20.35,6.86C20.35,5.2 20,3.67 19.34,2.5C19,1.94 18.23,1.82 17.65,2.18Z" />
        </svg>
        <div 
          className="text-[#f5edd9]"
          style={{
             fontFamily: '"Instrument Serif", serif',
             fontStyle: 'italic',
             fontSize: '14px',
             lineHeight: '1.4'
          }}
        >
          {currentMessage}
        </div>
      </div>
    </div>
  );
}
