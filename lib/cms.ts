import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getPublishedEntry(collection: 'services' | 'doctors' | 'testimonials' | 'pricing') {
  const entries = await cms.getEntries(collection)
  return entries.find((entry) => entry.data.status === 'published')
}
