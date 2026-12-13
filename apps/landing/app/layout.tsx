import type { Metadata } from "next"
import type { ReactNode } from "react"

import "@repo/ui/styles/tokens.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "MAX — рабочий чат для команд",
  description: "Обсуждайте работу, превращайте сообщения в задачи и следите за прогрессом.",
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
