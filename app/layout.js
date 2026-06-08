import { Fredoka, Quicksand } from "next/font/google";
import "./globals.css";

const fontFredoka = Fredoka({ 
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-fredoka"
});

const fontQuicksand = Quicksand({ 
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-quicksand"
});

export const metadata = {
  title: "Special Gift For You Room 💖",
  description: "Happy Birthday Sayang!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${fontFredoka.variable} ${fontQuicksand.variable} font-body bg-pink-50 antialiased`}>
        {children}
      </body>
    </html>
  );
}