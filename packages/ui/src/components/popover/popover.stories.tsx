import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Button } from "../button"
import { Popover } from "./popover"

const meta = {
  title: "UI/Popover",
  component: Popover,
  parameters: {
    layout: "centered",
  },
  args: {
    trigger: <Button>Об участнике</Button>,
    title: "Анна Смирнова",
    description: "Фронтенд-разработчик, отвечает за интерфейс канбана.",
  },
} satisfies Meta<typeof Popover>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sides: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side} side={side} title={side} trigger={<Button>{side}</Button>}>
          Открывается со стороны «{side}».
        </Popover>
      ))}
    </div>
  ),
}

export const WithoutArrow: Story = {
  args: {
    arrow: false,
    align: "start",
  },
}

export const WithoutTitle: Story = {
  args: {
    title: undefined,
    description: undefined,
    "aria-label": "Подсказка о статусе",
    children: "Статус меняется, когда задачу переносят в другую колонку.",
  },
}

export const LongContent: Story = {
  args: {
    title: "История изменений",
    description: undefined,
    children: Array.from({ length: 30 }, (_, index) => <p key={index}>Изменение № {index + 1}</p>),
  },
}

// Пока окно открыто, фокус не уходит из него, а страница не прокручивается.
export const Modal: Story = {
  args: {
    modal: true,
  },
}

// Открытие и закрытие снаружи: например, закрыть после сохранения.
const ControlledPopover = () => {
  const [open, setOpen] = useState(false)

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      title="Переименовать канал"
      trigger={<Button>Переименовать</Button>}
    >
      <Button size="s" onClick={() => setOpen(false)}>
        Сохранить
      </Button>
    </Popover>
  )
}

export const Controlled: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => <ControlledPopover />,
}
