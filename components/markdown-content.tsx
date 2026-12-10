import { Content } from 'v0-cms/react'

export function MarkdownContent({ markdown }: { markdown: string }) {
  return <Content markdown={markdown} className="rich-content" />
}
