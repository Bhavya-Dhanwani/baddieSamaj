import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Baddie Samaj - Beta",
  description: "Officially overcomplicated dating portal UI.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
