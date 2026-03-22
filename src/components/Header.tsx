'use client';

import { useState, useEffect } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [workspaces, setWorkspaces] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/workspaces')
      .then(res => res.json())
      .then(data => setWorkspaces(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <header className={styles.header + " glass"}>
      <div className={styles.workspaceSelector}>
        <span className={styles.label}>סביבת עבודה:</span>
        <select className={styles.select}>
          {workspaces.map(ws => (
            <option key={ws.id} value={ws.id}>{ws.name}</option>
          ))}
          {workspaces.length === 0 && <option value="">טוען חברות...</option>}
        </select>
      </div>
      <div className={styles.userProfile}>
        <div className={styles.avatar}>E</div>
      </div>
    </header>
  );
}
