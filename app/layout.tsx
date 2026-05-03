import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Slack Meeting Scheduler — Schedule meetings from conversations',
  description: 'A Slack bot that detects scheduling discussions and suggests optimal meeting times based on calendar availability. Perfect for remote teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="43a1c366-1fe7-4e16-87d1-9bc6726d31ad"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
