import { collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'

export type Notice = {
  id: string; titleBn?: string; contentBn?: string; category?: string;
  noticeDate?: unknown; published?: boolean
}

export async function getPublishedNotices(): Promise<Notice[]> {
  if (!db) return []
  const snap = await getDocs(collection(db, 'notices'))
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Notice))
    .filter(n => n.published === true)
    .sort((a, b) => dateValue(b.noticeDate) - dateValue(a.noticeDate))
}
function dateValue(value: unknown): number {
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as {toDate: unknown}).toDate === 'function')
    return (value as {toDate: () => Date}).toDate().getTime()
  const parsed = Date.parse(String(value ?? ''))
  return Number.isNaN(parsed) ? 0 : parsed
}
