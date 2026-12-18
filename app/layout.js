import "./globals.css";

export const metadata = {
  title: "Contact us",
  description: "Send us a message.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
