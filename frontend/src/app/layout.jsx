import "./globals.css";

export const metadata = {
  title: "Baddie Samaj - Beta",
  description: "Officially overcomplicated dating portal UI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
