'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function GroupsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('library');
  const [isLoading, setIsLoading] = useState(true);

  // Discover feature
  const [keyword, setKeyword] = useState('');
  const [minMembers, setMinMembers] = useState(1000);
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [discoveredGroups, setDiscoveredGroups] = useState<any[]>([]);

  // URL feature
  const [url, setUrl] = useState('');
  const [isParsing, setIsParsing] = useState(false);

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    setIsLoading(true);
    const res = await fetch('/api/groups');
    if (res.ok) {
      setGroups(await res.json());
    }
    setIsLoading(false);
  };

  const handleDiscover = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword) return;
    setIsDiscovering(true);
    const res = await fetch('/api/groups/discover', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword, minMembers: Number(minMembers) })
    });
    setDiscoveredGroups(await res.json());
    setIsDiscovering(false);
  };

  const handleAddUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setIsParsing(true);
    const res = await fetch('/api/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    if (res.ok) {
      alert('הקבוצה חולצה מהקישור ונוספה בהצלחה למאגר!');
      setUrl('');
      fetchGroups();
      setActiveTab('library');
    }
    setIsParsing(false);
  };

  const handleSaveGroup = async (group: any) => {
    const res = await fetch('/api/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(group)
    });
    if (res.ok) {
      alert('הקבוצה נשמרה בספרייה תחת החברה הפעילה!');
      fetchGroups();
      setDiscoveredGroups(discoveredGroups.filter(g => g.name !== group.name));
    }
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>מאגר קבוצות ודפים</h1>
      <p className={styles.subtitle}>נהל את הקהילות שלך, מצא קבוצות חדשות ע"י AI, והוסף דפים מתחרים לקטלוג.</p>

      <div className={styles.tabsMenu}>
        <button className={`${styles.tabBtn} ${activeTab === 'library' ? styles.activeTab : ''}`} onClick={() => setActiveTab('library')}>📚 הספרייה שלי</button>
        <button className={`${styles.tabBtn} ${activeTab === 'discover' ? styles.activeTab : ''}`} onClick={() => setActiveTab('discover')}>✨ מציאת קבוצות עם AI</button>
        <button className={`${styles.tabBtn} ${activeTab === 'url' ? styles.activeTab : ''}`} onClick={() => setActiveTab('url')}>🔗 הוספת קישור ישיר</button>
      </div>

      <div className={styles.tabContent + " glass"}>
        {activeTab === 'library' && (
          <div className={styles.librarySection}>
            <h2>הקבוצות והדפים שמורים בחברה זו</h2>
            {isLoading ? <p>טוען נתונים...</p> : (
              groups.length === 0 ? <p>אין קבוצות במאגר עדיין. חפש עם AI או ייבא מקישור!</p> : (
                <div className={styles.grid}>
                  {groups.map(g => (
                    <div key={g.id} className={styles.groupCard}>
                      <div className={styles.cardHeader}>
                        <span className={styles.platformBadge}>{g.platform}</span>
                        {g.isAiDiscovered && <span className={styles.aiBadge}>✨ AI</span>}
                      </div>
                      <h3>{g.name}</h3>
                      <div className={styles.statsRow}>
                        <span>👥 {g.memberCount?.toLocaleString() || 0} חברים</span>
                        <span>📈 {g.postsPerDay} פוסטים/יום</span>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}

        {activeTab === 'discover' && (
          <div className={styles.discoverSection}>
             <h2>חיפוש חכם של קהילות</h2>
             <form onSubmit={handleDiscover} className={styles.formRow}>
               <input type="text" placeholder="סוג הקהל / מילת מפתח (לדוגמה: שיווק ויזמות)" value={keyword} onChange={e => setKeyword(e.target.value)} required />
               <input type="number" placeholder="מינימום חברים" value={minMembers} onChange={e => setMinMembers(Number(e.target.value))} />
               <button type="submit" disabled={isDiscovering}>
                 {isDiscovering ? 'סורק הרשת...' : '🔍 התחל סריקה'}
               </button>
             </form>
             
             {discoveredGroups.length > 0 && (
               <div className={styles.resultsArea}>
                 <h3>תוצאות חכמות:</h3>
                 <div className={styles.grid}>
                   {discoveredGroups.map((g, idx) => (
                     <div key={idx} className={styles.groupCard}>
                        <div className={styles.cardHeader}>
                          <span className={styles.platformBadge}>{g.platform}</span>
                        </div>
                        <h3>{g.name}</h3>
                        <div className={styles.statsRow}>
                          <span className={styles.highMatch}>👥 {g.memberCount.toLocaleString()} חברים</span>
                          <span>📈 {g.postsPerDay} פוסטים/יום</span>
                        </div>
                        <button className={styles.saveBtn} onClick={() => handleSaveGroup(g)}>➕ הוסף למאגר שלי</button>
                     </div>
                   ))}
                 </div>
               </div>
             )}
          </div>
        )}

        {activeTab === 'url' && (
          <div className={styles.urlSection}>
             <h2>ייבוא מהיר מקישור</h2>
             <p>הדבק קישור לקבוצת פייסבוק או לינקדאין והמערכת תשלוף את הפרטים אוטומטית.</p>
             <form onSubmit={handleAddUrl} className={styles.formRow}>
               <input style={{flex: 2}} type="url" placeholder="https://facebook.com/groups/..." value={url} onChange={e => setUrl(e.target.value)} required />
               <button type="submit" disabled={isParsing}>
                 {isParsing ? 'מחלץ מידע...' : '📥 חלץ והוסף'}
               </button>
             </form>
          </div>
        )}
      </div>
    </main>
  );
}
