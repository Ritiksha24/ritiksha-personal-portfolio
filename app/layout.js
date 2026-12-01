import "./globals.css";

export const metadata = {
  title: "Ritiksha | Developer Portfolio",
  description: "Personal portfolio of Ritiksha, an engineering student exploring software development and technology."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
