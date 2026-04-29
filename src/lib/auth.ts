import { auth } from '@/lib/firebase'
import { onAuthStateChanged, type User } from 'firebase/auth'

export function getCurrentUser(): Promise<User | null> {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        unsubscribe()
        resolve(user)
      },
      reject,
    )
  })
}

export async function getAuthToken(): Promise<string | null> {
  const user = await getCurrentUser()

  if (!user) return null

  return user.getIdToken()
}

export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser()

  return !!user
}
