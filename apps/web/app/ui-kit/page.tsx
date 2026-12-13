"use client"
// Страница для просмотра компонентов UI kit.
import {
  Accordion,
  AddIcon,
  Button,
  Checkbox,
  DeleteIcon,
  IconButton,
  RadioGroup,
  SearchIcon,
  Select,
  StarIcon,
  Tabs,
} from "@repo/ui"
import { useState } from "react"
import {
  accordionOptions,
  checkboxOptions,
  priorityOptions,
  selectOptions,
  tabOptions,
  triangleIcon,
  viewOptions,
} from "./mocks"

const UiKitPage = () => {
  const [subtasks, setSubtasks] = useState<boolean | "mixed">("mixed")

  return (
    <main style={{ maxWidth: 480, padding: 24, display: "grid", gap: 32 }}>
      <Tabs options={tabOptions} aria-label="Разделы задачи" />
      <Tabs
        options={tabOptions}
        variant="segmented"
        size="sm"
        fullWidth
        aria-label="Разделы (переключатель)"
      />
      <Accordion options={accordionOptions} defaultValue={["description"]} />
      <Accordion options={accordionOptions} size="sm" chevronIcon={triangleIcon} multiple />
      <Accordion options={accordionOptions} size="lg" />
      <Select
        label="Статус"
        options={selectOptions}
        renderOption={(o) => (
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {o.icon}
            <span style={{ display: "grid" }}>
              {o.label}
              <small style={{ color: "#616061" }}>{o.hint}</small>
            </span>
          </span>
        )}
      />
      <div style={{ display: "grid", gap: 8 }}>
        {/* «Частично выбрано» задаётся снаружи и снимается первым кликом. */}
        <Checkbox
          label="Все подзадачи"
          indeterminate={subtasks === "mixed"}
          checked={subtasks === true}
          onCheckedChange={setSubtasks}
        />
        {checkboxOptions.map((props) => (
          <Checkbox key={props.name} {...props} />
        ))}
      </div>
      <RadioGroup label="Приоритет" options={priorityOptions} defaultValue="medium" required />
      <RadioGroup
        label="Вид"
        options={viewOptions}
        defaultValue="board"
        orientation="horizontal"
        size="sm"
      />
      <RadioGroup
        label="Только чтение"
        options={viewOptions}
        defaultValue="list"
        size="lg"
        readOnly
      />
      <RadioGroup
        aria-label="Группа без видимого заголовка, вся недоступна"
        options={viewOptions}
        orientation="horizontal"
        disabled
      />
      <section
        style={{
          marginTop: 10,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 5,
        }}
      >
        <Button>Принять</Button>
        <Button variant="secondary" size="s" rightIcon={DeleteIcon}>
          Удалитьььььььььььььььььььььььььь
        </Button>
        <Button variant="ghost" size="l" leftIcon={StarIcon} rightIcon={StarIcon}>
          Избранное
        </Button>
        <IconButton icon={DeleteIcon} aria-label="delete" />
        <IconButton variant="secondary" size="s" icon={StarIcon} aria-label="favorite" />
        <IconButton variant="ghost" size="l" icon={SearchIcon} aria-label="search" />
        <IconButton icon={AddIcon} aria-label="add" disabled />
      </section>
    </main>
  )
}

export default UiKitPage
