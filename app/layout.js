import "./globals.css";

export const metadata = {
  title: "Basic — A modern starter",
  description: "A clean, modern Next.js starter site",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
