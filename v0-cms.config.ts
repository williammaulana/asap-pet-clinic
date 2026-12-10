import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

const editorialSchema = z.object({
  title: z.string().min(1),
  status: z.enum(['draft', 'published']).default('published'),
})

export default defineConfig({
  collections: {
    services: defineCollection({
      label: 'Layanan',
      schema: editorialSchema,
    }),
    doctors: defineCollection({
      label: 'Dokter',
      schema: editorialSchema,
    }),
    testimonials: defineCollection({
      label: 'Ulasan',
      schema: editorialSchema,
    }),
    pricing: defineCollection({
      label: 'Harga',
      schema: editorialSchema,
    }),
  },
})
