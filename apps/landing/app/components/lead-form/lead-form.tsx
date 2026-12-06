import { Button } from "@repo/ui"

import styles from "./lead-form.module.scss"

export function LeadForm() {
  return (
    <div className={styles.leadForm}>
      <label>
        Ваше имя
        <input name="name" autoComplete="name" disabled />
      </label>
      <label>
        Электронная почта
        <input name="email" type="email" autoComplete="email" disabled />
      </label>
      <Button type="button" size="l" disabled>
        Отправить заявку
      </Button>
    </div>
  )
}
