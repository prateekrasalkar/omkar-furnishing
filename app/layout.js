import "./globals.css";

export const metadata = {
  title: "Omkar | Made for living beautifully",
  description: "Contemporary furniture and interiors for considered homes."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
