import { Google_Sans } from 'next/font/google';
import './globals.css';

const googleSans = Google_Sans({
  subsets: ['latin'],
  variable: '--font-google-sans',
});

export const metadata = {
  title: 'Parveen Singh | Full Stack Developer',
  description:
    'Portfolio of Parveen Singh, Full Stack Developer specializing in Java, Spring Boot, distributed systems, and React.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${googleSans.variable} scroll-smooth dark`}>
      <body
        className={`${googleSans.className} bg-black text-white antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
