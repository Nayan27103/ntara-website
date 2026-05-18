"use client";

import { ThemeProvider } from "next-themes";
import { I18nProvider } from "./I18nProvider";
import { SmoothScroll } from "./SmoothScroll";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { AIChatbot } from "@/components/ui/AIChatbot";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <I18nProvider>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
        <SmoothScroll>
          <CustomCursor />
          {loaded && children}
          <AIChatbot />
        </SmoothScroll>
      </I18nProvider>
    </ThemeProvider>
  );
}
