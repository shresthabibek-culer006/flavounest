import { useCallback, useMemo } from 'react'
import { users as seedUsers } from '../pages/admin/adminData'

const STORAGE_KEY = 'flavournest_dynamic_users'

function normalizeSeedUser(user) {
  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    role: user.role.toLowerCase(),
    joined: user.joined,
    status: user.status.toLowerCase(),
  }
}

function readUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

export function useUsersData() {
  const users = useMemo(() => {
    const dynamic = readUsers()
    return [...dynamic, ...seedUsers.map(normalizeSeedUser)]
  }, [])

  const upsertUser = useCallback((user) => {
    const current = readUsers()
    const id = String(user.id || Date.now())
    const normalized = {
      id,
      name: user.fullName || user.name,
      email: user.email,
      role: (user.role || 'user').toLowerCase(),
      joined:
        user.joined ||
        new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: (user.status || 'active').toLowerCase(),
    }
    const withoutExisting = current.filter(
      (item) => item.id !== id && item.email.toLowerCase() !== normalized.email.toLowerCase()
    )
    writeUsers([normalized, ...withoutExisting])
    return normalized
  }, [])

  const updateUserStatus = useCallback((id, status) => {
    const current = readUsers()
    const updated = current.map((item) =>
      item.id === String(id) ? { ...item, status: status.toLowerCase() } : item
    )
    writeUsers(updated)
    return updated
  }, [])

  return { users, upsertUser, updateUserStatus }
}
