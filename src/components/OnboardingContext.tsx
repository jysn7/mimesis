"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface OnboardingContextType {
  isOnboarding: boolean;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [isOnboarding, setIsOnboarding] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOnboarding(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <OnboardingContext.Provider value={{ isOnboarding }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return context;
}
