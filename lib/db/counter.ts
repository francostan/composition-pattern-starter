// In-memory store (simulates database)
let counterStore = {
  value: 5, // Default starting value
  lastUpdated: new Date()
}

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getInitialCount(): Promise<number> {
  await delay(300) // Simulate DB query
  console.log('📡 [DB] Fetched counter value:', counterStore.value)
  return counterStore.value
}

export async function saveCount(value: number): Promise<{ success: boolean; value: number }> {
  await delay(400)
  counterStore.value = value
  counterStore.lastUpdated = new Date()
  console.log('💾 [DB] Saved counter value:', value)
  return { success: true, value }
}

// Reset for demos
export function resetCounter() {
  counterStore.value = 5
}
