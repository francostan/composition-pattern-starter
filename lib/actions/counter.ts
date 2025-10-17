"use server"

import { revalidatePath } from 'next/cache'
import { saveCount } from '@/lib/db/counter'

export async function saveCountAction(count: number) {
  console.log('⚡ [SERVER ACTION] saveCountAction called with:', count)
  const result = await saveCount(count)
  revalidatePath('/counter')
  return result
}
