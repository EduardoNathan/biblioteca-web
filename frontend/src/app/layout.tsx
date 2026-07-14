import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import { Providers } from 'app/providers';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto'
});

export const metadata: Metadata = {
  title: 'Biblioteca Web',
  description: 'Sistema de gestão de biblioteca — projeto de estudos'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={roboto.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
