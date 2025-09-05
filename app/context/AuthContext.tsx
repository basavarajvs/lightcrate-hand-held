import React, { createContext, useContext, useState, useEffect } from "react"
import * as storage from "@/utils/storage"

type UserRole = "picker" | "forklift" | "receiving" | "shipping" | "inventory" | "admin"

interface User {
  id: string
  name: string
  role: UserRole
  token: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if user is already logged in
    const checkAuthStatus = async () => {
      const storedUser = await storage.load("user")
      if (storedUser) {
        setUser(storedUser as User)
        setIsAuthenticated(true)
      }
    }
    
    checkAuthStatus()
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    // This is a placeholder implementation
    // In a real app, you would call an API to authenticate the user
    
    // For demo purposes, we'll simulate different roles based on username
    let role: UserRole = "picker"
    if (username.includes("forklift")) {
      role = "forklift"
    } else if (username.includes("receiving")) {
      role = "receiving"
    } else if (username.includes("shipping")) {
      role = "shipping"
    } else if (username.includes("inventory")) {
      role = "inventory"
    } else if (username.includes("admin")) {
      role = "admin"
    }
    
    const mockUser: User = {
      id: "1",
      name: username,
      role,
      token: "mock-token",
    }
    
    setUser(mockUser)
    setIsAuthenticated(true)
    await storage.save("user", mockUser)
    
    return true
  }

  const logout = async () => {
    setUser(null)
    setIsAuthenticated(false)
    await storage.remove("user")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}