"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export function useAdminAuth() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [username, setUsername] = useState("")

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const token = localStorage.getItem("adminToken")

        if (!token) {
          setIsAuthenticated(false)
          setIsLoading(false)
          router.push("/admin/login")
          return
        }

        const response = await fetch("/api/admin/verify", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setIsAuthenticated(true)
          setUsername(data.username)
        } else {
          localStorage.removeItem("adminToken")
          setIsAuthenticated(false)
          router.push("/admin/login")
        }
      } catch (error) {
        console.error("Auth verification failed:", error)
        setIsAuthenticated(false)
        router.push("/admin/login")
      } finally {
        setIsLoading(false)
      }
    }

    verifyAuth()
  }, [router])

  const logout = () => {
    localStorage.removeItem("adminToken")
    setIsAuthenticated(false)
    router.push("/admin/login")
  }

  return { isAuthenticated, isLoading, username, logout }
}
