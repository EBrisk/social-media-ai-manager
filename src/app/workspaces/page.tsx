'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function WorkspacesPage() {
  const [workspaces, setWorkspaces] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#6366f1');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const fetchWorkspaces = async () => {
    const res = await fetch('/api/workspaces');
    const data = await res.json();
    setWorkspaces(data);
    setIsLoading(false);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setIsLoading(true);
    await fetch('/api/workspaces', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, color })
    });
    setName('');
    setColor('#6366f1');
    fetchWorkspaces();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק חברה זו? (רלוונטי רק מקומית)')) return;
    setIsLoading(true);
    await fetch(`/api/workspaces/${id}`, { method: 'DELETE' });
    fetchWorkspaces();
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>ניהול חברות (Workspaces)</h1>
      <p className={styles.subtitle}>הוסף, ערוך ומחק חברות למערכת, והקצה צבע ייחודי לכל אחת.</p>
      
      <div className={styles.container}>
        <form className={styles.addForm + " glass"} onSubmit={handleAdd}>
          <h2>הוספת חברה חדשה</h2>
          
          <div className={styles.formGroup}>
            <label>שם החברה:</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              placeholder="לדוגמה: עסק טכנולוגיה" 
            />
          </div>
          
          <div className={styles.formGroup}>
            <label>צבע ייצוגי בלוח השנה:</label>
            <div className={styles.colorPickerWrap}>
              <input 
                type="color" 
                value={color} 
                onChange={(e) => setColor(e.target.value)} 
              />
              <span className={styles.colorHex}>{color}</span>
            </div>
          </div>
          
          <button type="submit" className="btn" disabled={isLoading} style={{backgroundColor: 'var(--accent-primary)', width: '100%'}}>
            {isLoading ? 'טוען...' : '➕ הוסף חברה'}
          </button>
        </form>

        <div className={styles.list}>
          {workspaces.map(ws => (
            <div key={ws.id} className={styles.card + " glass"} style={{borderRight: `4px solid ${ws.color}`}}>
              <div className={styles.cardInfo}>
                <div className={styles.colorDot} style={{backgroundColor: ws.color}}></div>
                <h3>{ws.name}</h3>
              </div>
              <button className={styles.deleteBtn} onClick={() => handleDelete(ws.id)}>🗑️ מחק</button>
            </div>
          ))}
          {workspaces.length === 0 && !isLoading && <p>אין חברות מקונפגות. הוסף אחת עכשיו!</p>}
        </div>
      </div>
    </main>
  );
}
