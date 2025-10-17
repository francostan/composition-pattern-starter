"use server"

import { revalidateTag } from 'next/cache'
import { updateSettings } from '@/lib/db/settings'

export async function updateSettingsAction(
  userId: string,
  settings: Record<string, unknown>
) {
  console.log('⚡ [SERVER ACTION] updateSettingsAction called for:', userId)

  // Validation (optional but recommended)
  if (!settings.username || (settings.username as string).length < 3) {
    return { success: false, error: 'Username must be at least 3 characters' }
  }

  const result = await updateSettings(userId, settings)
  revalidateTag('user-settings')
  return result
}
