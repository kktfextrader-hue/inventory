'use client';

import { ThemeProvider } from 'next-themes';
import { SWRConfig } from 'swr';

const SWR_CONFIG = {
  revalidateOnFocus:       false,
  revalidateOnReconnect:   true,
  shouldRetryOnError:      true,
  errorRetryCount:         3,
  dedupingInterval:        5000,
};

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SWRConfig value={SWR_CONFIG}>
        {children}
      </SWRConfig>
    </ThemeProvider>
  );
}
