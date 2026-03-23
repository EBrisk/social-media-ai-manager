import Link from 'next/link';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar + " glass"}>
      <div className={styles.logo}>
        <h2>AI Social</h2>
      </div>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li><Link href="/" className={styles.navLink + " " + styles.active}>לוח בקרה (Dashboard)</Link></li>
          <li><Link href="/calendar" className={styles.navLink}>לוח שנה (Calendar)</Link></li>
          <li><Link href="/posts" className={styles.navLink}>פוסטים וטיוטות</Link></li>
          <li><Link href="/assets" className={styles.navLink}>מאגר מדיה</Link></li>
          <li><Link href="/workspaces" className={styles.navLink}>חברות (Workspaces)</Link></li>
          <li><Link href="/groups" className={styles.navLink}>מאגר קבוצות ודפים</Link></li>
          <li><Link href="/analytics" className={styles.navLink}>סטטיסטיקות</Link></li>
        </ul>
      </nav>
      <div className={styles.bottomNav}>
        <Link href="/settings" className={styles.navLink}>הגדרות</Link>
      </div>
    </aside>
  );
}
