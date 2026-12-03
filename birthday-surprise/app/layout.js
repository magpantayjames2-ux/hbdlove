import "@fontsource/great-vibes";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "./globals.css";

export const metadata = {
  title: "Happy Birthday, My Love",
  description: "I made something special just for you.",
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: "#FF6EB4", viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
