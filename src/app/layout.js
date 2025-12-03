import "./globals.css";
import { SessionProvider } from './SessionProvider';

export const metadata = {
  title: "Perpustakaan SMK Taruna Bhakti",
  description: "Sistem Perpustakaan Sekolah",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="antialiased">
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
