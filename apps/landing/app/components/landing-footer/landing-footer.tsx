import styles from "./landing-footer.module.scss"

export function LandingFooter() {
  return (
    <footer className={`shell ${styles.footer}`}>
      <strong>MAX</strong>
      <span>Рабочий мессенджер для команд</span>
    </footer>
  )
}
