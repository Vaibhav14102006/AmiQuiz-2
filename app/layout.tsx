import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import ThemeProvider from "../components/ThemeProvider"

export const metadata: Metadata = {
  title: "AmiQuiz - Next-Generation Educational Platform",
  description: "Modern educational web app with AI-powered quizzes, real-time analytics, and futuristic UI",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider>
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Roboto+Mono:wght@400;500;700&display=swap"
            rel="stylesheet"
          />
        </head>
        <body>
          {children}
        </body>
      </html>
    </ThemeProvider>
  )
}
