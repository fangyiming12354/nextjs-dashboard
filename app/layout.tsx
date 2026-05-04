
import { montserrat } from './ui/fonts';
import { lusitana } from './ui/fonts';
import './ui/global.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} ${lusitana.className} antialiased`}>{children}</body>
    </html>
  );
}
