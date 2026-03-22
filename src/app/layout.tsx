import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'AI Social Media Manager',
  description: 'AI-Powered Social Media Management Dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <Sidebar />
        <Header />
        <div style={{ marginRight: '280px', padding: '0 0 1rem 1rem' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
