import { Button, Modal, Text } from "@repo/ui"

import styles from "./landing-header.module.scss"

export function LandingHeader() {
  return (
    <header className={`shell ${styles.header}`}>
      <a className={styles.wordmark} href="#home" aria-label="MAX, начало страницы">
        <span aria-hidden="true">M</span> MAX
      </a>
      <Modal
        trigger={<Button variant="secondary">О MAX</Button>}
        title="Рабочее пространство MAX"
        description="Чат, задачи и GitHub в одном месте."
      >
        <Text as="p">Создавайте задачи прямо из обсуждений и следите за работой на канбане.</Text>
      </Modal>
    </header>
  )
}
