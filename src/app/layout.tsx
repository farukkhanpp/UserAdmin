import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";
import ReduxProvider from "@/redux/provider";
import ToastProvider from "@/components/layout/ToastProvider";
import { ThemeProvider } from "@/contexts/ThemeProvider";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MediCare | Book doctors & diagnostics near you",
  description:
    "Book verified doctors, track appointments, and find nearby diagnostic centers — all in one place.",
};

// Runs before React hydrates so the correct theme applies instantly (no flash).
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('mc_theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-sand-50 font-body text-ink antialiased transition-colors dark:bg-ink dark:text-sand-50">
        <ThemeProvider>
          <ReduxProvider>
            {children}
            <ToastProvider />
          </ReduxProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
