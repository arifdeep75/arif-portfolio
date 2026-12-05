import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Md. Arif Shahriar Deep — Full Stack Developer",
  description:
    "Personal portfolio of Md. Arif Shahriar Deep, a Full Stack Developer and Computer Science and Engineering student at NITER.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-base font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
