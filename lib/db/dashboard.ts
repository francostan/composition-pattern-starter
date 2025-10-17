export async function getStats() {
  await new Promise(resolve => setTimeout(resolve, 200)) // Fast
  return {
    totalUsers: 1234,
    activeProjects: 56,
    revenue: 78900
  }
}

export async function getRecentActivity() {
  await new Promise(resolve => setTimeout(resolve, 600)) // Medium
  return [
    { id: '1', action: 'User logged in', timestamp: new Date() },
    { id: '2', action: 'Project created', timestamp: new Date() },
    { id: '3', action: 'File uploaded', timestamp: new Date() }
  ]
}

export async function getChartData() {
  await new Promise(resolve => setTimeout(resolve, 1200)) // Slow
  return [
    { month: 'Jan', value: 400 },
    { month: 'Feb', value: 600 },
    { month: 'Mar', value: 800 },
    { month: 'Apr', value: 700 }
  ]
}
