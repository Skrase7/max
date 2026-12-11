import { Text } from "@repo/ui"

import { LeadForm } from "../lead-form/lead-form"

import styles from "./request-section.module.scss"

export function RequestSection() {
  return (
    <section id="request" className={`shell ${styles.request}`} aria-labelledby="request-title">
      <div>
        <Text as="h2" variant="heading-2" id="request-title">
          Хотите попробовать MAX?
        </Text>
        <Text as="p">Отправка заявок пока недоступна.</Text>
      </div>
      <LeadForm />
    </section>
  )
}
