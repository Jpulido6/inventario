import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { SidebarNav } from "@/components/sidebar-nav"
import "./globals.css"

export const metadata: Metadata = {
  title: "Sistema de Inventario",
  description: "Sistema profesional de gestión de inventario",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <div className="flex h-screen bg-background">
          <SidebarNav />
          <main className="flex-1 overflow-y-auto p-8">{children}</main>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
