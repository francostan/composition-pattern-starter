interface WizardProgress {
  userId: string
  currentStep: number
  formData: Record<string, any>
  lastUpdated: Date
}

let wizardStore: Record<string, WizardProgress> = {
  'user-1': {
    userId: 'user-1',
    currentStep: 1,
    formData: {},
    lastUpdated: new Date()
  }
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getWizardProgress(userId: string): Promise<WizardProgress> {
  await delay(300)
  console.log('📡 [DB] Fetched wizard progress for:', userId)
  return wizardStore[userId] || { userId, currentStep: 1, formData: {}, lastUpdated: new Date() }
}

export async function saveWizardProgress(
  userId: string,
  progress: Partial<WizardProgress>
): Promise<{ success: boolean; progress: WizardProgress }> {
  await delay(500)
  wizardStore[userId] = {
    ...wizardStore[userId],
    ...progress,
    userId,
    lastUpdated: new Date()
  }
  console.log('💾 [DB] Saved wizard progress for:', userId)
  return { success: true, progress: wizardStore[userId] }
}
