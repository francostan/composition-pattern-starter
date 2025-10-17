"use server"

import { revalidatePath } from 'next/cache'
import { saveWizardProgress } from '@/lib/db/wizard'

export async function saveWizardProgressAction(
  userId: string,
  currentStep: number,
  formData: Record<string, any>
) {
  console.log('⚡ [SERVER ACTION] saveWizardProgressAction called for:', userId)

  const result = await saveWizardProgress(userId, { currentStep, formData })
  revalidatePath('/wizard')
  return result
}

export async function completeWizardAction(userId: string, formData: Record<string, any>) {
  console.log('⚡ [SERVER ACTION] completeWizardAction called for:', userId)

  // In a real app, this would save the final data somewhere
  console.log('📝 [SERVER ACTION] Wizard completed with data:', formData)

  return { success: true, message: 'Wizard completed successfully!' }
}
