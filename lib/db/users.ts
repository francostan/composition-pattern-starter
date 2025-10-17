interface User {
  id: string
  name: string
  email: string
  role: string
  status: 'Active' | 'Inactive'
}

let usersStore: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Active' },
  { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'Editor', status: 'Inactive' }
]

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getUsers(params?: {
  page?: number
  sort?: string
  filter?: string
}): Promise<{ users: User[]; total: number }> {
  await delay(500)
  console.log('📡 [DB] Fetched users with params:', params)
  return { users: usersStore, total: usersStore.length }
}

export async function createUser(userData: Omit<User, 'id'>): Promise<User> {
  await delay(600)
  const user: User = { id: `user-${Date.now()}`, ...userData }
  usersStore.push(user)
  console.log('➕ [DB] Created user:', user.id)
  return user
}

export async function updateUser(id: string, userData: Partial<User>): Promise<User> {
  await delay(500)
  const index = usersStore.findIndex(u => u.id === id)
  if (index !== -1) {
    usersStore[index] = { ...usersStore[index], ...userData }
    console.log('💾 [DB] Updated user:', id)
    return usersStore[index]
  }
  throw new Error('User not found')
}

export async function deleteUser(id: string): Promise<{ success: boolean }> {
  await delay(400)
  usersStore = usersStore.filter(u => u.id !== id)
  console.log('🗑️ [DB] Deleted user:', id)
  return { success: true }
}
