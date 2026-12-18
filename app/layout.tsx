import type { Metadata, Viewport } from "next";
import Script from "next/script";
import CookieNotice from "./Components/CookieNotice";
import ScrollToTop from "./Components/ScrollToTop";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';


// Estos datos aparecen en la pestaña del navegador y en los resultados compartidos.
export const metadata: Metadata = {
  title: "NextJs App",
  description: "My NextJS Portfolio",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
          integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
          crossOrigin="anonymous" />
      </head>
      <body id="root" className="Main">
        <ScrollToTop />
        {/* Aquí se dibuja la página de la ruta que la persona abrió. */}
        {children}
        <CookieNotice />

        {/* Font Awesome carga los iconos que usan varios componentes. */}
        <Script
          src="https://kit.fontawesome.com/85576dcff4.js"
          strategy="afterInteractive"
        />
        <Script id="theme-init" strategy="beforeInteractive">
          {`const theme = localStorage.getItem("theme");
const colorScheme = document.querySelector('meta[name="color-scheme"]');
if (colorScheme && (theme === "light" || theme === "dark")) {
  colorScheme.content = theme;
}
document.documentElement.classList.toggle(
  "dark-mode",
  theme === "dark" || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)
);`}
        </Script>
      </body>
    </html>
  );
}
