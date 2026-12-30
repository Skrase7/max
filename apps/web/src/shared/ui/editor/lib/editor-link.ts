import type { Editor } from "@tiptap/react"

export function addLink(editor: Editor, href: string) {
  if (editor.state.selection.empty) return false

  return editor.chain().focus().setLink({ href }).run()
}

export function updateLink(editor: Editor, href: string) {
  if (!editor.isActive("link")) return false

  return editor.chain().focus().extendMarkRange("link").setLink({ href }).run()
}

export function removeLink(editor: Editor) {
  if (!editor.isActive("link")) return false

  return editor.chain().focus().extendMarkRange("link").unsetLink().run()
}
