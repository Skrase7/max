import { Text } from "@repo/ui"

import styles from "./workflow-section.module.scss"

export function WorkflowSection() {
  return (
    <section className={`shell ${styles.workflow}`} aria-labelledby="workflow-title">
      <Text as="h2" variant="heading-2" id="workflow-title">
        Как команда работает в MAX
      </Text>
      <ol>
        <li>
          <Text as="h3" variant="heading-3">
            Обсудите
          </Text>
          <Text as="p">Соберите переписку команды в каналах по проектам.</Text>
        </li>
        <li>
          <Text as="h3" variant="heading-3">
            Создайте задачу
          </Text>
          <Text as="p">Превратите сообщение в задачу и отслеживайте её на канбане.</Text>
        </li>
        <li>
          <Text as="h3" variant="heading-3">
            Узнайте результат
          </Text>
          <Text as="p">Получайте уведомления GitHub прямо в обсуждении.</Text>
        </li>
      </ol>
    </section>
  )
}
