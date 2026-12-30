import ReactMarkdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import styles from "@/shared/styles/rich-text.module.scss"
import type { MessageContentProps } from "./message-content.types"

export function MessageContent({ content }: MessageContentProps) {
  return (
    <div className={styles.content}>
      <ReactMarkdown
        skipHtml
        remarkPlugins={[remarkBreaks]}
        components={{
          img: ({ alt }) => alt,
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
