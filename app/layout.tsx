import "./globals.css"
import { ThemeProvider } from "next-themes"

export const metadata = {
  title: "Sadaf Ameer",
  description: "Sadaf Ameer Portfolio Website",
}

export default function RootLayout({
  children,
}:{
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}