import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import AntdRegistry from '@/lib/AntdRegistry';
import MainLayout from '@/components/MainLayout';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Doctor Online Consultation',
  description: 'Book your appointment with the best doctors',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ margin: 0 }}>
        <AntdRegistry>
          <MainLayout>
            {children}
          </MainLayout>
        </AntdRegistry>
      </body>
    </html>
  );
}
