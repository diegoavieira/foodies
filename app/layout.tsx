import { ReactNode } from 'react';
import './globals.css';
import { MainHeader, MainBackground } from '@/components';

export const metadata = {
  title: 'NextLevel Food',
  description: 'Delicious meals, shared by a food-loving community.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <MainBackground />
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
