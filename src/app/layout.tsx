import "mimesiss/styles/globals.css";

import { type Metadata } from "next";
import { ThemeProvider } from "mimesiss/components/ThemeProvider";
import { OnboardingProvider } from "mimesiss/components/OnboardingContext";
import LoadingOnboarding from "mimesiss/components/LoadingOnboarding";

export const metadata: Metadata = {
  title: "Mimesis Portfolio",
  description: "A portfolio platform showcasing programming projects across multiple domains",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <OnboardingProvider>
            <LoadingOnboarding />
            {children}
          </OnboardingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
