export function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatDateTime(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

export function getToday(): string {
  return formatDate(new Date())
}

export function getYesterday(): string {
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  return formatDate(yesterday)
}

export function getWeekDays(year: number, month: number): string[][] {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const days: string[][] = []
  let week: string[] = []
  
  for (let i = 0; i < firstDay.getDay(); i++) {
    week.push('')
  }
  
  for (let i = 1; i <= lastDay.getDate(); i++) {
    week.push(`${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`)
    if (week.length === 7) {
      days.push(week)
      week = []
    }
  }
  
  if (week.length > 0) {
    while (week.length < 7) {
      week.push('')
    }
    days.push(week)
  }
  
  return days
}

export function getMonthDays(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

export function isSameDay(date1: string, date2: string): boolean {
  return date1 === date2
}

export function isToday(dateStr: string): boolean {
  return dateStr === getToday()
}

export function isFuture(dateStr: string): boolean {
  return new Date(dateStr) > new Date(getToday())
}

export function isPast(dateStr: string): boolean {
  return new Date(dateStr) < new Date(getToday())
}

export function getDaysBetween(start: string, end: string): number {
  const startDate = new Date(start)
  const endDate = new Date(end)
  const diff = endDate.getTime() - startDate.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export function getStreakDays(checkins: string[]): number {
  if (checkins.length === 0) return 0
  
  const sortedCheckins = [...checkins].sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
  let streak = 0
  const today = getToday()
  
  if (sortedCheckins[0] !== today && sortedCheckins[0] !== getYesterday()) {
    return 0
  }
  
  let currentDate = sortedCheckins[0] === today ? today : getYesterday()
  
  for (const checkinDate of sortedCheckins) {
    if (checkinDate === currentDate) {
      streak++
      const prevDate = new Date(currentDate)
      prevDate.setDate(prevDate.getDate() - 1)
      currentDate = formatDate(prevDate)
    } else if (new Date(checkinDate) < new Date(currentDate)) {
      break
    }
  }
  
  return streak
}

export function getMonthStatistics(checkins: string[], year: number, month: number): {
  total: number
  completedDays: string[]
} {
  const completedDays: string[] = []
  const startDate = `${year}-${String(month + 1).padStart(2, '0')}-01`
  const endDate = `${year}-${String(month + 1).padStart(2, '0')}-${getMonthDays(year, month)}`
  
  for (const checkin of checkins) {
    if (checkin >= startDate && checkin <= endDate) {
      if (!completedDays.includes(checkin)) {
        completedDays.push(checkin)
      }
    }
  }
  
  return {
    total: completedDays.length,
    completedDays
  }
}

export function getWeekRange(date: Date): { start: string; end: string } {
  const day = date.getDay() || 7
  const diff = date.getDate() - day + 1
  const startDate = new Date(date.setDate(diff))
  const endDate = new Date(startDate)
  endDate.setDate(endDate.getDate() + 6)
  
  return {
    start: formatDate(startDate),
    end: formatDate(endDate)
  }
}
