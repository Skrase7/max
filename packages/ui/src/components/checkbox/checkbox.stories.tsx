import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./checkbox";

const meta = {
  title: "UI/Checkbox",
  component: Checkbox,
  args: {
    label: "Получать уведомления",
  },
  // `defaultChecked` читается только при монтировании, поэтому при смене
  // контрола пересоздаём чекбокс через key.
  render: (args) => <Checkbox key={String(args.defaultChecked)} {...args} />,
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div style={{ display: "grid", gap: "24px", width: "320px" }}>
      <Checkbox label="Обычный" />
      <Checkbox label="Отмечен" defaultChecked />
      <Checkbox label="Частично отмечен" indeterminate />
      <Checkbox
        label="С пояснением"
        description="Письма приходят не чаще раза в неделю"
        defaultChecked
      />
      <Checkbox label="Обязательное поле" required />
      <Checkbox label="Отключён" disabled />
      <Checkbox label="Отключён и отмечен" disabled defaultChecked />
      <Checkbox aria-label="Без подписи" />
    </div>
  ),
};

export const Sizes: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div style={{ display: "grid", gap: "24px", width: "320px" }}>
      <Checkbox size="sm" label="Маленький" defaultChecked />
      <Checkbox size="md" label="Средний" defaultChecked />
      <Checkbox size="lg" label="Большой" defaultChecked />
    </div>
  ),
};

export const Default: Story = {};

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
};

export const Indeterminate: Story = {
  args: {
    indeterminate: true,
  },
};

export const WithDescription: Story = {
  args: {
    description: "Письма приходят не чаще раза в неделю",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
