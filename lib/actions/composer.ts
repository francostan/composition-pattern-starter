"use server"

import { revalidatePath } from 'next/cache'
import { sendMessage, saveDraft } from '@/lib/db/messages'

export async function sendMessageAction(formData: FormData) {
  console.log('⚡ [SERVER ACTION] sendMessageAction called')
  const content = formData.get('content') as string
  const attachments = formData.getAll('attachments') as string[]

  const result = await sendMessage(content, attachments)
  revalidatePath('/composer')
  return result
}

export async function saveDraftAction(draft: { content: string; attachments: string[] }) {
  console.log('⚡ [SERVER ACTION] saveDraftAction called')
  const result = await saveDraft(draft)
  return result
}
