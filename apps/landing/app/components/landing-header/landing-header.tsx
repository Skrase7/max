import styles from "./landing-header.module.scss"

export function LandingHeader() {
  return (
    <header className={`shell ${styles.header}`}>
      <a className={styles.wordmark} href="#home" aria-label="MAX, начало страницы">
        <span aria-hidden="true">M</span> MAX
      </a>
      <a className={styles.navLink} href="#request">
        Оставить заявку
      </a>
    </header>
  )
}
