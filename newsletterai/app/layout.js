import './globals.css';

export const metadata = {
  title: 'Market Pulse Daily — Markets Before Your Morning Coffee',
  description: 'Daily market headlines explained in 5 minutes for students and young investors. Zero fluff, just what matters.',
  openGraph: {
    title: 'Market Pulse Daily',
    description: 'Markets before your morning coffee.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
