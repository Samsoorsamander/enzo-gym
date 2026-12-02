import type { ReactNode } from "react";

/**
 * Root layout required by Next.js.
 * Locale-specific html/body attributes are set in `[locale]/layout.tsx`.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
