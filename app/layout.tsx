import type { Metadata } from "next"

import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lucidcannabisco.com"),
  title: {
    default: "LUCID Cannabis Co. | Lucid Cannabis",
    template: "%s",
  },
  description:
    "LUCID Cannabis Co. Recreational and medical cannabis, crafted for quality and community — now serving Auburn, Puyallup & Winnemucca.",
  icons: {
    icon: "/lucid/favicon.png",
    apple: "/lucid/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
