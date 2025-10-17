"use server"

import { revalidatePath } from 'next/cache'

export async function validateStepAction(step: number, data: Record<string, unknown>) {
  console.log('⚡ [SERVER ACTION] validateStepAction called for step:', step)

  // Simulate validation
  await new Promise(resolve => setTimeout(resolve, 500))

  // Example validation logic
  switch (step) {
    case 1:
      if (!data.name || (data.name as string).length < 2) {
        return { success: false, error: 'Name must be at least 2 characters' }
      }
      if (!data.email || !String(data.email).includes('@')) {
        return { success: false, error: 'Valid email is required' }
      }
      break
    case 2:
      if (!data.address || (data.address as string).length < 5) {
        return { success: false, error: 'Address must be at least 5 characters' }
      }
      break
    case 3:
      if (!data.terms) {
        return { success: false, error: 'You must accept the terms' }
      }
      break
  }

  return { success: true }
}

export async function submitFormAction(formData: Record<string, unknown>) {
  console.log('⚡ [SERVER ACTION] submitFormAction called')

  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 1000))

  console.log('📝 [SERVER ACTION] Form submitted with data:', formData)

  revalidatePath('/multi-step-form')
  return { success: true, message: 'Form submitted successfully!' }
}
