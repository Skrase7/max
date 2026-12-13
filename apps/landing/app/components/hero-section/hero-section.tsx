import { Text } from "@repo/ui"

import { ProductDemo } from "../product-demo/product-demo"

import styles from "./hero-section.module.scss"

export function HeroSection() {
  return (
    <section className={`shell ${styles.hero}`} aria-labelledby="hero-title">
      <div>
        <Text as="p" className={styles.eyebrow}>
          Рабочее пространство команды
        </Text>
        <Text as="h1" variant="heading-1" id="hero-title">
          От обсуждения
          <br /> <em>до результата.</em>
        </Text>
        <Text as="p" className={styles.intro}>
          Общайтесь в каналах, превращайте сообщения в задачи и следите за работой команды в MAX.
        </Text>
        <a className={styles.cta} href="#request">
          Оставить заявку
        </a>
      </div>
      <ProductDemo />
    </section>
  )
}
