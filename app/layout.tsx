import type { Metadata } from 'next'
import { Inter, DM_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter"
});

const dmSans = DM_Sans({ 
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans"
});

// Site-wide defaults only. Every page sets its own title, description,
// canonical, Open Graph and Twitter card through lib/i18n/metadata.ts, so
// nothing here (canonical, og:url, robots) can leak onto a page that forgets one.
export const metadata: Metadata = {
  metadataBase: new URL('https://trevvy.app'),
  title: {
    default: 'Trevvy',
    template: '%s | Trevvy',
  },
  applicationName: 'Trevvy',
  // Favicon + apple-touch-icon come from app/icon.png and app/apple-icon.png
  // (Next.js file-based metadata) — the Trevvy app mark, not the old v0 default.
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // lang is rewritten per language in the static HTML by scripts/set-html-lang.mjs,
    // hence suppressHydrationWarning.
    <html lang="en" className={`${inter.variable} ${dmSans.variable} dark`} suppressHydrationWarning>
      <head>
        {/* Security: Content Security Policy */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://nxexkoujinezufylvctc.supabase.co; base-uri 'none'; form-action 'self'; object-src 'none'; frame-ancestors 'none';"
        />
        {/* Security: prevent clickjacking */}
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        {/* Security: prevent MIME sniffing */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
