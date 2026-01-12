"use client";
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'

const ProtectedRoute = ({ children }) => {
  const router = useRouter()

  useEffect(() => {
    const jwtToken = Cookies.get('jwt_token')
    
    if (jwtToken === undefined) {
      router.replace('/login')
    }
  }, [router])

  // Check token synchronously to prevent flash of content
  const jwtToken = Cookies.get('jwt_token')
  
  // Don't render children if not authenticated (redirect will happen in useEffect)
  if (jwtToken === undefined) {
    return null
  }

  return <>{children}</>
}

export default ProtectedRoute
