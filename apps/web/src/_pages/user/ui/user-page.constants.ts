import type { Language, Theme } from "../model/user-page.types"

export const themeLabels = {
  light: "Светлая",
  dark: "Тёмная",
  system: "Системная",
} satisfies Record<Theme, string>

export const languageLabels = {
  ru: "Русский",
  en: "Английский",
} satisfies Record<Language, string>

export const weekDayLabels = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"]
