import "./globals.css";
import { siteConfig } from "@/data/site";
import MotionProvider from "@/components/MotionProvider";
import ScrollProgress from "@/components/ScrollProgress";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import ThemeLayer from "@/components/ThemeLayer";
import CommandPalette from "@/components/CommandPalette";
import FloatingActionDock from "@/components/FloatingActionDock";
import ToastHost from "@/components/ToastHost";
import ClickSpark from "@/components/ClickSpark";
import ShortcutModal from "@/components/ShortcutModal";
import CustomCursor from "@/components/CustomCursor";
import ConfettiHost from "@/components/ConfettiHost";
import FarewellOverlay from "@/components/FarewellOverlay";

export const metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  icons: {
    icon: "/logo-mark-dark.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("uts_theme")==="light"){document.documentElement.classList.remove("dark")}}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen text-ink antialiased relative">
        <MotionProvider>
          <AmbientBackdrop />
          <ThemeLayer />
          <ScrollProgress />
          <CommandPalette />
          <FloatingActionDock />
          <ShortcutModal />
          <ClickSpark />
          <CustomCursor />
          <ConfettiHost />
          <FarewellOverlay />
          <ToastHost />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
