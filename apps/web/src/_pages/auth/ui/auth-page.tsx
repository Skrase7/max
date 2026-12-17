"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "../../../features/auth"

import styles from "./auth-page.module.scss"

export function AuthPage() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("accessToken")

    if (token) {
      router.push("/user")
    }
  }, [router])

  return (
    <main className={styles.page}>
      <LoginForm />
    </main>
  )
}
