// Моковые данные для страницы /ui-kit. Нужны только для демонстрации
// компонентов, в реальных данных приложения не используются.

import type { CheckboxProps } from "@repo/ui";

// Иконка-звезда для демо `renderOption` в Select: показывает, что в пункт
// можно положить любой JSX.
const StarIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden
  >
    <path d="M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.5z" />
  </svg>
);

// Вкладки для демо Tabs. `content` — содержимое панели, `icon` и `badge` —
// иконка и счётчик в самой вкладке, `disabled` — вкладка недоступна
// (проверка неактивного состояния).
export const tabOptions = [
  {
    value: "overview",
    label: "Обзор",
    icon: <StarIcon />,
    content: "Общая информация о задаче.",
  },
  {
    value: "comments",
    label: "Комментарии",
    badge: 3,
    content: "Список комментариев.",
  },
  { value: "history", label: "История", content: "Журнал изменений." },
  { value: "archive", label: "Архив", content: "Недоступно", disabled: true },
];

// Пункты для демо Select. Поля `hint` и `icon` — свои, не из SelectOption:
// они доступны в `renderOption`. Пункт с `disabled` проверяет неактивное
// состояние.
export const selectOptions = [
  {
    value: "todo",
    label: "К выполнению",
    hint: "Новые задачи",
    icon: <StarIcon />,
  },
  { value: "progress", label: "В работе", hint: "Кто-то уже делает" },
  { value: "review", label: "На ревью", hint: "Недоступно", disabled: true },
  { value: "done", label: "Готово", hint: "Закрыто" },
];

// Иконка-информация для демо `icon` в заголовке секции.
const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M8 7.5V11M8 5v.01"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

// Своя иконка раскрытия для демо пропа `chevronIcon`.
export const triangleIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M4 6h8l-4 5-4-5z" />
  </svg>
);

// Секции для демо Accordion: с иконкой, с длинным заголовком (проверка
// переноса на узком экране) и отключённая.
export const accordionOptions = [
  {
    value: "description",
    title: "Описание задачи",
    icon: <InfoIcon />,
    content: "Общая информация о задаче: что нужно сделать и зачем.",
  },
  {
    value: "criteria",
    title: "Критерии приёмки и условия, при которых задача считается готовой",
    content: "Компонент проверен в браузере на десктопе и мобильной ширине.",
  },
  {
    value: "history",
    title: "История изменений",
    content: "Журнал изменений по задаче.",
  },
  {
    value: "archive",
    title: "Архив",
    content: "Недоступно",
    disabled: true,
  },
];

// Примеры для демо Checkbox без собственного состояния: разные варианты и
// размеры. `name` уникален и используется как key.
export const checkboxOptions: CheckboxProps[] = [
  { name: "notify", label: "Присылать уведомления" },
  {
    name: "assign",
    label: "Назначить меня исполнителем",
    description: "Задача появится в колонке «В работе».",
    defaultChecked: true,
  },
  { name: "terms", label: "Принимаю условия", required: true },
  {
    name: "locked",
    label: "Только чтение",
    readOnly: true,
    defaultChecked: true,
  },
  { name: "off", label: "Недоступно", disabled: true },
  { name: "small", label: "Маленький размер", size: "sm" },
  {
    name: "large",
    label:
      "Большой размер с длинной подписью, которая переносится на новую строку",
    size: "lg",
  },
  { name: "bare", "aria-label": "Чекбокс без видимой подписи" },
];

// Варианты для демо RadioGroup: с пояснением и отключённый.
export const priorityOptions = [
  { value: "low", label: "Низкий" },
  { value: "medium", label: "Средний", description: "Обычные задачи" },
  {
    value: "high",
    label: "Высокий",
    description: "Нужно сделать раньше остальных",
  },
  {
    value: "critical",
    label: "Критический",
    description: "Недоступно",
    disabled: true,
  },
];

// Короткие варианты для горизонтальной группы. Длинная подпись проверяет
// перенос на узком экране.
export const viewOptions = [
  { value: "board", label: "Доска" },
  { value: "list", label: "Список" },
  {
    value: "calendar",
    label: "Календарь с очень длинным названием, которое переносится",
  },
];
