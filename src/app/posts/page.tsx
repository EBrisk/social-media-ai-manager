'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function PostsPage() {
  const [idea, setIdea] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<{texts: string[], images: string[]} | null>(null);
  
  const [selectedTextIndex, setSelectedTextIndex] = useState<number | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  
  const [platforms, setPlatforms] = useState({ facebook: true, linkedin: false, instagram: false });
  const [isSaving, setIsSaving] = useState(false);

  const handleGenerateAI = async () => {
    if (!idea) {
      alert('נא להזין את הרעיון המרכזי לפוסט.');
      return;
    }
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: idea }),
      });
      if (res.ok) {
        const data = await res.json();
        setAiResult(data);
        setSelectedTextIndex(null);
        setSelectedImageIndex(null);
      } else {
        alert('שגיאה ביצירת התוכן מ-AI');
      }
    } catch (e) {
      alert('שגיאת חיבור למנוע ה-AI');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSchedulePost = async () => {
    if (selectedTextIndex === null) {
      alert('יש לבחור איטרציית טקסט אחת לפחות כדי להמשיך.');
      return;
    }
    
    const baseContent = aiResult!.texts[selectedTextIndex];
    const mediaUrl = selectedImageIndex !== null ? aiResult!.images[selectedImageIndex] : null;
    
    setIsSaving(true);
    try {
      const variants = [];
      if (platforms.facebook) variants.push({ platform: 'Facebook', modifiedContent: baseContent });
      if (platforms.linkedin) variants.push({ platform: 'LinkedIn', modifiedContent: baseContent });
      if (platforms.instagram) variants.push({ platform: 'Instagram', modifiedContent: baseContent });

      // Simulate scheduling 24 hours into the future for this demo
      const scheduledFor = new Date(Date.now() + 86400000).toISOString();

      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ baseContent, variants, mediaUrl, scheduledFor }),
      });
      
      if (res.ok) {
        alert('הפוסט תומזן בהצלחה!');
        setIdea('');
        setAiResult(null);
      } else {
        alert('שגיאה בתזמון הפוסט');
      }
    } catch (e) {
      console.error(e);
      alert('שגיאה בחיבור לשרת');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>יצירת פוסט מבוססת AI</h1>
      <p className={styles.subtitle}>הכנס רעיון &gt; קבל וריאציות ותמונות &gt; בחר ותזמן!</p>
      
      {!aiResult && (
        <div className={styles.composer + " glass"}>
          <div className={styles.header}>
            <h2>מה תכל'ס המסר שתרצה להעביר?</h2>
          </div>
          <div className={styles.formGroup}>
            <textarea 
              className={styles.textarea}
              placeholder="לדוגמה: אני רוצה לספר על השירות החדש שלנו שמשלב בינה מלאכותית..."
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
            />
          </div>
          <button 
            className="btn" 
            style={{backgroundColor: 'var(--accent-primary)', width: '100%'}}
            onClick={handleGenerateAI}
            disabled={isGenerating}
          >
            {isGenerating ? 'ה-AI חושב ומייצר...' : '✨ צור איטרציות ותמונות עם AI'}
          </button>
        </div>
      )}

      {aiResult && (
        <div className={styles.resultsContainer}>
          <div className={styles.selectionSection + " glass"}>
            <h3>1. בחר טקסט מנצח</h3>
            <div className={styles.gridContainer}>
              {aiResult.texts.map((text, idx) => (
                <div 
                  key={idx} 
                  className={`${styles.card} ${selectedTextIndex === idx ? styles.selected : ''}`}
                  onClick={() => setSelectedTextIndex(idx)}
                >
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.selectionSection + " glass"}>
            <h3>2. בחר תמונה (אופציונלי)</h3>
            <div className={styles.gridContainerImages}>
              {aiResult.images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`${styles.imageCard} ${selectedImageIndex === idx ? styles.selectedImage : ''}`}
                  onClick={() => setSelectedImageIndex(selectedImageIndex === idx ? null : idx)}
                >
                  <img src={img} alt={`AI Generation ${idx}`} />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.publishSection + " glass"}>
             <h3>3. התאם לרשתות ותזמן</h3>
             <div className={styles.platforms}>
                <label className={styles.checkboxLabel}>
                  <input type="checkbox" checked={platforms.facebook} onChange={e => setPlatforms({...platforms, facebook: e.target.checked})} />
                  Facebook
                </label>
                <label className={styles.checkboxLabel}>
                  <input type="checkbox" checked={platforms.linkedin} onChange={e => setPlatforms({...platforms, linkedin: e.target.checked})} />
                  LinkedIn
                </label>
                <label className={styles.checkboxLabel}>
                  <input type="checkbox" checked={platforms.instagram} onChange={e => setPlatforms({...platforms, instagram: e.target.checked})} />
                  Instagram
                </label>
             </div>
             <button 
                className="btn" 
                style={{backgroundColor: '#22c55e', width: '100%', marginTop: '1rem'}}
                onClick={handleSchedulePost}
                disabled={isSaving}
              >
                {isSaving ? 'שומר ומזמן...' : '📅 תזמן פוסט'}
             </button>
             <button 
                className={styles.resetBtn} 
                onClick={() => setAiResult(null)}
              >
                ↩️ חזור וערוך רעיון מחדש
             </button>
          </div>
        </div>
      )}
    </main>
  );
}
