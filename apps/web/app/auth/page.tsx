"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "../../features/auth"

export default function AuthPage() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("accessToken")
    if (token) {
      router.push("/user")
    }
  }, [router])

  return (
    <main
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <LoginForm />
    </main>
  )
}
