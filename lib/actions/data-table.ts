"use server"

import { revalidatePath } from 'next/cache'
import { createUser, updateUser, deleteUser } from '@/lib/db/users'

export async function createUserAction(formData: FormData) {
  console.log('⚡ [SERVER ACTION] createUserAction called')
  const userData = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    role: formData.get('role') as string,
    status: 'Active' as const
  }

  const user = await createUser(userData)
  revalidatePath('/data-table')
  return { success: true, user }
}

export async function updateUserAction(id: string, data: Record<string, unknown>) {
  console.log('⚡ [SERVER ACTION] updateUserAction called:', id)
  const user = await updateUser(id, data)
  revalidatePath('/data-table')
  return { success: true, user }
}

export async function deleteUserAction(id: string) {
  console.log('⚡ [SERVER ACTION] deleteUserAction called:', id)
  const result = await deleteUser(id)
  revalidatePath('/data-table')
  return result
}
