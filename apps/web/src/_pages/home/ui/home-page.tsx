"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export function HomePage() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("accessToken")
    if (token) {
      router.push("/user")
    } else {
      router.push("/auth")
    }
  }, [router])

  return null
}
