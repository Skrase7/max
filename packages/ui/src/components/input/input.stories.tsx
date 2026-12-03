import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CloseIcon, SearchIcon } from "../icons";
import { Input } from "./input";

const meta = {
  title: "UI/Input",
  component: Input,
  args: {
    label: "Название задачи",
    placeholder: "Введите название",
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
    },
    type: {
      control: "select",
      options: ["text", "email", "password", "search", "number", "tel", "url"],
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "320px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div style={{ display: "grid", gap: "24px" }}>
      <Input label="Обычное" placeholder="Введите название" />
      <Input label="Со значением" defaultValue="Подготовить релиз" />
      <Input
        label="С пояснением"
        placeholder="Введите название"
        description="Название увидят все участники проекта"
      />
      <Input label="Обязательное" placeholder="Введите название" required />
      <Input label="Ошибка" error="Введите название задачи" />
      <Input label="Отключённое" defaultValue="Подготовить релиз" disabled />
      <Input label="Только чтение" defaultValue="MAX-42" readOnly />
      <Input
        label="С иконкой слева"
        placeholder="Поиск задач"
        startAdornment={SearchIcon}
      />
      <Input
        label="С иконкой справа"
        defaultValue="Подготовить релиз"
        endAdornment={CloseIcon}
      />
      <Input
        label="Пароль"
        type="password"
        defaultValue="secret-password"
      />
      <Input aria-label="Без подписи" placeholder="Без видимой подписи" />
    </div>
  ),
};

export const Sizes: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div style={{ display: "grid", gap: "24px" }}>
      <Input size="sm" label="Маленькое" placeholder="Введите текст" />
      <Input size="md" label="Среднее" placeholder="Введите текст" />
      <Input
        size="lg"
        label="Большое"
        placeholder="Введите текст"
        startAdornment={SearchIcon}
      />
    </div>
  ),
};

export const Default: Story = {};

export const WithDescription: Story = {
  args: {
    description: "Название увидят все участники проекта",
  },
};

export const Required: Story = {
  args: {
    required: true,
  },
};

export const WithError: Story = {
  args: {
    error: "Введите название задачи",
  },
};

export const WithIcon: Story = {
  args: {
    label: "Поиск",
    placeholder: "Поиск задач",
    type: "search",
    startAdornment: SearchIcon,
  },
};

export const Password: Story = {
  args: {
    label: "Пароль",
    type: "password",
    placeholder: "Введите пароль",
  },
};

const ControlledPassword = () => {
  const [value, setValue] = useState("");

  return (
    <div style={{ display: "grid", gap: "12px" }}>
      <Input
        label="Пароль (управляемый)"
        type="password"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="button" onClick={() => setValue("")}>
        Очистить снаружи
      </button>
    </div>
  );
};

export const PasswordControlled: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => <ControlledPassword />,
};

export const PasswordDisabled: Story = {
  args: {
    label: "Пароль",
    type: "password",
    defaultValue: "secret-password",
    disabled: true,
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "Подготовить релиз",
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    defaultValue: "MAX-42",
    readOnly: true,
  },
};
