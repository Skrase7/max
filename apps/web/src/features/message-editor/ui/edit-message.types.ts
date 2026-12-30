export interface EditMessageProps {
  initialValue: string
  onSave: (markdown: string) => void
  onCancel: () => void
}
