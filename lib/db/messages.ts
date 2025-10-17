interface Draft {
  content: string
  attachments: string[]
}

let messageStore: {
  draft: Draft
  sent: Array<{ id: string; content: string; timestamp: Date }>
} = {
  draft: {
    content: '',
    attachments: []
  },
  sent: []
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getDraft(): Promise<Draft> {
  await delay(200)
  console.log('📡 [DB] Fetched draft:', messageStore.draft)
  return messageStore.draft
}

export async function saveDraft(draft: Draft): Promise<{ success: boolean }> {
  await delay(300)
  messageStore.draft = draft
  console.log('💾 [DB] Saved draft')
  return { success: true }
}

export async function sendMessage(content: string, attachments: string[]) {
  await delay(1200)
  const message = {
    id: `msg-${Date.now()}`,
    content,
    attachments,
    timestamp: new Date()
  }
  messageStore.sent.push(message)
  messageStore.draft = { content: '', attachments: [] }
  console.log('📤 [DB] Message sent:', message.id)
  return { success: true, message }
}
