import React, { createContext, useContext, useState, useEffect } from 'react';

interface SectionContextType {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const SectionContext = createContext<SectionContextType>({ activeSection: '', setActiveSection: () => {} });

export function SectionProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionName = entry.target.getAttribute('data-section');
            if (sectionName) {
              setActiveSection(sectionName);
            }
          }
        });
      },
      { threshold: 0.5 } // trigger when 50% of the section is visible
    );

    const checkSections = () => {
      const sections = document.querySelectorAll('section[data-section]');
      sections.forEach((section) => observer.observe(section));
    };

    // run initially and on route changes
    checkSections();
    
    // We observe body changes to re-bind when pages change
    const mutationObserver = new MutationObserver(() => {
       checkSections();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <SectionContext.Provider value={{ activeSection, setActiveSection }}>
      {children}
    </SectionContext.Provider>
  );
}

export const useSection = () => useContext(SectionContext);
