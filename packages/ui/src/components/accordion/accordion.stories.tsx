import type { Meta, StoryObj } from "@storybook/react-vite"
import { Accordion } from "./accordion"

const meta = {
  title: "UI/Accordion",
  component: Accordion,
  args: {
    options: [
      { value: "general", title: "Общее", content: "Описание проекта" },
      { value: "team", title: "Команда", content: "Список участников" },
    ],
  },
} satisfies Meta<typeof Accordion>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Composed: Story = {
  render: ({ options }) => (
    <Accordion.Root multiple defaultValue={["general"]}>
      {options.map(({ value, title, content }) => (
        <Accordion.Item key={value} value={value} id={value}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
            <Accordion.Header>
              <Accordion.Trigger>{title}</Accordion.Trigger>
            </Accordion.Header>
            <a href={`#${value}`}>Ссылка на раздел</a>
          </div>
          <Accordion.Panel>{content}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  ),
}
