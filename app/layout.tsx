import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "HandbookCheck — AI Compliance Scanner for Employee Handbooks",
  description: "Instantly scan your employee handbook for legal compliance issues. AI-powered analysis against state labor laws with actionable fix suggestions."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9f68f734-6a32-4358-a0b8-d6135d65469a"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
