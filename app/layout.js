import "./globals.css";

export const metadata = {
  title: "CLICK AQUI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
