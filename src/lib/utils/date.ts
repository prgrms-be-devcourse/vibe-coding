import { format } from 'date-fns'
import { ko } from 'date-fns/locale'

export function formatDate(date: Date): string {
  return format(date, 'yyyy년 M월 d일', { locale: ko })
}

export function formatTime(date: Date): string {
  return format(date, 'HH:mm', { locale: ko })
}

export function formatDateTime(date: Date): string {
  return format(date, 'yyyy년 M월 d일 HH:mm', { locale: ko })
}

export function formatTimeRange(start: Date, end: Date): string {
  return `${formatTime(start)} - ${formatTime(end)}`
}

export function isToday(date: Date): boolean {
  const today = new Date()
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

export function isFuture(date: Date): boolean {
  return date > new Date()
}
