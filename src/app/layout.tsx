"use client"
import { SessionProvider } from "next-auth/react"
import global from "./globals.css"


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={global}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  )
}
