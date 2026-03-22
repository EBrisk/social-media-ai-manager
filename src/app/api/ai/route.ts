import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate 3 text iterations
    const texts = [
      `🚀 ${prompt || 'חדשות העסק'} - זווית מקצועית:\nאנחנו תמיד מחפשים דרכים להשתפר. הנה 3 סודות שיעזרו לכם להתקדם למטרה שלכם. קראו עוד בקישור 👇\n\n#הצלחה #טיפים #פרודוקטיביות`,
      `🤔 חשבתם פעם איך הנושא של ${prompt || 'חדשנות'} משפיע עלינו ביום-יום?\nהצטרפו אלינו לדיון מעמיק ושתפו את דעתכם בתגובות! מחכים לשמוע מכם.\n\n#קהילה #עסקים #חדשנות`,
      `✨ הפוסט המושלם עבור ${prompt || 'שיווק'}:\nסיכמנו עבורכם את כל מה שחשוב לדעת לפוסט אחד ממוקד וקצר. מוזמנים לשתף עם קולגות שזה יכול לעזור להם!\n\n#שיווקדיגיטלי #השראה`
    ];

    // Generate 3 contextual image URLs using a free text-to-image API
    // We encode the prompt and add stylistic keywords so the image fits the post idea!
    const baseImageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt || 'business marketing professional')}`;
    const images = [
      `${baseImageUrl} cinematic lighting high quality?width=600&height=400&nologo=true&seed=${Math.random()}`,
      `${baseImageUrl} modern clean vector art style?width=600&height=400&nologo=true&seed=${Math.random()}`,
      `${baseImageUrl} abstract corporate background?width=600&height=400&nologo=true&seed=${Math.random()}`
    ];
    
    return NextResponse.json({ texts, images });
  } catch (error) {
    return NextResponse.json({ error: 'AI Simulation Error' }, { status: 500 });
  }
}
