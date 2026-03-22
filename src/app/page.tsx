import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.hero + " glass"}>
        <h1 className={styles.title}>ברוך שובך, אלחנן.</h1>
        <p className={styles.subtitle}>לוח הבקרה החכם שלך לניהול רשתות חברתיות</p>
        <div className={styles.statsGrid}>
          <div className="glass" style={{ padding: '1.5rem' }}>
            <h3 style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>פוסטים מתוזמנים</h3>
            <p className={styles.stat}>12</p>
          </div>
          <div className="glass" style={{ padding: '1.5rem' }}>
            <h3 style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>ממתינים לאישור</h3>
            <p className={styles.stat}>3</p>
          </div>
          <div className="glass" style={{ padding: '1.5rem' }}>
            <h3 style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>חשיפה שבועית</h3>
            <p className={styles.stat}>45.2K</p>
          </div>
        </div>
        <button className="btn" style={{ marginTop: '2rem' }}>צור פוסט חדש</button>
      </div>
    </main>
  );
}
