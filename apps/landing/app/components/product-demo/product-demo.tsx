import styles from "./product-demo.module.scss"

export function ProductDemo() {
  return (
    <figure className={styles.demo}>
      <figcaption className={styles.demoCaption}>Пример работы в MAX</figcaption>
      <div className={styles.demoWindow}>
        <div className={styles.demoSidebar}>
          <strong>Команда MAX</strong>
          <span>Каналы</span>
          <span className={styles.activeChannel}># разработка</span>
          <span># дизайн</span>
        </div>
        <div className={styles.demoChat}>
          <strong># разработка</strong>
          <div className={styles.demoPost}>
            <span className={styles.avatar} aria-hidden="true">
              А
            </span>
            <div>
              <strong>Анна</strong>
              <p>Давайте добавим поиск по задачам.</p>
            </div>
          </div>
          <div className={styles.demoTask}>
            <span>Задача из сообщения</span>
            <strong>Добавить поиск по задачам</strong>
            <small>В работе</small>
          </div>
          <div className={styles.demoEvent}>
            <span aria-hidden="true">✓</span> GitHub · PR объединён
          </div>
        </div>
      </div>
    </figure>
  )
}
