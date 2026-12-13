import type { Meta, StoryObj } from "@storybook/react-vite"
import { Switch } from "./switch"

const meta = {
  title: "UI/Switch",
  component: Switch,
  args: {
    label: "Уведомления",
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    description: { control: "text" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    required: { control: "boolean" },
  },
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

export const AllVariants: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div style={{ display: "grid", gap: "8px", maxWidth: "320px" }}>
      <Switch label="Выключен" />
      <Switch label="Включён" defaultChecked />
      <Switch label="Отключён" disabled />
      <Switch label="Отключён и включён" disabled defaultChecked />
      <Switch label="Только чтение" readOnly defaultChecked />
      <Switch label="Обязательный" required />
      <div>
        <Switch label="С ошибкой" aria-invalid aria-describedby="switch-error" />
        <span
          id="switch-error"
          style={{ color: "var(--color-destructive)", font: "var(--text-sm) var(--font-sans)" }}
        >
          Включите, чтобы продолжить
        </span>
      </div>
      <Switch
        label="С пояснением"
        description="Присылать письмо, когда PR по задаче готов к проверке"
      />
      <Switch label="Размер sm" size="sm" defaultChecked />
      <Switch label="Размер md" size="md" defaultChecked />
      <Switch label="Размер lg" size="lg" defaultChecked />
      <Switch aria-label="Без подписи" />
    </div>
  ),
}

export const Default: Story = {}

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

export const WithDescription: Story = {
  args: {
    description: "Сообщать о новых комментариях к задаче",
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
