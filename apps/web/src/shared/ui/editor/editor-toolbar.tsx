import {
  BoldIcon,
  BulletListIcon,
  CodeBlockIcon,
  IconButton,
  InlineCodeIcon,
  LinkIcon,
  OrderedListIcon,
} from "@repo/ui"
import { useEditorState } from "@tiptap/react"
import { EditorLinkPopover } from "./editor-link-popover"
import type { EditorToolbarProps } from "./editor-toolbar.types"
import type { EditorTool } from "./model/types"
import styles from "./editor.module.scss"

const editorTools: EditorTool[] = [
  {
    name: "bold",
    label: "Жирный текст",
    icon: <BoldIcon />,
    run: (editor) => editor.chain().focus().toggleBold().run(),
  },
  {
    name: "bulletList",
    label: "Маркированный список",
    icon: <BulletListIcon />,
    run: (editor) => editor.chain().focus().toggleBulletList().run(),
  },
  {
    name: "orderedList",
    label: "Нумерованный список",
    icon: <OrderedListIcon />,
    run: (editor) => editor.chain().focus().toggleOrderedList().run(),
  },
  {
    name: "link",
    label: "Ссылка",
    icon: LinkIcon,
    popover: EditorLinkPopover,
    isDisabled: (editor) => editor.state.selection.empty && !editor.isActive("link"),
  },
  {
    name: "code",
    label: "Код в строке",
    icon: <InlineCodeIcon />,
    run: (editor) => editor.chain().focus().toggleCode().run(),
  },
  {
    name: "codeBlock",
    label: "Блок кода",
    icon: <CodeBlockIcon />,
    run: (editor) => editor.chain().focus().toggleCodeBlock().run(),
  },
]

export function EditorToolbar({ editor, openTool, onOpenToolChange }: EditorToolbarProps) {
  const toolStates = useEditorState({
    editor,
    selector: ({ editor }) =>
      editorTools.map(({ name, isDisabled }) => ({
        active: editor.isActive(name),
        disabled: isDisabled?.(editor) ?? false,
      })),
  })

  return (
    <div className={styles.toolbar} role="group" aria-label="Форматирование">
      {editorTools.map(({ name, label, icon, run, popover: ToolPopover }, index) => {
        const button = (
          <IconButton
            key={name}
            title={label}
            aria-label={label}
            aria-pressed={toolStates[index]?.active}
            disabled={toolStates[index]?.disabled}
            size="s"
            variant="ghost"
            onMouseDown={(event) => event.preventDefault()}
            onClick={run ? () => run(editor) : undefined}
            icon={icon}
          />
        )

        if (!ToolPopover) return button

        return (
          <ToolPopover
            key={name}
            editor={editor}
            trigger={button}
            open={openTool === name}
            onOpenChange={(open) => onOpenToolChange(open ? name : null)}
          />
        )
      })}
    </div>
  )
}
