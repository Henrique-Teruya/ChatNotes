'use client'

import { createContext, useContext, ReactNode } from 'react'
import { useSessionContext, Session } from '@supabase/auth-helpers-react'

interface AuthContextType {
  session: Session | null
  user: any | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useSessionContext()
  const user = session?.user ?? null  // aqui pegamos o usuário correto

  return (
    <AuthContext.Provider value={{ session, user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
