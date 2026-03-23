'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function CalendarPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
    return { days, firstDayIndex };
  };

  const { days, firstDayIndex } = getDaysInMonth(currentDate);
  const blankDays = Array.from({ length: firstDayIndex });
  const monthDays = Array.from({ length: days }, (_, i) => i + 1);

  // Filter posts for a given day
  const getPostsForDay = (day: number) => {
    return posts.filter(p => {
      if (!p.scheduledFor) return false;
      const d = new Date(p.scheduledFor);
      return d.getDate() === day && d.getMonth() === currentDate.getMonth() && d.getFullYear() === currentDate.getFullYear();
    });
  };

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>לוח שנה ותזמונים</h1>
          <p className={styles.subtitle}>נהל את התוכן של כל החברות והמותגים שלך במקום אחד.</p>
        </div>
        
        <div className={styles.controls + " glass"}>
          <button className={styles.navBtn} onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>❯</button>
          <h2>{currentDate.toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}</h2>
          <button className={styles.navBtn} onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>❮</button>
        </div>
      </div>

      <div className={styles.calendarContainer + " glass"}>
        {isLoading ? (
          <div className={styles.loading}>טוען אירועי יומן...</div>
        ) : (
          <div className={styles.calendarGrid}>
            {['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'].map(d => (
              <div key={d} className={styles.dayName}>{d}</div>
            ))}

            {blankDays.map((_, i) => <div key={`blank-${i}`} className={styles.blankDay}></div>)}

            {monthDays.map(day => {
              const dayPosts = getPostsForDay(day);
              const isToday = new Date().getDate() === day && new Date().getMonth() === currentDate.getMonth() && new Date().getFullYear() === currentDate.getFullYear();

              return (
                <div key={day} className={`${styles.dayCell} ${isToday ? styles.today : ''}`}>
                  <span className={styles.dateNumber}>{day}</span>
                  <div className={styles.postList}>
                    {dayPosts.map(p => (
                      <div key={p.id} className={styles.postEvent} style={{ borderRightColor: p.workspace?.color || '#6366f1' }}>
                        <div className={styles.eventTime}>
                          {new Date(p.scheduledFor).toLocaleTimeString('he-IL', {hour: '2-digit', minute:'2-digit'})}
                        </div>
                        <div className={styles.eventTitle}>
                          {p.variants[0]?.targetGroup?.name || p.workspace?.name || 'טיוטה כללית'}
                        </div>
                        {p.mediaAssets?.length > 0 && <div className={styles.eventIcon}>📸</div>}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
