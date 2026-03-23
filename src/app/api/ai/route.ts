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
    const promptText1 = `${prompt || 'business marketing professional'} cinematic lighting high quality`;
    const promptText2 = `${prompt || 'business marketing professional'} modern clean vector art style`;
    const promptText3 = `${prompt || 'business marketing professional'} abstract corporate background`;

    const images = [
      `https://image.pollinations.ai/prompt/${encodeURIComponent(promptText1)}?width=600&height=400&nologo=true&seed=${Math.floor(Math.random() * 1000)}`,
      `https://image.pollinations.ai/prompt/${encodeURIComponent(promptText2)}?width=600&height=400&nologo=true&seed=${Math.floor(Math.random() * 1000)}`,
      `https://image.pollinations.ai/prompt/${encodeURIComponent(promptText3)}?width=600&height=400&nologo=true&seed=${Math.floor(Math.random() * 1000)}`
    ];
    
    return NextResponse.json({ texts, images });
  } catch (error) {
    return NextResponse.json({ error: 'AI Simulation Error' }, { status: 500 });
  }
}
